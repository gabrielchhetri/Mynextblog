// lib/ai/config.ts

export const AI_MODELS = {
    // Content Generation Models
    content: {
        research: {
            provider: "anthropic",
            model: "claude-haiku-4-5-20251001",
            maxTokens: 3000,
            temperature: 0.7,
            cost: { input: 1, output: 5 }, // per MTok
        },
        generation: {
            provider: "anthropic",
            model: "claude-sonnet-4-6",
            maxTokens: 4096,
            temperature: 0.7,
            cost: { input: 3, output: 15 },
        },
        seo: {
            provider: "anthropic",
            model: "claude-haiku-4-5-20251001",
            maxTokens: 500,
            temperature: 0.5,
            cost: { input: 1, output: 5 },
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
                cost: 0.005,
                speed: "3-10s",
                description: "Professional-grade AI images",
            },
            agency: {
                model: "black-forest-labs/flux-pro",
                cost: 0.05,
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

export type UserTier = 'free' | 'starter' | 'pro' | 'agency'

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
// Agency Plan ($199, 1000 posts) - Updated from $149
export function estimateBlogPostCost(userTier: UserTier, needsText: boolean = false): ContentGenerationCost {
    // Token estimates for typical 1500-word blog post
    const researchTokens = { input: 500, output: 1500 }
    const generationTokens = { input: 1000, output: 2500 }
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
    if (userTier !== 'free') {
        if (needsText) {
            imageGeneration = AI_MODELS.image.special.textInImage.cost
        } else {
            imageGeneration = AI_MODELS.image.tiers[userTier].cost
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
