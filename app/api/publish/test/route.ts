import { NextRequest, NextResponse } from "next/server"
import { WordPressBridge } from "@/lib/publish/wordpress-bridge"
import { LinkedInBridge } from "@/lib/publish/linkedin-bridge"
import { WebflowBridge } from "@/lib/publish/webflow-bridge"
import { GhostBridge } from "@/lib/publish/ghost-bridge"
import { TwitterBridge } from "@/lib/publish/twitter-bridge"
import { createClient } from "@/lib/supabase-server"
import { checkRateLimit } from "@/lib/rate-limit"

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

        const body = await req.json()
        const { platform, credentials } = body

        if (!platform || !credentials) {
            return NextResponse.json({ success: false, message: "Platform and credentials are required" }, { status: 400 })
        }

        let bridge
        switch (platform.toLowerCase()) {
            case "wordpress":
                bridge = new WordPressBridge({
                    url: credentials.url,
                    username: credentials.username,
                    applicationPassword: credentials.password,
                    authMethod: credentials.authMethod,
                    apiKey: credentials.apiKey
                })
                break
            case "webflow":
                bridge = new WebflowBridge({
                    token: credentials.token,
                    siteId: credentials.siteId
                })
                break
            case "linkedin":
                bridge = new LinkedInBridge({ token: credentials.token })
                break
            case "ghost":
                bridge = new GhostBridge({
                    url: credentials.url,
                    apiKey: credentials.apiKey
                })
                break
            case "twitter/x":
                bridge = new TwitterBridge({ token: credentials.token })
                break
            default:
                return NextResponse.json({ success: false, message: `Platform ${platform} not supported for testing yet` }, { status: 400 })
        }

        const result = await bridge.testConnection()
        return NextResponse.json(result)
    } catch (error: unknown) {
        console.error("[Test Connection Error]", error)
        return NextResponse.json({ success: false, message: error instanceof Error ? error.message : "Failed to test connection" }, { status: 500 })
    }
}
