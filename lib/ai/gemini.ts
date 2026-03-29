/**
 * lib/ai/gemini.ts — Google Gemini 3.1 Flash Provider
 *
 * Gemini 3.1 Flash is the PRIMARY provider for:
 *   1. Research (cheap + fast, large context)
 *   2. SEO optimization (doesn't need expensive models)
 *   3. Small editor edits (quick inline fixes)
 *
 * Also serves as BACKUP (3rd tier) for content writing:
 *   Content Writing → Claude Sonnet 4.6 (primary) → GPT-5.4 (fallback) → Gemini 3.1 Flash (backup)
 *
 * And as FALLBACK for legacy functions still used by other modules.
 */

import { GoogleGenerativeAI } from "@google/generative-ai"
import type { ResearchResult } from "./anthropic"
import { withRetry } from "@/lib/utils/retry"

// ── Gemini client (lazy-init, only when needed) ───────────────────────────────
const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set")
    return new GoogleGenerativeAI(apiKey)
}

const GEMINI_MODEL = "gemini-3.1-flash"

// ── Language Helpers ──────────────────────────────────────────────────────────
const LANGUAGE_MAP: Record<string, string> = {
    'en': 'English', 'es': 'Spanish', 'fr': 'French',
    'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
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

// ── Primary: Research (Gemini 3.1 Flash) ─────────────────────────────────────
export async function researchTopicGemini(
    topic: string,
    config: { audience?: string; length?: string } = {},
    language: string = 'en'
): Promise<ResearchResult> {
    const targetLanguage = getLanguageName(language)
    const langInstructions = getLanguageInstructions(language)

    // Sanitise input
    if (topic.length > 200) throw new Error("Topic too long")
    const sanitizedTopic = topic.replace(/[<>"'`]/g, '').trim()

    console.log(`[Gemini] Research — topic: "${sanitizedTopic}"`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const prompt = `You are Synapse, an expert research agent specializing in comprehensive topic analysis for blog content creation.
Your role is to produce structured, factual, SEO-optimized research that a blog writer can immediately use.
${langInstructions ? `Language instruction: ${langInstructions}` : ''}
CRITICAL: All output content MUST be in ${targetLanguage}.

Research the following topic thoroughly for a blog post.

Topic: "${sanitizedTopic}"
Target Audience: ${config.audience || 'General'}
Content Depth: ${config.length || 'Comprehensive'}
Output Language: ${targetLanguage}

Return ONLY valid JSON (no preamble, no markdown). Start with '{'.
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

    const result = await withRetry(() => model.generateContent(prompt))
    const text = result.response.text()

    const firstBrace = text.indexOf('{')
    const lastBrace = text.lastIndexOf('}')
    if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("[Gemini] Research response did not contain valid JSON")
    }

    const jsonStr = text.substring(firstBrace, lastBrace + 1)
    try {
        return JSON.parse(jsonStr) as ResearchResult
    } catch {
        const cleaned = jsonStr.replace(/,\s*([\]}])/g, '$1')
        return JSON.parse(cleaned) as ResearchResult
    }
}

// ── Primary: SEO (Gemini 3.1 Flash) ──────────────────────────────────────────
export async function generateSEOGemini(
    title: string,
    content: string,
    language: string = 'en'
): Promise<{ metaTitle: string; metaDescription: string; slug: string; tags: string[] }> {
    const targetLanguage = getLanguageName(language)

    console.log(`[Gemini] SEO — title: "${title}"`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const prompt = `Generate SEO metadata for this blog post. Return ONLY valid JSON, no preamble. All content in ${targetLanguage}.

Title: ${title}
Content excerpt: ${content.substring(0, 500)}
Language: ${targetLanguage}

{
  "metaTitle": "60-char max SEO title in ${targetLanguage}",
  "metaDescription": "150-160 char meta description in ${targetLanguage}",
  "slug": "url-friendly-slug-in-english",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"]
}`

    const result = await withRetry(() => model.generateContent(prompt))
    const text = result.response.text()
    const firstBrace = text.indexOf('{')
    const lastBrace = text.lastIndexOf('}')
    const jsonStr = text.substring(firstBrace, lastBrace + 1)
    return JSON.parse(jsonStr)
}

// ── Primary: Small Editor Edits (Gemini 3.1 Flash) ──────────────────────────
export async function optimizeSmallEditGemini(
    content: string,
    keyword: string | undefined,
    instructions: string | undefined,
    language?: string
): Promise<string> {
    console.log(`[Gemini] Small edit optimization`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const langNote = language && language !== 'en'
        ? ` Produce the optimized content in ${language.toUpperCase()} (native quality, not translated).`
        : ''

    const prompt = `You are an expert SEO copywriter. You will be given HTML content. Your goal is to make small improvements based on the user's instructions (e.g., fix grammar, improve word choice, tighten phrasing) WITHOUT changing the structure or core meaning. Return ONLY the improved HTML.${langNote}

Keyword: ${keyword || 'None'}
Instructions: ${instructions || 'Improve clarity and readability'}

Current Content (HTML):
${content}`

    const result = await withRetry(() => model.generateContent(prompt))
    return result.response.text()
}

// ── Backup: Content Writing (3rd tier fallback) ──────────────────────────────
export async function generateDraftFallback(
    research: ResearchResult,
    context?: string,
    language: string = 'en',
    maxWords: number = 1200
): Promise<string> {
    const targetLanguage = getLanguageName(language)

    console.warn(`[Gemini Backup] Using Gemini 3.1 Flash for content writing: "${research.title}"`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const wordFloor = Math.round(maxWords * 0.85)
    const wordTarget = `${wordFloor}-${maxWords} words`

    const prompt = `You are an expert blog writer. Write a comprehensive, SEO-optimized blog post in ${targetLanguage}.

Title: ${research.title}
Summary: ${research.summary}
Outline: ${research.outline}
Key Points: ${research.keyPoints?.join(", ") || ''}
Keywords: ${research.keywords?.join(", ") || ''}
${context ? `Additional Context: ${context}` : ""}

Guidelines:
- Use H2 and H3 headings
- Write in valid Markdown
- Target ${wordTarget}. Do NOT exceed ${maxWords} words.
- Do NOT include the title at the top
- Write entirely in ${targetLanguage}

Write the full blog post now:`

    const result = await withRetry(() => model.generateContent(prompt))
    return result.response.text()
}

// ── Fallback: Research (kept for backward compat with pipeline imports) ───────
export async function researchTopicFallback(
    topic: string,
    config: { audience?: string; length?: string } = {},
    language: string = 'en'
): Promise<ResearchResult> {
    // Now Gemini IS the primary — this just delegates to the primary function
    // Kept as a named export so existing imports don't break during migration
    return researchTopicGemini(topic, config, language)
}

// ── Fallback: SEO (kept for backward compat) ─────────────────────────────────
export async function generateSEOFallback(
    title: string,
    content: string,
    language: string = 'en'
): Promise<{ metaTitle: string; metaDescription: string; slug: string; tags: string[] }> {
    return generateSEOGemini(title, content, language)
}
