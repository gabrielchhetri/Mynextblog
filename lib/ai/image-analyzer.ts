import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS, ImageGenerationRequest, ImageRequirements } from './config'
import { parseClaudeJSON } from '@/lib/utils/parse-json'

export async function analyzeImageRequirements(
    request: ImageGenerationRequest
): Promise<ImageRequirements> {
    // Lazy-init Anthropic client (env vars checked at request time, not import time)
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set")
    const anthropic = new Anthropic({ apiKey })

    const prompt = `Analyze this blog post and determine the optimal featured image requirements.

Blog Title: "${request.blogTitle}"
Blog Excerpt: "${request.blogExcerpt}"

Determine:
1. Does the image NEED text/typography? (Only say YES if text is ESSENTIAL, like for:
   - "Top 5/10/15 Tips" articles (needs numbers)
   - Quote-focused posts (needs the actual quote)
   - Statistics/data posts (needs numbers/percentages like "85%")
   - Step-by-step guides (needs step numbers like "Step 1", "Step 2")
   - List articles with specific numbered items
   - Infographics with key metrics
   
   DO NOT include text for:
   - General articles, stories, or how-to guides
   - Descriptive content without specific numbers/quotes
   - Educational posts without lists
   - Narrative-style content)

2. If text IS needed, what EXACT text should appear in the image? (Keep it SHORT - max 5 words)

3. What type of image best suits this content?
   - illustration: Modern digital art style
   - photo: Realistic photographic style
   - infographic: Data visualization with text
   - quote: Inspirational quote design
   - statistic: Number-focused visual

4. Describe the optimal visual style (colors, mood, composition)

IMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.

Format:
{
  "needsText": true,
  "textContent": "exact short text",
  "imageType": "illustration",
  "style": "detailed style description"
}`

    const message = await anthropic.messages.create({
        model: AI_MODELS.content.imageAnalysis.model,
        max_tokens: AI_MODELS.content.imageAnalysis.maxTokens,
        temperature: AI_MODELS.content.imageAnalysis.temperature,
        messages: [{
            role: "user",
            content: prompt
        }]
    })

    const responseText = message.content[0].type === 'text'
        ? message.content[0].text
        : '{}'

    try {
        // Use robust JSON parser
        const analysis = parseClaudeJSON(responseText)

        return {
            needsText: Boolean(analysis.needsText),
            textContent: analysis.textContent || null,
            imageType: analysis.imageType || 'illustration',
            style: analysis.style || 'modern, professional',
        }
    } catch (error) {
        console.error('Failed to parse image requirements:', error)
        // Return safe defaults
        return {
            needsText: false,
            textContent: undefined,
            imageType: 'illustration',
            style: 'modern, professional, clean design',
        }
    }
}
