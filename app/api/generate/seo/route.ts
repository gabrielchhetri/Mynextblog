import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'
import { parseClaudeJSON } from '@/lib/utils/parse-json'
import { checkRateLimit } from '@/lib/rate-limit'
import { seoGenerationSchema } from '@/lib/validation'
import { CREDIT_COSTS } from '@/lib/pricing'

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const supabase = await createClient()

        // Verify authentication
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
        }

        // Validate input
        const parsed = seoGenerationSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { title, content } = parsed.data

        // Pre-check credits
        const creditCost = CREDIT_COSTS.seo
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. SEO generation requires ${creditCost} credits.` },
                { status: 402 }
            )
        }

        console.log(`🔍 Generating SEO metadata with Claude Haiku`)

        // Use Claude Haiku for SEO optimization
        const message = await anthropic.messages.create({
            model: AI_MODELS.content.seo.model,
            max_tokens: AI_MODELS.content.seo.maxTokens,
            temperature: AI_MODELS.content.seo.temperature,
            messages: [{
                role: "user",
                content: `Generate SEO metadata for this blog post:

Title: ${title}

Content preview: ${content.substring(0, 500)}...

Generate:
1. SEO Title (50-60 characters, compelling, includes main keyword)
2. Meta Description (150-160 characters, actionable, includes keyword)
3. Focus Keyword (1-3 words)
4. Slug (URL-friendly, lowercase, hyphens)

IMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.

Format:
{
  "seoTitle": "...",
  "metaDescription": "...",
  "focusKeyword": "...",
  "slug": "..."
}`
            }]
        })

        const responseText = message.content[0].type === 'text'
            ? message.content[0].text
            : '{}'

        // Use robust JSON parser
        const seo = parseClaudeJSON(responseText)

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Generate SEO] Credit deduction error (SEO already delivered):", creditError)
        } else if (!success) {
            console.warn("[Generate SEO] Credit deduction returned false (race condition) for user:", user.id)
        }

        console.log(`✅ SEO metadata generated`)

        return NextResponse.json({
            success: true,
            seo,
            model: AI_MODELS.content.seo.model,
        })

    } catch (error: unknown) {
        console.error('❌ SEO generation error:', error)
        return NextResponse.json(
            {
                error: error instanceof Error ? error.message : 'SEO generation failed',
                details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.stack : undefined
            },
            { status: 500 }
        )
    }
}

