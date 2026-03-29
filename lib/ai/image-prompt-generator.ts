// lib/ai/image-prompt-generator.ts

import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS, ImageRequirements } from './config'

export async function generateImagePrompt(
    requirements: ImageRequirements,
    blogTitle: string
): Promise<string> {
    // Lazy-init Anthropic client (env vars checked at request time, not import time)
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set")
    const anthropic = new Anthropic({ apiKey })

    const modelType = requirements.needsText ? 'Ideogram v3 / Recraft v3 (text-specialized)' : 'FLUX'

    const prompt = `Generate a detailed image generation prompt for an AI image model.

Context:
- Blog Title: "${blogTitle}"
- Image Type: ${requirements.imageType}
- Style Requirements: ${requirements.style}
- Model: ${modelType}
- Needs Text: ${requirements.needsText}
${requirements.needsText ? `- Text to Include: "${requirements.textContent}"` : ''}

Create a prompt that will generate a professional 16:9 blog header image.

Requirements:
${requirements.needsText
            ? `- The text "${requirements.textContent}" must be PROMINENTLY displayed and readable
- Use clear, bold typography
- Ensure text is the focal point`
            : `- NO text, numbers, or typography anywhere in the image
- Pure visual composition`}
- Professional quality suitable for a business blog
- Modern, clean aesthetic
- Appropriate colors and composition
- Clear focal point
- 16:9 aspect ratio optimized

Be specific about:
- Composition and layout
- Color palette
- Lighting and mood
- Visual elements
- Style (illustration/photo/etc)

Keep the prompt under 150 words. Be detailed but concise.`

    const message = await anthropic.messages.create({
        model: AI_MODELS.content.imagePrompt.model,
        max_tokens: AI_MODELS.content.imagePrompt.maxTokens,
        temperature: AI_MODELS.content.imagePrompt.temperature,
        messages: [{
            role: "user",
            content: prompt
        }]
    })

    const generatedPrompt = message.content[0].type === 'text'
        ? message.content[0].text
        : `A professional ${requirements.imageType} for a blog about: ${blogTitle}`

    return generatedPrompt.trim()
}
