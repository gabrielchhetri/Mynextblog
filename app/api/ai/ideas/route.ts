import { NextRequest, NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { FAST_MODEL } from "@/lib/ai/anthropic"
import { createClient } from "@/lib/supabase-server"
import { ideasSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { GoogleGenerativeAI } from "@google/generative-ai"

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || "" })

const IDEAS_PROMPT = (niche: string) => `You are a viral content strategist.
Generate 5 high-potential, engaging blog post titles for the niche: "${niche}".

For each idea, analyze:
1. Viral Potential (High Viral, Trending, Evergreen, Niche)
2. Difficulty to Write (Easy, Medium, Hard, Technical)
3. A "Viability Score" from 0-100 based on current market trends (2025/2026 context).

Return ONLY a strictly valid JSON array (no markdown, no preamble). Start with '['.
[
  { "title": "...", "score": 95, "difficulty": "Medium", "potential": "Trending" }
]`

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
        const { niche } = parsed.data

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

        // ── Primary: Claude Haiku 4.5 ─────────────────────────────────────────
        try {
            console.log(`💡 [Ideas API] Primary — Claude Haiku — niche: "${niche}"`)
            const msg = await anthropic.messages.create({
                model: FAST_MODEL,
                max_tokens: 1000,
                system: "You are a viral content strategist. Return only valid JSON arrays, no preamble.",
                messages: [{ role: "user", content: IDEAS_PROMPT(niche) }]
            })
            const text = msg.content[0].type === 'text' ? msg.content[0].text : '[]'
            const ideas = parseIdeas(text)
            console.log("✅ [Ideas API] Claude Haiku succeeded")
            return NextResponse.json({ ideas })
        } catch (primaryError: unknown) {
            const primaryMsg = primaryError instanceof Error ? primaryError.message : String(primaryError)
            console.warn(`⚠️ [Ideas API] Claude Haiku failed: ${primaryMsg}. Trying Gemini fallback...`)

            // ── Fallback: Gemini (direct client, no deprecated exports) ────────
            try {
                const apiKey = process.env.GEMINI_API_KEY
                if (!apiKey) throw new Error("GEMINI_API_KEY not set")
                const genAI = new GoogleGenerativeAI(apiKey)
                const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })
                const result = await model.generateContent(IDEAS_PROMPT(niche))
                const text = result.response.text()
                const ideas = parseIdeas(text.replace(/```json/g, '').replace(/```/g, '').trim())
                console.log("✅ [Ideas API] Gemini fallback succeeded")
                return NextResponse.json({ ideas }, {
                    headers: { 'X-AI-Provider': 'gemini-fallback' }
                })
            } catch (fallbackError: unknown) {
                const fallbackMsg = fallbackError instanceof Error ? fallbackError.message : String(fallbackError)
                console.error(`❌ [Ideas API] Both providers failed. Primary: ${primaryMsg}. Fallback: ${fallbackMsg}`)
                throw new Error(`Both primary (Claude) and fallback (Gemini) failed.`)
            }
        }
    } catch (error: unknown) {
        console.error("[Ideas API] Error:", error)
        return NextResponse.json(
            { error: "Failed to generate ideas", details: error instanceof Error ? error.message : "Unknown error" },
            { status: 500 }
        )
    }
}
