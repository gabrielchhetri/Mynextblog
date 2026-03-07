import { NextResponse } from "next/server"
import { generateImagenImage } from "@/lib/ai/imagen"
import { createClient } from "@/lib/supabase-server"
import { imagenSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"

export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // 1. Validate input
        const parsed = imagenSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }

        // 2. Authenticate (deployed on Vercel — prevent public abuse)
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // 3. Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json(
                { error: "Too many requests. Please wait a moment." },
                { status: 429 }
            )
        }

        // 4. No credit deduction — this is a developer tool

        // 5. Execute Imagen 4 generation
        const result = await generateImagenImage(parsed.data)

        return NextResponse.json({
            images: result.images,
            count: result.images.length,
        })
    } catch (error: unknown) {
        console.error("[Imagen API] Error:", error)
        const message = error instanceof Error ? error.message : "Failed to generate image."

        // Surface safety filter messages to the developer
        if (message.includes("safety") || message.includes("blocked")) {
            return NextResponse.json({ error: message }, { status: 422 })
        }

        return NextResponse.json(
            { error: "Failed to generate image. Please try again." },
            { status: 500 }
        )
    }
}
