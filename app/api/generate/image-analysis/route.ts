import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'
import { parseClaudeJSON } from '@/lib/utils/parse-json'

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const { blogTitle, blogExcerpt } = await req.json()

        if (!blogTitle || !blogExcerpt) {
            return NextResponse.json(
                { error: 'blogTitle and blogExcerpt are required' },
                { status: 400 }
            )
        }

        console.log('🔍 Analyzing image requirements...')

        const message = await anthropic.messages.create({
            model: AI_MODELS.content.imageAnalysis.model,
            max_tokens: AI_MODELS.content.imageAnalysis.maxTokens,
            temperature: AI_MODELS.content.imageAnalysis.temperature,
            messages: [{
                role: "user",
                content: `Analyze this blog post and determine the optimal featured image requirements.

Blog Title: "${blogTitle}"
Blog Excerpt: "${blogExcerpt}"

Determine:
1. Does the image NEED text/typography? (Only say YES if text is ESSENTIAL, like for:
   - "Top 5/10/15 Tips" articles (needs numbers)
   - Quote-focused posts (needs the actual quote)
   - Statistics/data posts (needs numbers/percentages like "85%")
   - Step-by-step guides (needs step numbers)
   
   DO NOT include text for general articles or how-to guides)

2. If text IS needed, what EXACT text should appear? (Keep it SHORT - max 5 words)

3. What type of image: illustration, photo, infographic, quote, or statistic?

4. Describe the visual style (colors, mood, composition)

IMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.

Format:
{
  "needsText": false,
  "textContent": null,
  "imageType": "illustration",
  "style": "modern professional clean design"
}`
            }]
        })

        const responseText = message.content[0].type === 'text'
            ? message.content[0].text
            : '{}'

        const analysis = parseClaudeJSON(responseText)

        return NextResponse.json({
            success: true,
            needsText: Boolean(analysis.needsText),
            textContent: analysis.textContent || null,
            imageType: analysis.imageType || 'illustration',
            style: analysis.style || 'modern, professional',
        })

    } catch (error: unknown) {
        console.error('❌ Image analysis error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Image analysis failed' },
            { status: 500 }
        )
    }
}
