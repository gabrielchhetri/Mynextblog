import { NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"
import Anthropic from "@anthropic-ai/sdk"
import { FAST_MODEL } from "@/lib/ai/anthropic"
import { createClient } from "@/lib/supabase-server"
import { ideasSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"

export const maxDuration = 60

const IDEAS_PROMPT = (niche: string, language?: string) => {
    const langNote = language && language !== 'en'
        ? `\nIMPORTANT: Generate all titles and analysis in ${language.toUpperCase()} (native quality, not translated).`
        : ''
    return `You are a viral content strategist.
Generate 5 high-potential, engaging blog post titles for the niche: "${niche}".

For each idea, analyze:
1. Viral Potential (High Viral, Trending, Evergreen, Niche)
2. Difficulty to Write (Easy, Medium, Hard, Technical)
3. A "Viability Score" from 0-100 based on current market trends (2025/2026 context).

Return ONLY a strictly valid JSON array (no markdown, no preamble). Start with '['.
[
  { "title": "...", "score": 95, "difficulty": "Medium", "potential": "Trending" }
]${langNote}`
}

const parseIdeas = (text: string) => {
    const start = text.indexOf('[')
    const end = text.lastIndexOf(']')
    if (start === -1 || end === -1) throw new Error("No JSON array in response")
    return JSON.parse(text.substring(start, end + 1))
}

export async function POST(req: NextRequest) {
    try {
        // H-2: Validate input
        const parsed = ideasSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { niche, language } = parsed.data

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
        const creditCost = CREDIT_COSTS.ideas
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. Ideas generation requires ${creditCost} credit.` },
                { status: 402 }
            )
        }

        // ── Primary: Gemini 3.1 Flash ─────────────────────────────────────────
        try {
            const apiKey = process.env.GEMINI_API_KEY
            if (!apiKey) throw new Error("GEMINI_API_KEY not set")
            const genAI = new GoogleGenerativeAI(apiKey)
            const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash" })

            console.log(`[Ideas API] Primary — Gemini 3.1 Flash — niche: "${niche}"`)
            const result = await model.generateContent(IDEAS_PROMPT(niche, language))
            const text = result.response.text()
            const ideas = parseIdeas(text.replace(/```json/g, '').replace(/```/g, '').trim())
            console.log("[Ideas API] Gemini 3.1 Flash succeeded")

            // Deduct credits after successful generation
            const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
                p_user_id: user.id,
                p_amount: creditCost
            })
            if (creditError) console.error("[Ideas API] Credit deduction error:", creditError)
            else if (!success) console.warn("[Ideas API] Credit deduction returned false for user:", user.id)

            return NextResponse.json({ ideas })
        } catch (primaryError: unknown) {
            const primaryMsg = primaryError instanceof Error ? primaryError.message : String(primaryError)
            console.warn(`[Ideas API] Gemini failed: ${primaryMsg}. Trying Claude Haiku fallback...`)

            // ── Fallback: Claude Haiku ─────────────────────────────────────────
            try {
                const apiKey = process.env.ANTHROPIC_API_KEY
                if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set")
                const anthropic = new Anthropic({ apiKey })

                console.log(`[Ideas API] Fallback — Claude Haiku — niche: "${niche}"`)
                const msg = await anthropic.messages.create({
                    model: FAST_MODEL,
                    max_tokens: 1000,
                    system: "You are a viral content strategist. Return only valid JSON arrays, no preamble.",
                    messages: [{ role: "user", content: IDEAS_PROMPT(niche, language) }]
                })
                const text = msg.content[0].type === 'text' ? msg.content[0].text : '[]'
                const ideas = parseIdeas(text)
                console.log("[Ideas API] Claude Haiku fallback succeeded")

                // Deduct credits after successful fallback
                const { data: fbSuccess, error: fbCreditError } = await supabase.rpc('deduct_credits', {
                    p_user_id: user.id,
                    p_amount: creditCost
                })
                if (fbCreditError) console.error("[Ideas API] Credit deduction error (fallback):", fbCreditError)
                else if (!fbSuccess) console.warn("[Ideas API] Credit deduction returned false for user:", user.id)

                return NextResponse.json({ ideas }, {
                    headers: { 'X-AI-Provider': 'claude-haiku-fallback' }
                })
            } catch (fallbackError: unknown) {
                const fallbackMsg = fallbackError instanceof Error ? fallbackError.message : String(fallbackError)
                console.error(`[Ideas API] Both providers failed. Primary: ${primaryMsg}. Fallback: ${fallbackMsg}`)
                throw new Error(`Both primary (Gemini) and fallback (Claude Haiku) failed.`)
            }
        }
    } catch (error: unknown) {
        console.error("[Ideas API] Error:", error)
        return NextResponse.json(
            { error: "Failed to generate ideas. Please try again." },
            { status: 500 }
        )
    }
}
