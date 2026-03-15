/**
 * lib/ai/gemini.ts — Fallback AI Provider (Google Gemini)
 *
 * Gemini is NOT the primary provider. It is used ONLY as a fallback when:
 *   1. The primary Anthropic API call fails (network error, timeout, 5xx)
 *   2. Anthropic credits are exhausted (402 / overload response)
 *
 * Primary routing:
 *   Research       → Claude Haiku 4.5   (fallback: Gemini 2.5 Flash)
 *   Content Writing → Claude Sonnet 4.6 (fallback: Gemini 2.5 Flash)
 *   SEO / Meta     → Claude Haiku 4.5   (fallback: Gemini 2.5 Flash)
 */

import { GoogleGenerativeAI } from "@google/generative-ai"
import type { ResearchResult } from "./anthropic"
import { withRetry } from "@/lib/utils/retry"

// ── Gemini client (lazy-init, only when needed) ───────────────────────────────
const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) throw new Error("GEMINI_API_KEY is not set — Gemini fallback unavailable.")
    return new GoogleGenerativeAI(apiKey)
}

const GEMINI_MODEL = "gemini-2.5-flash"

// ── Fallback: Research ────────────────────────────────────────────────────────
export async function researchTopicFallback(
    topic: string,
    config: { audience?: string; length?: string } = {},
    language: string = 'en'
): Promise<ResearchResult> {
    const LANGUAGE_MAP: Record<string, string> = {
        'en': 'English', 'es': 'Spanish', 'fr': 'French',
        'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
    }
    const targetLanguage = LANGUAGE_MAP[language] || 'English'

    console.warn(`[Gemini Fallback] Using Gemini for research on topic: "${topic}"`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const prompt = `You are a research assistant. Research the following topic for a blog post.
Topic: "${topic}"
Target Audience: ${config.audience || 'General'}
Content Depth: ${config.length || 'Comprehensive'}
Output Language: ${targetLanguage}

Return ONLY valid JSON (no preamble, no markdown). Start with '{'.
{
  "title": "SEO-optimized blog title in ${targetLanguage}",
  "summary": "3-4 paragraph executive summary in ${targetLanguage}",
  "outline": "Detailed H2/H3 blog outline in ${targetLanguage}",
  "keyPoints": ["insight 1", "insight 2", "insight 3", "insight 4", "insight 5"],
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "sources": [{"title": "Source title", "url": "https://example.com", "snippet": "Brief summary"}],
  "trendingAngles": ["angle 1", "angle 2", "angle 3"]
}`

    const result = await withRetry(() => model.generateContent(prompt))
    const text = result.response.text()

    const firstBrace = text.indexOf('{')
    const lastBrace = text.lastIndexOf('}')
    if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("[Gemini Fallback] Research response did not contain valid JSON")
    }

    const jsonStr = text.substring(firstBrace, lastBrace + 1)
    try {
        return JSON.parse(jsonStr) as ResearchResult
    } catch {
        const cleaned = jsonStr.replace(/,\s*([\]}])/g, '$1')
        return JSON.parse(cleaned) as ResearchResult
    }
}

// ── Fallback: Content Writing ─────────────────────────────────────────────────
export async function generateDraftFallback(
    research: ResearchResult,
    context?: string,
    language: string = 'en',
    maxWords: number = 1200
): Promise<string> {
    const LANGUAGE_MAP: Record<string, string> = {
        'en': 'English', 'es': 'Spanish', 'fr': 'French',
        'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
    }
    const targetLanguage = LANGUAGE_MAP[language] || 'English'

    console.warn(`[Gemini Fallback] Using Gemini for content writing: "${research.title}"`)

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

// ── Fallback: SEO ─────────────────────────────────────────────────────────────
export async function generateSEOFallback(
    title: string,
    content: string,
    language: string = 'en'
): Promise<{ metaTitle: string; metaDescription: string; slug: string; tags: string[] }> {
    const LANGUAGE_MAP: Record<string, string> = {
        'en': 'English', 'es': 'Spanish', 'fr': 'French',
        'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
    }
    const targetLanguage = LANGUAGE_MAP[language] || 'English'

    console.warn(`[Gemini Fallback] Using Gemini for SEO: "${title}"`)

    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL })

    const prompt = `Generate SEO metadata for this blog post. Return ONLY valid JSON, no preamble.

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

