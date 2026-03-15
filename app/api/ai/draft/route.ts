import { NextRequest, NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { CONTENT_MODEL } from "@/lib/ai/anthropic"
import { createClient } from "@/lib/supabase-server"
import { draftSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"
import { parseClaudeJSON } from "@/lib/utils/parse-json"
import { getMaxWordCount } from "@/lib/tier-limits"

export const maxDuration = 60

export async function POST(req: NextRequest) {
    try {
        // Validate input
        const parsed = draftSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { topic, researchData, config, language } = parsed.data

        // Auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // Determine credit cost based on seoOnly flag
        const isSeoOnly = config?.seoOnly === true
        const creditCost = isSeoOnly ? CREDIT_COSTS.seo : (CREDIT_COSTS.research + CREDIT_COSTS.writing)

        // Pre-check credits
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining, subscription_tier')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. ${isSeoOnly ? 'SEO optimization' : 'Drafting'} requires ${creditCost} credit${creditCost === 1 ? '' : 's'}.` },
                { status: 402 }
            )
        }

        // Lazy-init Anthropic client (env vars checked at request time, not import time)
        const apiKey = process.env.ANTHROPIC_API_KEY
        if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set")
        const anthropic = new Anthropic({ apiKey })

        const langInstruction = language && language !== 'en'
            ? `\n**Language**: Write in ${language.toUpperCase()} (native quality, not translated).`
            : ''

        // Determine word limit based on subscription tier
        const maxWords = getMaxWordCount(profile.subscription_tier)
        const wordFloor = Math.round(maxWords * 0.85)

        const prompt = isSeoOnly
            ? `You are an expert SEO specialist. Generate optimized metadata for a blog post about "${topic}".

### Research Data
Summary: ${researchData.summary}
Key Points: ${researchData.keyPoints.join(', ')}
${langInstruction}

CRITICAL: Return a valid JSON object with ONLY these fields:
{
    "title": "A catchy, SEO-optimized title (60 chars max)",
    "metaDescription": "A compelling meta description (155-160 chars)",
    "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"]
}`
            : `You are a world-class ghostwriter for a professional blog.
Your task is to write a high-quality, engaging blog post about "${topic}" based on the provided research.

### Configuration
- Audience: ${config?.audience || 'General'}
- Tone: ${config?.tone || 'Neutral'}
- Style: ${config?.style || 'Professional'}
- Length: Target ${wordFloor}-${maxWords} words. Do NOT exceed ${maxWords} words.

### Research Data
Summary: ${researchData.summary}
Key Points: ${researchData.keyPoints.join(', ')}
Sources: ${JSON.stringify(researchData.sources || [])}

### Instructions
1. **Structure**: Create a logical flow with an introduction, 3-5 main sections with H2s, a conclusion, and a FAQ section.
2. **Humanize**: Write in a conversational yet authoritative tone. Avoid "AI-isms".
3. **Formatting**: Use Markdown for headings, bolding key terms, and lists.
4. **Citations**: naturally weave in the sources provided.
${langInstruction}

CRITICAL: Return the result as a valid JSON object with this schema:
{
    "title": "A catchy, SEO-optimized title",
    "metaDescription": "A 160-char meta description",
    "content": "The full blog post in Markdown format",
    "tags": ["tag1", "tag2", "tag3"]
}`

        const msg = await anthropic.messages.create({
            model: CONTENT_MODEL,
            max_tokens: isSeoOnly ? 512 : 4096,
            temperature: isSeoOnly ? 0.5 : 0.7,
            messages: [{ role: "user", content: prompt }]
        })

        const text = msg.content[0].type === 'text' ? msg.content[0].text : '{}'

        let data
        try {
            data = parseClaudeJSON(text)
        } catch {
            // Fallback if JSON parsing fails
            data = {
                title: topic,
                metaDescription: "Generated content",
                content: text,
                tags: []
            }
        }

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Draft API] Credit deduction error (draft already delivered):", creditError)
        } else if (!success) {
            console.warn("[Draft API] Credit deduction returned false (race condition) for user:", user.id)
        }

        return NextResponse.json(data)

    } catch (error: unknown) {
        console.error("[Draft API] Error:", error)
        return NextResponse.json(
            { error: "Failed to generate draft. Please try again." },
            { status: 500 }
        )
    }
}
