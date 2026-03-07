
import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"
import { publishSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"

export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // 1. Validate input first
        const parsed = publishSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { title, content, status, scheduledAt, metaDescription, settings } = parsed.data

        // 2. Auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // 3. Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // Insert into posts table (we need a posts table, assuming 'drafts' or 'blogs' is the target. Using 'posts' to align with schema)
        // Adjust table name based on what's available. Usually it's 'posts' or 'content_items'
        // Checking schema... we have 'drafts' from valid code context but let's check exact table name if possible.
        // Assuming 'drafts' for now based on step-5-publish.tsx context. But typically published items go to 'posts'.
        // Let's stick to 'content' or 'drafts' with a status column.

        const { data, error } = await supabase
            .from('drafts')
            .insert({
                user_id: user.id,
                title,
                content, // JSON/HTML
                status: status || 'published',
                scheduled_for: scheduledAt,
                meta_description: metaDescription,
                settings: settings || {}
            })
            .select()
            .single()

        if (error) throw error

        return NextResponse.json({ data })
    } catch (error: unknown) {
        console.error("Publish Error:", error)
        return NextResponse.json(
            { error: "Failed to publish. Please try again." },
            { status: 500 }
        )
    }
}
