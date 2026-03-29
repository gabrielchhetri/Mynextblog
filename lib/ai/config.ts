// lib/ai/config.ts

export const AI_MODELS = {
    // Content Generation Models
    content: {
        research: {
            provider: "google",
            model: "gemini-3.1-flash",
            maxTokens: 3000,
            temperature: 0.7,
            cost: { input: 0.15, output: 0.6 }, // per MTok — Gemini 3.1 Flash
            fallback: { provider: "anthropic", model: "claude-haiku-4-5-20251001" },
        },
        generation: {
            provider: "anthropic",
            model: "claude-sonnet-4-6",
            maxTokens: 4096,
            temperature: 0.7,
            cost: { input: 3, output: 15 },
            fallback: { provider: "openai", model: "gpt-5.4" },
            backup: { provider: "google", model: "gemini-3.1-flash" },
        },
        seo: {
            provider: "google",
            model: "gemini-3.1-flash",
            maxTokens: 500,
            temperature: 0.5,
            cost: { input: 0.15, output: 0.6 },
            fallback: { provider: "anthropic", model: "claude-haiku-4-5-20251001" },
        },
        imagePrompt: {
            provider: "anthropic",
            model: "claude-haiku-4-5-20251001",
            maxTokens: 300,
            temperature: 0.8,
            cost: { input: 1, output: 5 },
        },
        imageAnalysis: {
            provider: "anthropic",
            model: "claude-haiku-4-5-20251001",
            maxTokens: 500,
            temperature: 0.3,
            cost: { input: 1, output: 5 },
        },
        // Editor regeneration — dynamic routing by edit scope
        editorRegen: {
            smallEdit: { provider: "google", model: "gemini-3.1-flash" },
            sectionRewrite: { provider: "openai", model: "gpt-5.4" },
            fullRewrite: { provider: "anthropic", model: "claude-sonnet-4-6" },
        },
    },

    // Image Generation Models
    image: {
        tiers: {
            starter: {
                model: "black-forest-labs/flux-schnell",
                cost: 0.003,
                speed: "1-4s",
                description: "Fast, high-quality AI images",
            },
            pro: {
                model: "black-forest-labs/flux-dev",
                cost: 0.025,
                speed: "3-10s",
                description: "Professional-grade AI images",
            },
            agency: {
                model: "black-forest-labs/flux-pro",
                cost: 0.055,
                speed: "10-20s",
                description: "Premium quality AI images",
            },
        },
        special: {
            textInImage: {
                model: "ideogram-ai/ideogram-v2",
                cost: 0.08,
                speed: "5-10s",
                description: "AI images with text/typography",
            },
        },
        fallback: {
            model: "stability-ai/sdxl",
            cost: 0.01,
            speed: "5-15s",
            description: "Stable Diffusion XL fallback",
        },
    },

    // Nano Banana 2 — Google Gemini 3.1 Flash Image (via Gemini API)
    nanoBanana: {
        standard: {
            model: "gemini-3.1-flash-image-preview",
            cost: 0.067,
            speed: "10-25s",
            description: "Nano Banana 2 — high-fidelity 3D renders, character consistency",
        },
        highRes: {
            model: "gemini-3.1-flash-image-preview",
            resolution: "2K",
            cost: 0.101,
            speed: "15-30s",
            description: "Nano Banana 2 at 2K resolution",
        },
    },

    // Imagen 4 — Developer tool for generating production assets
    imagen: {
        standard: {
            model: "imagen-4.0-generate-001",
            cost: 0.04,
            speed: "5-15s",
            description: "Imagen 4 standard quality",
        },
        fast: {
            model: "imagen-4.0-fast-generate-001",
            cost: 0.02,
            speed: "2-5s",
            description: "Imagen 4 fast generation",
        },
    },
}

export type UserTier = 'trial' | 'starter' | 'starter_ltd' | 'pro' | 'pro_ltd' | 'agency' | 'agency_ltd'

// Map subscription tier to image model tier
// Trial and LTD variants map to their base tier's FLUX model
export function getImageTier(userTier: UserTier): 'starter' | 'pro' | 'agency' {
    if (userTier === 'trial' || userTier === 'starter_ltd') return 'starter'
    if (userTier === 'pro_ltd') return 'pro'
    if (userTier === 'agency_ltd') return 'agency'
    return userTier
}

export interface ImageGenerationRequest {
    blogTitle: string
    blogExcerpt: string
    blogContent?: string
    userTier: UserTier
    preferredStyle?: string
}

export interface ImageRequirements {
    needsText: boolean
    textContent?: string
    imageType: 'illustration' | 'photo' | 'infographic' | 'quote' | 'statistic'
    style: string
}

export interface ContentGenerationCost {
    research: number
    generation: number
    seo: number
    imagePrompt: number
    imageAnalysis: number
    imageGeneration: number
    total: number
}

// Calculate estimated cost per blog post
// Agency Plan ($149, 1500 credits)
export function estimateBlogPostCost(userTier: UserTier, needsText: boolean = false): ContentGenerationCost {
    // Token estimates for typical 1500-word blog post
    // Research input: system prompt (~150) + user prompt (~350)
    // Research output: JSON with title, summary, outline, keyPoints, keywords, sources (~800-2000)
    // Generation input: system prompt (~100) + full research data (~900-1500)
    // Generation output: 1200-1800 words (~1600-3000 tokens)
    const researchTokens = { input: 500, output: 1500 }
    const generationTokens = { input: 1500, output: 3000 }
    const seoTokens = { input: 300, output: 200 }
    const imagePromptTokens = { input: 300, output: 150 }
    const imageAnalysisTokens = { input: 400, output: 200 }

    const research = (
        (researchTokens.input * AI_MODELS.content.research.cost.input / 1_000_000) +
        (researchTokens.output * AI_MODELS.content.research.cost.output / 1_000_000)
    )

    const generation = (
        (generationTokens.input * AI_MODELS.content.generation.cost.input / 1_000_000) +
        (generationTokens.output * AI_MODELS.content.generation.cost.output / 1_000_000)
    )

    const seo = (
        (seoTokens.input * AI_MODELS.content.seo.cost.input / 1_000_000) +
        (seoTokens.output * AI_MODELS.content.seo.cost.output / 1_000_000)
    )

    const imagePrompt = (
        (imagePromptTokens.input * AI_MODELS.content.imagePrompt.cost.input / 1_000_000) +
        (imagePromptTokens.output * AI_MODELS.content.imagePrompt.cost.output / 1_000_000)
    )

    const imageAnalysis = (
        (imageAnalysisTokens.input * AI_MODELS.content.imageAnalysis.cost.input / 1_000_000) +
        (imageAnalysisTokens.output * AI_MODELS.content.imageAnalysis.cost.output / 1_000_000)
    )

    let imageGeneration = 0
    if (userTier) {
        if (needsText) {
            imageGeneration = AI_MODELS.image.special.textInImage.cost
        } else {
            imageGeneration = AI_MODELS.image.tiers[getImageTier(userTier)].cost
        }
    }

    const total = research + generation + seo + imagePrompt + imageAnalysis + imageGeneration

    return {
        research,
        generation,
        seo,
        imagePrompt,
        imageAnalysis,
        imageGeneration,
        total,
    }
}
