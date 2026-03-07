import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"
import { checkRateLimit } from "@/lib/rate-limit"
import { encryptCredentials } from "@/lib/crypto"
import { z } from "zod"

const connectionSchema = z.object({
    platform: z.string().min(1).max(50),
    site_url: z.string().max(500).optional(),
    display_name: z.string().max(200).optional(),
    credentials: z.record(z.string(), z.string().max(2000)),
})

export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // 1. Validate input
        const parsed = connectionSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { platform, site_url, display_name, credentials } = parsed.data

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

        // 4. Encrypt credentials before storing
        const encryptedCredentials = encryptCredentials(credentials)

        // 5. Upsert connection with encrypted credentials
        const { error: dbError } = await supabase
            .from("connections")
            .upsert({
                user_id: user.id,
                platform: platform.toLowerCase(),
                site_url,
                display_name,
                status: 'active',
                credentials: encryptedCredentials,
                updated_at: new Date().toISOString()
            }, { onConflict: 'user_id,platform' })

        if (dbError) throw dbError

        return NextResponse.json({ success: true })
    } catch (error: unknown) {
        console.error("[Connections API] Error:", error)
        return NextResponse.json({ error: "Failed to save connection." }, { status: 500 })
    }
}
