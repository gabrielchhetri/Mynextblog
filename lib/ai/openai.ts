/**
 * lib/ai/openai.ts — GPT-5.4 Provider (Writing Fallback + Section Rewrite)
 *
 * GPT-5.4 is used as:
 *   1. Fallback for content writing when Claude Sonnet 4.6 fails
 *   2. Primary model for section-level editor rewrites
 *
 * Primary routing:
 *   Content Writing → Claude Sonnet 4.6 (primary) → GPT-5.4 (fallback) → Gemini 3.1 Flash (backup)
 *   Section Rewrite → GPT-5.4 (primary)
 */

import OpenAI from "openai"
import type { ResearchResult } from "./anthropic"
import { withRetry } from "@/lib/utils/retry"

// ── OpenAI client (lazy-init, only when needed) ─────────────────────────────
let _openai: OpenAI | null = null
function getOpenAIClient(): OpenAI {
    if (!_openai) {
        const apiKey = process.env.OPENAI_API_KEY
        if (!apiKey) throw new Error("Missing OPENAI_API_KEY environment variable")
        _openai = new OpenAI({ apiKey })
    }
    return _openai
}

export const GPT_MODEL = "gpt-5.4"

// ── Language Helpers ─────────────────────────────────────────────────────────
const LANGUAGE_MAP: Record<string, string> = {
    'en': 'English', 'es': 'Spanish', 'fr': 'French',
    'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
}

// ── Content Writing (Fallback) ───────────────────────────────────────────────
export async function generateDraftGPT(
    research: ResearchResult,
    context?: string,
    language: string = 'en',
    maxWords: number = 1200
): Promise<string> {
    const targetLanguage = LANGUAGE_MAP[language] || 'English'

    console.warn(`[GPT Fallback] Using GPT-5.4 for content writing: "${research.title}"`)

    const openai = getOpenAIClient()

    const wordFloor = Math.round(maxWords * 0.85)
    const wordTarget = `${wordFloor}-${maxWords} words`

    const sourcesBlock = research.sources?.length
        ? `Sources:\n${research.sources.map((s, i) => `${i + 1}. [${s.title}](${s.url})${s.snippet ? ` — ${s.snippet}` : ''}`).join('\n')}`
        : ''

    const response = await withRetry(() =>
        openai.chat.completions.create({
            model: GPT_MODEL,
            max_tokens: 4096,
            temperature: 0.7,
            messages: [
                {
                    role: "system",
                    content: `You are an expert blog writer with a professional yet engaging tone.
Your task is to write a comprehensive, SEO-optimized blog post based on the provided research.

CRITICAL: You MUST write the entire post in ${targetLanguage}.

Guidelines:
- Use meaningful H2 and H3 headings.
- Write in valid Markdown.
- Be detailed yet readable — target ${wordTarget}. Do NOT exceed ${maxWords} words.
- Weave SEO keywords naturally throughout the content.
- Do NOT include a title at the top (handled separately by metadata).
- Naturally cite sources inline where relevant (e.g., "According to [Source Title](url)...").
- Include a "Sources" or "References" section at the end with linked citations.`
                },
                {
                    role: "user",
                    content: `Title: ${research.title}
Summary: ${research.summary}
Outline: ${research.outline}
Key Points: ${research.keyPoints?.join(", ") || ''}
Keywords: ${research.keywords?.join(", ") || ''}
${sourcesBlock}
${context ? `Additional Context: ${context}` : ""}

Write the full blog post in ${targetLanguage} now. Make sure to cite the provided sources inline and include a References section at the end.`
                }
            ]
        })
    )

    return response.choices[0]?.message?.content || ''
}

// ── Section Rewrite (Editor — Primary for section-level rewrites) ────────────
export async function rewriteSectionGPT(
    content: string,
    keyword: string | undefined,
    instructions: string | undefined,
    language?: string
): Promise<string> {
    const openai = getOpenAIClient()

    const langNote = language && language !== 'en'
        ? ` Produce the optimized content in ${language.toUpperCase()} (native quality, not translated).`
        : ''

    const response = await withRetry(() =>
        openai.chat.completions.create({
            model: GPT_MODEL,
            max_tokens: 4096,
            temperature: 0.7,
            messages: [
                {
                    role: "system",
                    content: `You are an expert SEO copywriter. You will be given HTML content representing a section of a blog post. Your goal is to rewrite and improve it based on the user's instructions while maintaining the core meaning. Return ONLY the improved HTML.${langNote}`
                },
                {
                    role: "user",
                    content: `Keyword: ${keyword || 'None'}
Instructions: ${instructions || 'Rewrite this section for better clarity and engagement'}

Current Content (HTML):
${content}`
                }
            ]
        })
    )

    return response.choices[0]?.message?.content || ''
}
