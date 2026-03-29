import { NextResponse } from "next/server"
import { generateDraft } from "@/lib/ai/anthropic"
import { generateDraftGPT } from "@/lib/ai/openai"
import { generateDraftFallback } from "@/lib/ai/gemini"
import { createClient } from "@/lib/supabase-server"
import { generateSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"
import { getMaxWordCount } from "@/lib/tier-limits"

// Allow long-running requests (up to 60s on Vercel Pro)
export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // H-2: Validate and sanitise input before touching auth or DB
        const parsed = generateSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { research, context, language } = parsed.data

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
            .select('credits_remaining, subscription_tier')
            .eq('id', user.id)
            .single()

        // Only charge for writing here — research, image, and SEO are charged by their own routes
        const creditCost = CREDIT_COSTS.writing
        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json({ error: `Insufficient credits (${creditCost} required for content generation)` }, { status: 402 })
        }

        // Determine word limit based on subscription tier
        const maxWords = getMaxWordCount(profile.subscription_tier)
        console.log(`[Generate API] Word limit for tier "${profile.subscription_tier}": ${maxWords} words`)

        // ── Primary: Claude Sonnet 4.6 ────────────────────────────────────────
        let draft: string
        let usedFallback = false
        let provider = 'claude-sonnet'

        try {
            console.log(`[Generate API] Primary — Claude Sonnet — title: "${research.title}"`)
            draft = await generateDraft(research, context, language, maxWords)
            console.log("[Generate API] Claude Sonnet generation succeeded")
        } catch (primaryError: unknown) {
            const primaryMsg = primaryError instanceof Error ? primaryError.message : String(primaryError)
            console.warn(`[Generate API] Claude Sonnet failed: ${primaryMsg}. Attempting GPT-5.4 fallback...`)

            // ── Fallback: GPT-5.4 ─────────────────────────────────────────────
            try {
                draft = await generateDraftGPT(research, context, language, maxWords)
                usedFallback = true
                provider = 'gpt-5.4-fallback'
                console.log("[Generate API] GPT-5.4 fallback generation succeeded")
            } catch (gptError: unknown) {
                const gptMsg = gptError instanceof Error ? gptError.message : String(gptError)
                console.warn(`[Generate API] GPT-5.4 also failed: ${gptMsg}. Attempting Gemini 3.1 backup...`)

                // ── Backup: Gemini 3.1 Flash ──────────────────────────────────
                try {
                    draft = await generateDraftFallback(research, context, language, maxWords)
                    usedFallback = true
                    provider = 'gemini-backup'
                    console.log("[Generate API] Gemini 3.1 Flash backup generation succeeded")
                } catch (geminiError: unknown) {
                    const geminiMsg = geminiError instanceof Error ? geminiError.message : String(geminiError)
                    console.error(`[Generate API] All three providers failed. Sonnet: ${primaryMsg}. GPT: ${gptMsg}. Gemini: ${geminiMsg}`)
                    throw new Error(`All providers failed. Primary: ${primaryMsg}. Fallback: ${gptMsg}. Backup: ${geminiMsg}`)
                }
            }
        }

        // Deduct credits ONLY AFTER successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Generate API] Credit deduction error (generation already delivered):", creditError)
        } else if (!success) {
            console.warn("[Generate API] Credit deduction returned false (race condition) for user:", user.id)
        }

        // Extract title from research data for the client
        const title = research.title || 'Untitled Post'

        const response = NextResponse.json({ content: draft!, title })
        if (usedFallback) response.headers.set('X-AI-Provider', provider)
        return response

    } catch (error: unknown) {
        console.error("[Generate API] Unhandled error:", error)
        return NextResponse.json({ error: "Failed to generate content. Please try again." }, { status: 500 })
    }
}
