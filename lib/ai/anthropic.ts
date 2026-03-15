import Anthropic from "@anthropic-ai/sdk"
import { withRetry } from "@/lib/utils/retry"

// Lazy-initialized: env vars may not be available at build time
let _anthropic: Anthropic | null = null
function getAnthropicClient(): Anthropic {
    if (!_anthropic) {
        const apiKey = process.env.ANTHROPIC_API_KEY
        if (!apiKey) throw new Error("Missing ANTHROPIC_API_KEY environment variable")
        _anthropic = new Anthropic({ apiKey })
    }
    return _anthropic
}

// ── Model IDs ─────────────────────────────────────────────────────────────────
export const CONTENT_MODEL = "claude-sonnet-4-6"           // Long-form blog writing
export const FAST_MODEL = "claude-haiku-4-5-20251001"      // Research, SEO, image prompts

// ── Shared Types ──────────────────────────────────────────────────────────────
export interface ResearchResult {
    title: string
    summary: string
    outline?: string
    keyPoints: string[]
    keywords?: string[]
    sources?: { title: string; url: string; snippet?: string }[]
    trendingAngles?: string[]
}

// ── Language Helpers ──────────────────────────────────────────────────────────
const LANGUAGE_MAP: Record<string, string> = {
    'en': 'English',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'pt-br': 'Portuguese (Brazil)',
    'hi': 'Hindi'
}

const getLanguageName = (code: string) => LANGUAGE_MAP[code] || 'English'

const getLanguageInstructions = (code: string): string => {
    switch (code) {
        case 'pt-br': return 'Use Brazilian Portuguese (PT-BR) conventions and regional expressions. Avoid European Portuguese (PT-PT) phrasing.'
        case 'hi': return 'Write in native Devanagari script with an authentic Hindi blogging voice — engaging and professional, not machine-translated.'
        case 'fr': return 'Use the appropriate register (tu/vous) based on topic context. Ensure natural French flow.'
        case 'de': return 'Respect German compound noun conventions and the correct formal/informal register (Sie/du).'
        default: return ''
    }
}

// ── Research (Claude Haiku — Primary) ─────────────────────────────────────────
export async function researchTopic(
    topic: string,
    config: { audience?: string; length?: string } = {},
    language: string = 'en'
): Promise<ResearchResult> {
    const anthropic = getAnthropicClient()

    // M-8: Sanitise input to prevent prompt injection
    if (topic.length > 200) throw new Error("Topic too long")
    const sanitizedTopic = topic.replace(/[<>"'`]/g, '').trim()

    const targetLanguage = getLanguageName(language)
    const langInstructions = getLanguageInstructions(language)

    const systemPrompt = `You are Synapse, an expert research agent specializing in comprehensive topic analysis for blog content creation.
Your role is to produce structured, factual, SEO-optimized research that a blog writer can immediately use.
${langInstructions ? `Language instruction: ${langInstructions}` : ''}
CRITICAL: All output content MUST be in ${targetLanguage}.
Always return strictly valid JSON with no preamble. Start with '{' and end with '}'.`

    const userPrompt = `Research the following topic thoroughly for a blog post.

Topic: "${sanitizedTopic}"
Target Audience: ${config.audience || 'General'}
Content Depth: ${config.length || 'Comprehensive'}
Output Language: ${targetLanguage}

Return a JSON object matching this exact schema:
{
  "title": "Compelling SEO-optimized blog post title in ${targetLanguage}",
  "summary": "Executive summary in ${targetLanguage} (3-4 paragraphs) covering key findings, trends, and actionable insights.",
  "outline": "Detailed blog post outline with H2 and H3 sections in ${targetLanguage}",
  "keyPoints": [
    "Specific insight with data or stat in ${targetLanguage}",
    "Major trend or industry shift in ${targetLanguage}",
    "Technical or strategic insight in ${targetLanguage}",
    "Market or competitive landscape note in ${targetLanguage}",
    "Future prediction or trajectory in ${targetLanguage}",
    "Expert-level niche observation in ${targetLanguage}"
  ],
  "keywords": ["primary_keyword", "secondary_keyword_1", "secondary_keyword_2", "long_tail_phrase_1", "long_tail_phrase_2"],
  "sources": [
    {
      "title": "Source title in ${targetLanguage}",
      "url": "https://example.com",
      "snippet": "2-3 sentence summary of this source's unique contribution in ${targetLanguage}"
    }
  ],
  "trendingAngles": [
    "Angle gaining traction right now in ${targetLanguage}",
    "Controversial or debated perspective in ${targetLanguage}",
    "Under-reported technical aspect in ${targetLanguage}"
  ]
}

IMPORTANT: Output MUST be strictly valid JSON. No markdown. No preamble. Start with '{'.`

    // M-6: 50s timeout + M-7: retry on 5xx/429
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 50_000)

    try {
        const msg = await withRetry(() =>
            anthropic.messages.create(
                {
                    model: FAST_MODEL,
                    max_tokens: 3000,
                    system: systemPrompt,
                    messages: [{ role: "user", content: userPrompt }]
                },
                { signal: controller.signal }
            )
        )

        const raw = msg.content[0].type === 'text' ? msg.content[0].text : ''

        const firstBrace = raw.indexOf('{')
        const lastBrace = raw.lastIndexOf('}')
        if (firstBrace === -1 || lastBrace === -1) {
            throw new Error("Research response did not contain valid JSON")
        }

        const jsonStr = raw.substring(firstBrace, lastBrace + 1)

        try {
            return JSON.parse(jsonStr) as ResearchResult
        } catch {
            // Attempt to fix trailing commas
            const cleaned = jsonStr.replace(/,\s*([\]}])/g, '$1')
            return JSON.parse(cleaned) as ResearchResult
        }
    } finally {
        clearTimeout(timeout)
    }
}

