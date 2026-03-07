import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { AI_MODELS } from '@/lib/ai/config'
import { parseClaudeJSON } from '@/lib/utils/parse-json'
import { createClient } from '@/lib/supabase-server'
import { checkRateLimit } from '@/lib/rate-limit'

export const maxDuration = 60

// Best-effort in-memory cache (resets on cold start in serverless).
// TODO: Migrate to Upstash Redis when UPSTASH_REDIS_REST_* env vars are configured.
const CACHE_DURATION = 24 * 60 * 60 * 1000
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedTopics: any = null
let lastFetch: number = 0

export async function GET() {
    try {
        // Auth check — only logged-in users can access hot topics
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
        }

        // Check cache
        const now = Date.now()
        if (cachedTopics && (now - lastFetch) < CACHE_DURATION) {
            return NextResponse.json(cachedTopics)
        }

        // Lazy-init Anthropic client (env vars checked at request time, not import time)
        const apiKey = process.env.ANTHROPIC_API_KEY
        if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set")
        const anthropic = new Anthropic({ apiKey })

        // Generate fresh topics
        const message = await anthropic.messages.create({
            model: AI_MODELS.content.research.model,
            max_tokens: AI_MODELS.content.research.maxTokens,
            temperature: AI_MODELS.content.research.temperature,
            messages: [{
                role: "user",
                content: `Generate 4 trending blog topics for ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}. Include a mix of:
- Technology trends
- Business & marketing
- AI tools
- Content creation

For each topic, provide:
- title: Catchy, specific title (30-50 chars)
- description: Brief description (80-100 chars)
- category: One of [Technology, Business, Marketing, AI]
- trend: "rising" or "hot"

IMPORTANT: Respond ONLY with valid JSON. No markdown, no code blocks, no extra text.

Format: Array of 4 objects with the structure above.`
            }]
        })

        const responseText = message.content[0].type === 'text'
            ? message.content[0].text
            : '[]'

        // Use robust JSON parser
        const topics = parseClaudeJSON(responseText)

        // Update cache
        cachedTopics = { topics, generatedAt: new Date().toISOString() }
        lastFetch = now

        return NextResponse.json(cachedTopics)

    } catch (error: unknown) {
        console.error('Hot topics generation error:', error)
        return NextResponse.json(
            { error: 'Failed to generate topics' },
            { status: 500 }
        )
    }
}
