import { NextRequest, NextResponse } from "next/server"
import { WordPressBridge } from "@/lib/publish/wordpress-bridge"
import { ContentRefreshEngine } from "@/lib/refresh/audit-logic"
import { createClient } from "@/lib/supabase-server"
import { checkRateLimit } from "@/lib/rate-limit"
import { refreshAuditSchema } from "@/lib/validation"

export async function POST(req: NextRequest) {
    try {
        // Auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ success: false, message: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // Validate input
        const parsed = refreshAuditSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 })
        }
        const { connectionId, maxPosts } = parsed.data

        // Fetch connection credentials from Supabase
        const { data: connection, error: connError } = await supabase
            .from('connections')
            .select('url, username, application_password, auth_method')
            .eq('id', connectionId)
            .eq('user_id', user.id)
            .single()

        if (connError || !connection) {
            return NextResponse.json({ success: false, message: "Connection not found" }, { status: 404 })
        }

        const wp = new WordPressBridge({
            url: connection.url,
            username: connection.username,
            applicationPassword: connection.application_password,
            authMethod: connection.auth_method || 'app_password'
        })
        const engine = new ContentRefreshEngine(wp)

        // Run Audit
        console.log(`[Refresh API] Starting audit for ${maxPosts} posts`)
        const auditResults = await engine.syncAndAuditLibrary(maxPosts)

        return NextResponse.json({
            success: true,
            results: auditResults,
            message: `Successfully audited ${auditResults.length} posts.`
        })

    } catch (error) {
        console.error("[Refresh API] Error:", error)
        return NextResponse.json({
            success: false,
            message: "Failed to perform content audit."
        }, { status: 500 })
    }
}
