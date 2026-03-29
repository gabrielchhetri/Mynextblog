import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"
import { publishSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { decryptCredentials } from "@/lib/crypto"
import { WordPressBridge } from "@/lib/publish/wordpress-bridge"
import { GhostBridge } from "@/lib/publish/ghost-bridge"

export const maxDuration = 60

type PublishResult = {
    success: boolean
    platformPostId?: string
    url?: string | null
    error?: string
}

export async function POST(req: Request) {
    try {
        const parsed = publishSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }

        const { draftId, platform, title, content, status, scheduledAt, metaDescription, settings } = parsed.data

        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        if (platform) {
            if (status === "scheduled") {
                return NextResponse.json({ error: "Scheduled publishing is not supported for external platforms yet." }, { status: 400 })
            }

            const { data: connection, error: connectionError } = await supabase
                .from("connections")
                .select("platform, credentials, site_url")
                .eq("user_id", user.id)
                .eq("platform", platform)
                .single()

            if (connectionError || !connection) {
                return NextResponse.json({ error: "Connected platform not found." }, { status: 404 })
            }

            let credentials: Record<string, string>
            try {
                credentials = decryptCredentials(connection.credentials)
            } catch (decryptError) {
                console.error("[Publish API] Failed to decrypt credentials:", decryptError)
                return NextResponse.json({ error: "Stored connection credentials are invalid." }, { status: 500 })
            }

            const publishResult = await publishExternally({
                platform,
                title,
                content,
                siteUrl: connection.site_url || undefined,
                credentials,
            })

            if (!publishResult.success) {
                return NextResponse.json({ error: publishResult.error || "Failed to publish to external platform." }, { status: 502 })
            }

            if (draftId) {
                const { error: updateError } = await supabase
                    .from("drafts")
                    .update({
                        title,
                        status: "published",
                        target_platform: platform,
                        platform_post_id: publishResult.platformPostId || null,
                        published_at: new Date().toISOString(),
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", draftId)
                    .eq("user_id", user.id)

                if (updateError) {
                    console.error("[Publish API] Failed to update draft after publishing:", updateError)
                    return NextResponse.json({ error: "Post was published, but the local draft could not be updated." }, { status: 500 })
                }
            }

            return NextResponse.json({
                success: true,
                url: publishResult.url || null,
                platformPostId: publishResult.platformPostId || null,
            })
        }

        const baseDraftPayload = {
            title,
            status,
            updated_at: new Date().toISOString(),
            published_at: status === "published" ? new Date().toISOString() : null,
            scheduled_at: scheduledAt,
            metadata: {
                meta_description: metaDescription || null,
                publish_settings: settings || {},
            },
        }

        if (draftId) {
            const { data, error } = await supabase
                .from("drafts")
                .update(baseDraftPayload)
                .eq("id", draftId)
                .eq("user_id", user.id)
                .select()
                .single()

            if (error) throw error
            return NextResponse.json({ success: true, data })
        }

        const { data, error } = await supabase
            .from("drafts")
            .insert({
                user_id: user.id,
                title,
                content,
                status,
                scheduled_at: scheduledAt,
                published_at: status === "published" ? new Date().toISOString() : null,
                metadata: {
                    meta_description: metaDescription || null,
                    publish_settings: settings || {},
                },
            })
            .select()
            .single()

        if (error) throw error

        return NextResponse.json({ success: true, data })
    } catch (error: unknown) {
        console.error("[Publish API] Error:", error)
        return NextResponse.json(
            { error: "Failed to publish. Please try again." },
            { status: 500 }
        )
    }
}

async function publishExternally({
    platform,
    title,
    content,
    siteUrl,
    credentials,
}: {
    platform: string
    title: string
    content: string
    siteUrl?: string
    credentials: Record<string, string>
}): Promise<PublishResult> {
    switch (platform) {
        case "wordpress": {
            const bridge = new WordPressBridge({
                url: siteUrl || credentials.url || "",
                username: credentials.username,
                applicationPassword: credentials.password,
                authMethod: (credentials.authMethod as "native_plugin" | "app_password") || "app_password",
                apiKey: credentials.apiKey,
            })
            const result = await bridge.publishPost({ title, content, status: "publish" })
            return {
                success: result.success,
                platformPostId: result.postId ? String(result.postId) : undefined,
                url: result.url || null,
                error: result.error,
            }
        }

        case "ghost": {
            const bridge = new GhostBridge({
                url: siteUrl || credentials.url || "",
                apiKey: credentials.apiKey,
            })
            const result = await bridge.publishPost({ title, html: content, status: "published" })
            const post = result.posts?.[0]
            const normalizedUrl = (siteUrl || credentials.url || "").replace(/\/$/, "")
            return {
                success: true,
                platformPostId: post?.id ? String(post.id) : undefined,
                url: post?.url || (post?.slug ? `${normalizedUrl}/${post.slug}/` : null),
            }
        }

        case "medium":
        case "linkedin":
        case "twitter/x":
        case "webflow":
            return {
                success: false,
                error: `Publishing to ${platform} is not wired up in the editor flow yet.`,
            }

        default:
            return {
                success: false,
                error: `Platform "${platform}" is not supported.`,
            }
    }
}
