import { researchTopic, generateDraft, generateSEO } from "./anthropic"
import { researchTopicGemini, generateSEOGemini, generateDraftFallback } from "./gemini"
import { generateDraftGPT } from "./openai"
import { generateImage } from "./replicate"

export type ResearchDepth = "quick" | "standard" | "deep"

export interface PipelineConfig {
    topic: string
    researchDepth: ResearchDepth
    includeImages: boolean
    language: string
}

export interface PipelineResult {
    content: string
    title: string
    metaDescription: string
    slug: string
    tags: string[]
    researchSummary: string
    imageUrl?: string
    fallbackUsed: boolean
}

/**
 * MyNextBlog Multi-Model Pipeline
 * 1. Research   — Gemini 3.1 Flash (primary) → Claude Haiku (fallback)
 * 2. Drafting   — Claude Sonnet 4.6 (primary) → GPT-5.4 (fallback) → Gemini 3.1 Flash (backup)
 * 3. Image      — FLUX via Replicate
 * 4. SEO        — Gemini 3.1 Flash (primary) → Claude Haiku (fallback)
 */
export async function runContentPipeline(config: PipelineConfig): Promise<PipelineResult> {
    console.log(`[Pipeline] Starting for topic: ${config.topic} (Depth: ${config.researchDepth})`)

    let fallbackUsed = false

    // ── Stage 1: Research — Gemini 3.1 Flash, fallback to Claude Haiku ───────
    let researchData
    try {
        researchData = await researchTopicGemini(
            config.topic,
            { length: config.researchDepth },
            config.language
        )
        console.log("[Pipeline] Research completed (Gemini 3.1 Flash)")
    } catch (err) {
        console.warn("[Pipeline] Gemini research failed, falling back to Claude Haiku:", err)
        fallbackUsed = true
        researchData = await researchTopic(
            config.topic,
            { length: config.researchDepth },
            config.language
        )
        console.log("[Pipeline] Research completed (Claude Haiku fallback)")
    }

    // ── Stage 2: Drafting — Sonnet 4.6 → GPT-5.4 → Gemini 3.1 Flash ────────
    let draftContent: string
    try {
        draftContent = await generateDraft(researchData, "", config.language)
        console.log("[Pipeline] Draft completed (Claude Sonnet)")
    } catch (err) {
        console.warn("[Pipeline] Claude Sonnet draft failed, falling back to GPT-5.4:", err)
        fallbackUsed = true
        try {
            draftContent = await generateDraftGPT(researchData, "", config.language)
            console.log("[Pipeline] Draft completed (GPT-5.4 fallback)")
        } catch (gptErr) {
            console.warn("[Pipeline] GPT-5.4 draft failed, falling back to Gemini 3.1:", gptErr)
            draftContent = await generateDraftFallback(researchData, "", config.language)
            console.log("[Pipeline] Draft completed (Gemini 3.1 backup)")
        }
    }

    // ── Stage 3: Image Generation — FLUX via Replicate ────────────────────────
    let imageUrl: string | undefined = undefined
    if (config.includeImages) {
        try {
            console.log("[Pipeline] Generating image via Replicate")
            const languageMap: Record<string, string> = {
                'en': 'English', 'es': 'Spanish', 'fr': 'French',
                'de': 'German', 'pt-br': 'Portuguese (Brazil)', 'hi': 'Hindi'
            }
            const targetLanguage = languageMap[config.language] || 'English'
            imageUrl = await generateImage(
                `Professional blog header image for: ${config.topic}. ${targetLanguage} context. Modern, clean, 16:9 aspect ratio.`
            )
            console.log("[Pipeline] Image generated successfully")
        } catch (err) {
            console.error("[Pipeline] Image generation failed:", err)
            // Non-blocking — continue without image
        }
    }

    // ── Stage 4: SEO — Gemini 3.1 Flash, fallback to Claude Haiku ────────────
    let seoData: { metaTitle: string; metaDescription: string; slug: string; tags: string[] }
    try {
        seoData = await generateSEOGemini(
            researchData.title || config.topic,
            draftContent,
            config.language
        )
        console.log("[Pipeline] SEO completed (Gemini 3.1 Flash)")
    } catch (err) {
        console.warn("[Pipeline] Gemini SEO failed, falling back to Claude Haiku:", err)
        fallbackUsed = true
        seoData = await generateSEO(
            researchData.title || config.topic,
            draftContent,
            config.language
        )
        console.log("[Pipeline] SEO completed (Claude Haiku fallback)")
    }

    return {
        content: draftContent,
        title: researchData.title || config.topic,
        metaDescription: seoData.metaDescription,
        slug: seoData.slug,
        tags: seoData.tags,
        researchSummary: researchData.summary,
        imageUrl,
        fallbackUsed,
    }
}
