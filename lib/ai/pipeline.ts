import { researchTopic, generateDraft, generateSEO } from "./anthropic"
import { researchTopicFallback, generateDraftFallback, generateSEOFallback } from "./gemini"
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
 * 1. Research   — Claude Haiku 4.5 (primary) → Gemini 2.5 Flash (fallback)
 * 2. Drafting   — Claude Sonnet 4.6 (primary) → Gemini 2.5 Flash (fallback)
 * 3. Image      — FLUX via Replicate
 * 4. SEO        — Claude Haiku 4.5 (primary) → Gemini 2.5 Flash (fallback)
 */
export async function runContentPipeline(config: PipelineConfig): Promise<PipelineResult> {
    console.log(`[Pipeline] Starting for topic: ${config.topic} (Depth: ${config.researchDepth})`)

    let fallbackUsed = false

    // ── Stage 1: Research — Claude Haiku 4.5, fallback to Gemini ──────────────
    let researchData
    try {
        researchData = await researchTopic(
            config.topic,
            { length: config.researchDepth },
            config.language
        )
        console.log("[Pipeline] Research completed (Claude Haiku)")
    } catch (err) {
        console.warn("[Pipeline] Claude research failed, falling back to Gemini:", err)
        fallbackUsed = true
        researchData = await researchTopicFallback(
            config.topic,
            { length: config.researchDepth },
            config.language
        )
        console.log("[Pipeline] Research completed (Gemini fallback)")
    }

    // ── Stage 2: Drafting — Claude Sonnet 4.6, fallback to Gemini ─────────────
    let draftContent: string
    try {
        draftContent = await generateDraft(researchData, "", config.language)
        console.log("[Pipeline] Draft completed (Claude Sonnet)")
    } catch (err) {
        console.warn("[Pipeline] Claude draft failed, falling back to Gemini:", err)
        fallbackUsed = true
        draftContent = await generateDraftFallback(researchData, "", config.language)
        console.log("[Pipeline] Draft completed (Gemini fallback)")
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

    // ── Stage 4: SEO Optimization — Claude Haiku 4.5, fallback to Gemini ──────
    let seoData: { metaTitle: string; metaDescription: string; slug: string; tags: string[] }
    try {
        seoData = await generateSEO(
            researchData.title || config.topic,
            draftContent,
            config.language
        )
        console.log("[Pipeline] SEO completed (Claude Haiku)")
    } catch (err) {
        console.warn("[Pipeline] Claude SEO failed, falling back to Gemini:", err)
        fallbackUsed = true
        seoData = await generateSEOFallback(
            researchData.title || config.topic,
            draftContent,
            config.language
        )
        console.log("[Pipeline] SEO completed (Gemini fallback)")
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
