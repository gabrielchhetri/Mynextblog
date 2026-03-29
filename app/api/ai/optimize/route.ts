import { NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { CONTENT_MODEL } from "@/lib/ai/anthropic"
import { optimizeSmallEditGemini } from "@/lib/ai/gemini"
import { rewriteSectionGPT } from "@/lib/ai/openai"
import { createClient } from "@/lib/supabase-server"
import { optimizeSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"

export const maxDuration = 60

/**
 * Dynamic model routing for editor regeneration:
 *   - Small edits (< 500 chars)      → Gemini 3.1 Flash (cheap + fast)
 *   - Section rewrite (500-3000 chars) → GPT-5.4 (good quality)
 *   - Full rewrite (> 3000 chars)     → Claude Sonnet 4.6 (highest quality)
 */
type EditScope = 'small' | 'section' | 'full'

function classifyEditScope(content: string): EditScope {
    const len = content.length
    if (len < 500) return 'small'
    if (len <= 3000) return 'section'
    return 'full'
}

export async function POST(req: Request) {
    try {
        // Validate input
        const parsed = optimizeSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { content, keyword, instructions, language } = parsed.data

        // Auth check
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
        const creditCost = CREDIT_COSTS.optimize
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. Optimization requires ${creditCost} credit.` },
                { status: 402 }
            )
        }

        // Dynamic routing based on content size
        const scope = classifyEditScope(content)
        let responseText: string

        const langNote = language && language !== 'en'
            ? ` Produce the optimized content in ${language.toUpperCase()} (native quality, not translated).`
            : ''

        console.log(`[Optimize API] Edit scope: ${scope} (${content.length} chars)`)

        if (scope === 'small') {
            // ── Small edits → Gemini 3.1 Flash ───────────────────────────────
            responseText = await optimizeSmallEditGemini(content, keyword, instructions, language)
            console.log("[Optimize API] Completed via Gemini 3.1 Flash (small edit)")

        } else if (scope === 'section') {
            // ── Section rewrite → GPT-5.4 ────────────────────────────────────
            responseText = await rewriteSectionGPT(content, keyword, instructions, language)
            console.log("[Optimize API] Completed via GPT-5.4 (section rewrite)")

        } else {
            // ── Full rewrite → Claude Sonnet 4.6 ─────────────────────────────
            const aiKey = process.env.ANTHROPIC_API_KEY
            if (!aiKey) throw new Error("ANTHROPIC_API_KEY is not set")
            const anthropic = new Anthropic({ apiKey: aiKey })

            const msg = await anthropic.messages.create({
                model: CONTENT_MODEL,
                max_tokens: 4096,
                system: `You are an expert SEO copywriter. You will be given HTML content. Your goal is to thoroughly rewrite and improve it based on the user's instructions while preserving the core topic and key information. Return ONLY the improved HTML.${langNote}`,
                messages: [
                    {
                        role: "user",
                        content: `
                    Keyword: ${keyword || 'None'}
                    Instructions: ${instructions || 'Rewrite for better engagement, SEO, and readability'}

                    Current Content (HTML):
                    ${content}
                    `
                    }
                ],
            })

            responseText = msg.content[0].type === 'text' ? msg.content[0].text : ""
            console.log("[Optimize API] Completed via Claude Sonnet 4.6 (full rewrite)")
        }

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Optimize API] Credit deduction error (content already delivered):", creditError)
        } else if (!success) {
            console.warn("[Optimize API] Credit deduction returned false (race condition) for user:", user.id)
        }

        return NextResponse.json({ improvedContent: responseText })
    } catch (error: unknown) {
        console.error("Optimization Error:", error)
        return NextResponse.json({ error: "Failed to optimize content. Please try again." }, { status: 500 })
    }
}
