import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(req: NextRequest) {
    try {
        const { blogTitle, imageType, style, needsText, textContent } = await req.json()

        if (!blogTitle) {
            return NextResponse.json(
                { error: 'blogTitle is required' },
                { status: 400 }
            )
        }

        console.log('✍️ Generating image prompt...')

        const modelType = needsText ? 'Ideogram v2' : 'FLUX'

        const message = await anthropic.messages.create({
            model: AI_MODELS.content.imagePrompt.model,
            max_tokens: AI_MODELS.content.imagePrompt.maxTokens,
            temperature: AI_MODELS.content.imagePrompt.temperature,
            messages: [{
                role: "user",
                content: `Generate a detailed image generation prompt for an AI image model.

Context:
- Blog Title: "${blogTitle}"
- Image Type: ${imageType || 'illustration'}
- Style Requirements: ${style || 'modern professional'}
- Model: ${modelType}
- Needs Text: ${needsText}
${needsText ? `- Text to Include: "${textContent}"` : ''}

Create a prompt that will generate a professional 16:9 blog header image.

Requirements:
${needsText
                        ? `- The text "${textContent}" must be PROMINENTLY displayed and readable
- Use clear, bold typography
- Ensure text is the focal point`
                        : `- NO text, numbers, or typography anywhere in the image
- Pure visual composition`}
- Professional quality suitable for a business blog
- Modern, clean aesthetic
- Appropriate colors and composition
- Clear focal point
- 16:9 aspect ratio optimized

Be specific about composition, color palette, lighting, mood, and visual elements.

Keep the prompt under 150 words. Be detailed but concise.`
            }]
        })

        const prompt = message.content[0].type === 'text'
            ? message.content[0].text
            : `A professional ${imageType || 'illustration'} for a blog about: ${blogTitle}`

        return NextResponse.json({
            success: true,
            prompt: prompt.trim(),
        })

    } catch (error: unknown) {
        console.error('❌ Image prompt error:', error)
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Image prompt generation failed' },
            { status: 500 }
        )
    }
}
