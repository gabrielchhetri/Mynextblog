import { NextRequest, NextResponse } from "next/server"
import { WordPressBridge } from "@/lib/publish/wordpress-bridge"
import { ContentRefreshEngine } from "@/lib/refresh/audit-logic"
import { createClient } from "@/lib/supabase-server"

export async function POST(req: NextRequest) {
    try {
        // Auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
        }

        const body = await req.json()
        const { connectionId, maxPosts = 5 } = body

        if (!connectionId) {
            return NextResponse.json({ success: false, message: "connectionId is required" }, { status: 400 })
        }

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
