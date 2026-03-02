import { NextResponse } from "next/server"
import { generateImage } from "@/lib/ai/replicate"
import { createClient } from "@/lib/supabase-server"
import { imageSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"

export async function POST(req: Request) {
    try {
        // H-2: Validate input
        const parsed = imageSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { prompt } = parsed.data

        // Add missing auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // M-1: Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // Pre-check credits
        const creditCost = CREDIT_COSTS.image
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. Image generation requires ${creditCost} credits.` },
                { status: 402 }
            )
        }

        const imageUrl = await generateImage(prompt)

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Image API] Credit deduction error (image already delivered):", creditError)
        } else if (!success) {
            console.warn("[Image API] Credit deduction returned false (race condition) for user:", user.id)
        }

        return NextResponse.json({ url: imageUrl })
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Failed to generate image"
        console.error("Image API Error:", msg)
        return NextResponse.json({ error: msg }, { status: 500 })
    }
}
