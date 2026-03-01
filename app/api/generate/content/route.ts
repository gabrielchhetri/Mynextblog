import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'
import { getTemplatePrompt, getTemplateById } from '@/lib/blog-templates'
import { checkRateLimit } from '@/lib/rate-limit'
import { contentGenerationSchema } from '@/lib/validation'
import { CREDIT_COSTS } from '@/lib/pricing'

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const runtime = 'nodejs'
export const maxDuration = 120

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
        const parsed = contentGenerationSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { topic, research, templateId } = parsed.data

        // Pre-check credits
        const creditCost = CREDIT_COSTS.writing
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. Content generation requires ${creditCost} credits.` },
                { status: 402 }
            )
        }

        console.log(`✍️ Starting content generation with Claude Sonnet 4.6`)
        console.log(`📋 Template: ${templateId || 'default'}`)

        // Get template if provided
        const template = templateId ? getTemplateById(templateId) : null

        // Build prompt based on template or default
        let prompt: string

        if (template) {
            // Use template-specific prompt
            prompt = getTemplatePrompt(template, topic)
        } else {
            // Default prompt (fallback)
            const outlineContext = research?.outline
                ? `
Outline:
- Introduction: ${research.outline.introduction}
${(research.outline.sections ?? []).map((s: { title: string; points: string[] }, i: number) =>
                    `- Section ${i + 1}: ${s.title}\n  ${s.points.join('\n  ')}`
                ).join('\n')}
- Conclusion: ${research.outline.conclusion}

Target Keywords: ${research.keywords?.join(', ') || 'N/A'}
Target Audience: ${research.targetAudience || 'General readers'}
Tone: ${research.tone || 'Professional'}
`
                : ''

            prompt = `Write a comprehensive, SEO-optimized blog post about: "${topic}"

${outlineContext}

Requirements:
- Length: 1000-1500 words
- Structure: Clear H2 and H3 headings
- Style: Engaging, informative, natural flow
- SEO: Include target keywords naturally
- Format: Use short paragraphs (2-3 sentences)
- Include: Introduction, main sections with subheadings, conclusion
- Add: Call-to-action at the end

Write the complete blog post in markdown format. Use proper heading hierarchy (## for H2, ### for H3).`
        }

        // Generate content with Claude Sonnet 4.6
        const message = await anthropic.messages.create({
            model: AI_MODELS.content.generation.model,
            max_tokens: AI_MODELS.content.generation.maxTokens,
            temperature: AI_MODELS.content.generation.temperature,
            messages: [{
                role: "user",
                content: prompt
            }]
        })

        const content = message.content[0].type === 'text'
            ? message.content[0].text
            : ''

        // Extract title from first heading or use topic
        const titleMatch = content.match(/^#\s+(.+)$/m)
        const title = titleMatch ? titleMatch[1] : topic

        // Calculate word count
        const wordCount = content.split(/\s+/).length

        console.log(`✅ Content generated: ${wordCount} words`)
        if (template) {
            console.log(`📋 Used template: ${template.name}`)
        }

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Generate Content] Credit deduction error (content already delivered):", creditError)
        } else if (!success) {
            console.warn("[Generate Content] Credit deduction returned false (race condition) for user:", user.id)
        }

        return NextResponse.json({
            success: true,
            content,
            title,
            wordCount,
            templateUsed: template?.name || 'Default',
            model: AI_MODELS.content.generation.model,
        })

    } catch (error: unknown) {
        console.error('❌ Content generation error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Content generation failed' },
            { status: 500 }
        )
    }
}