// ── Content Generation (Claude Sonnet — Primary) ──────────────────────────────
export async function generateDraft(
    research: ResearchResult,
    context?: string,
    language: string = 'en',
    maxWords: number = 1200
): Promise<string> {
    const anthropic = getAnthropicClient()

    const targetLanguage = getLanguageName(language)
    const langInstructions = getLanguageInstructions(language)

    // Build word target range: e.g. 800 → "700-800 words", 1200 → "1000-1200 words"
    const wordFloor = Math.round(maxWords * 0.85)
    const wordTarget = `${wordFloor}-${maxWords} words`

    const systemPrompt = `You are an expert blog writer with a professional yet engaging tone.
Your task is to write a comprehensive, SEO-optimized blog post based on the provided research.

CRITICAL: You MUST write the entire post in ${targetLanguage}.
${langInstructions ? `IMPORTANT: ${langInstructions}` : ''}

Guidelines:
- Use meaningful H2 and H3 headings.
- Write in valid Markdown.
- Be detailed yet readable — target ${wordTarget}. Do NOT exceed ${maxWords} words.
- Weave SEO keywords naturally throughout the content.
- Do NOT include a title at the top (handled separately by metadata).
- Naturally cite sources inline where relevant (e.g., "According to [Source Title](url)...").
- Include a "Sources" or "References" section at the end with linked citations.`

    const sourcesBlock = research.sources?.length
        ? `Sources:\n${research.sources.map((s, i) => `${i + 1}. [${s.title}](${s.url})${s.snippet ? ` — ${s.snippet}` : ''}`).join('\n')}`
        : ''

    const userPrompt = `Title: ${research.title}
Summary: ${research.summary}
Outline: ${research.outline}
Key Points: ${research.keyPoints?.join(", ") || ''}
Keywords: ${research.keywords?.join(", ") || ''}
${sourcesBlock}
${context ? `Additional Context: ${context}` : ""}

Write the full blog post in ${targetLanguage} now. Make sure to cite the provided sources inline and include a References section at the end.`

    // M-6: 50s timeout + M-7: retry on 5xx/429
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 50_000)

    try {
        const msg = await withRetry(() =>
            anthropic.messages.create(
                {
                    model: CONTENT_MODEL,
                    max_tokens: 4096,
                    system: systemPrompt,
                    messages: [{ role: "user", content: userPrompt }]
                },
                { signal: controller.signal }
            )
        )

        const contentBlock = msg.content[0]
        return contentBlock.type === 'text' ? contentBlock.text : ''
    } finally {
        clearTimeout(timeout)
    }
}

// ── SEO Generation (Claude Haiku — Primary) ───────────────────────────────────
export async function generateSEO(
    title: string,
    content: string,
    language: string = 'en'
): Promise<{ metaTitle: string; metaDescription: string; slug: string; tags: string[] }> {
    const anthropic = getAnthropicClient()

    const targetLanguage = getLanguageName(language)

    // M-6: 50s timeout + M-7: retry on 5xx/429
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 50_000)

    try {
        const msg = await withRetry(() =>
            anthropic.messages.create(
                {
                    model: FAST_MODEL,
                    max_tokens: 500,
                    system: `You are an SEO expert. Return only valid JSON with no preamble. All content in ${targetLanguage}.`,
                    messages: [{
                        role: "user",
                        content: `Generate SEO metadata for this blog post.
Title: ${title}
Content excerpt (first 500 chars): ${content.substring(0, 500)}

Return JSON:
{
  "metaTitle": "60-char max SEO title in ${targetLanguage}",
  "metaDescription": "150-160 char meta description in ${targetLanguage}",
  "slug": "url-friendly-slug-in-english",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"]
}`
                    }]
                },
                { signal: controller.signal }
            )
        )

        const raw = msg.content[0].type === 'text' ? msg.content[0].text : '{}'
        const firstBrace = raw.indexOf('{')
        const lastBrace = raw.lastIndexOf('}')
        const jsonStr = raw.substring(firstBrace, lastBrace + 1)
        return JSON.parse(jsonStr)
    } finally {
        clearTimeout(timeout)
    }
}
