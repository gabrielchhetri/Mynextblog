import { NextRequest, NextResponse } from "next/server"
import { WordPressBridge } from "@/lib/publish/wordpress-bridge"

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { url, username, password, authMethod, apiKey } = body

        if (!url) {
            return NextResponse.json({ success: false, message: "Site URL is required" }, { status: 400 })
        }

        const bridge = new WordPressBridge({
            url,
            username,
            applicationPassword: password,
            authMethod,
            apiKey
        })

        const result = await bridge.testConnection()
        return NextResponse.json(result)

    } catch (error) {
        console.error("[WP Test API] Error:", error)
        return NextResponse.json({
            success: false,
            message: "Internal server error during connection test"
        }, { status: 500 })
    }
}
