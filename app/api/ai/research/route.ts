import { NextRequest, NextResponse } from "next/server"
import { researchTopic } from "@/lib/ai/anthropic"
import { researchTopicFallback } from "@/lib/ai/gemini"
import { createClient } from "@/lib/supabase-server"
import { researchSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"

export async function POST(req: NextRequest) {
    console.log("🚀 [Research API] POST request received")

    try {
        // H-2: Validate and sanitise input first
        const parsed = researchSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { topic, config, language } = parsed.data

        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // M-1: Per-user rate limit (20 req/min)
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // H-1: Pre-check credits WITHOUT deducting — deduct only after AI succeeds
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < CREDIT_COSTS.research) {
            return NextResponse.json(
                { error: `Insufficient credits. Research requires ${CREDIT_COSTS.research} credits.` },
                { status: 402 }
            )
        }

        // ── Primary: Claude Haiku 4.5 ─────────────────────────────────────────
        let usedFallback = false

        try {
            console.log(`🔍 [Research API] Primary — Claude Haiku — topic: "${topic}"`)
            const data = await researchTopic(topic, config, language)
            console.log("✅ [Research API] Claude Haiku research succeeded")

            // H-1: Deduct 3 credits ONLY AFTER successful research
            const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
                p_user_id: user.id,
                p_amount: CREDIT_COSTS.research
            })

            if (creditError) {
                console.error("[Research API] Credit deduction error (research already delivered):", creditError)
            } else if (!success) {
                console.warn("[Research API] Credit deduction returned false (race condition) for user:", user.id)
            }

            return NextResponse.json(data)

        } catch (primaryError: unknown) {
            const primaryMsg = primaryError instanceof Error ? primaryError.message : String(primaryError)
            console.warn(`⚠️ [Research API] Claude Haiku failed: ${primaryMsg}. Attempting Gemini fallback...`)

            // ── Fallback: Gemini 2.0 Flash ─────────────────────────────────────
            try {
                const data = await researchTopicFallback(topic, config, language)
                usedFallback = true
                console.log("✅ [Research API] Gemini fallback research succeeded")

                // H-1: Deduct credits only after fallback also succeeds
                const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
                    p_user_id: user.id,
                    p_amount: CREDIT_COSTS.research
                })

                if (creditError) {
                    console.error("[Research API] Credit deduction error (fallback delivered):", creditError)
                } else if (!success) {
                    console.warn("[Research API] Credit deduction returned false (race condition) for user:", user.id)
                }

                const response = NextResponse.json(data)
                if (usedFallback) response.headers.set('X-AI-Provider', 'gemini-fallback')
                return response

            } catch (fallbackError: unknown) {
                const fallbackMsg = fallbackError instanceof Error ? fallbackError.message : String(fallbackError)
                console.error(`❌ [Research API] Gemini fallback also failed: ${fallbackMsg}`)
                throw new Error(`Both primary (Claude) and fallback (Gemini) failed. Primary: ${primaryMsg}. Fallback: ${fallbackMsg}`)
            }
        }
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error"
        const errorStack = error instanceof Error ? error.stack : undefined

        console.error("[Research API] Unhandled error:", errorMessage)

        return NextResponse.json(
            {
                error: "Failed to perform research",
                details: errorMessage,
                stack: process.env.NODE_ENV === 'development' ? errorStack : undefined
            },
            { status: 500 }
        )
    }
}
