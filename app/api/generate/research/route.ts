import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'
import { parseClaudeJSON } from '@/lib/utils/parse-json'
import { checkRateLimit } from '@/lib/rate-limit'

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
})

export const runtime = 'nodejs'
export const maxDuration = 60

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

        const { topic } = await req.json()

        if (!topic) {
            return NextResponse.json({ error: 'Topic is required' }, { status: 400 })
        }

        console.log(`🔍 Starting research for topic: ${topic}`)

        // Use Claude Haiku for research
        const message = await anthropic.messages.create({
            model: AI_MODELS.content.research.model,
            max_tokens: AI_MODELS.content.research.maxTokens,
            temperature: AI_MODELS.content.research.temperature,
            messages: [{
                role: "user",
                content: `Research this blog topic and provide a comprehensive outline: "${topic}"

Analyze:
1. Main themes and subtopics
2. Target audience
3. Key questions to answer
4. Recommended structure (intro, 3-5 main sections, conclusion)
5. SEO keywords to target

IMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.

Format:
{
  "outline": {
    "introduction": "brief intro summary",
    "sections": [
      {"title": "Section 1", "points": ["point 1", "point 2"]},
      {"title": "Section 2", "points": ["point 1", "point 2"]}
    ],
    "conclusion": "brief conclusion summary"
  },
  "keywords": ["keyword1", "keyword2", "keyword3"],
  "targetAudience": "description",
  "tone": "professional"
}`
            }]
        })

        const responseText = message.content[0].type === 'text'
            ? message.content[0].text
            : '{}'

        // Use robust JSON parser
        const research = parseClaudeJSON(responseText)

        console.log(`✅ Research complete for: ${topic}`)

        return NextResponse.json({
            success: true,
            research,
            model: AI_MODELS.content.research.model,
        })

    } catch (error: unknown) {
        console.error('❌ Research generation error:', error)
        return NextResponse.json(
            {
                error: error instanceof Error ? error.message : 'Research generation failed',
                details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.stack : undefined
            },
            { status: 500 }
        )
    }
}
