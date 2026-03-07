/**
 * lib/ai/imagen.ts — Imagen 4 Image Generation (Developer Tool)
 *
 * Uses Google's Imagen 4 model via the @google/genai SDK for generating
 * production assets (hero images, illustrations, backgrounds).
 * This is a developer-only tool — NOT used in the user-facing pipeline.
 *
 * Reuses the GEMINI_API_KEY — the same Google API key works for both
 * Gemini text generation and Imagen image generation.
 */

import { GoogleGenAI, type Modality } from "@google/genai"

// ── Imagen client (lazy-init) ───────────────────────────────────────────────
let _client: GoogleGenAI | null = null

function getImagenClient(): GoogleGenAI {
    if (!_client) {
        const apiKey = process.env.GEMINI_API_KEY
        if (!apiKey) throw new Error("GEMINI_API_KEY is not set — Imagen 4 unavailable.")
        _client = new GoogleGenAI({ apiKey })
    }
    return _client
}

// ── Model IDs ───────────────────────────────────────────────────────────────
const IMAGEN_MODELS = {
    standard: "imagen-4.0-generate-001",
    fast: "imagen-4.0-fast-generate-001",
} as const

// ── Types ───────────────────────────────────────────────────────────────────
export interface ImagenParams {
    prompt: string
    aspectRatio?: "1:1" | "16:9" | "9:16" | "4:3" | "3:4"
    numberOfImages?: number
    negativePrompt?: string
    model?: "standard" | "fast"
}

export interface ImagenResult {
    images: Array<{
        base64: string
        mimeType: string
    }>
}

// ── Generate Image ──────────────────────────────────────────────────────────
export async function generateImagenImage(params: ImagenParams): Promise<ImagenResult> {
    const {
        prompt,
        aspectRatio = "16:9",
        numberOfImages = 1,
        negativePrompt,
        model = "standard",
    } = params

    const client = getImagenClient()
    const modelId = IMAGEN_MODELS[model]

    const response = await client.models.generateImages({
        model: modelId,
        prompt,
        config: {
            numberOfImages,
            aspectRatio,
            ...(negativePrompt ? { negativePrompt } : {}),
        },
    })

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error("Imagen 4 returned no images. The prompt may have been blocked by safety filters.")
    }

    const images = response.generatedImages.map((img) => ({
        base64: img.image?.imageBytes ?? "",
        mimeType: img.image?.mimeType ?? "image/png",
    }))

    return { images }
}
