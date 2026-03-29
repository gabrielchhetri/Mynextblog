// lib/ai/image-generator.ts

import { AI_MODELS, UserTier, ImageGenerationRequest, getImageTier } from './config'
import { analyzeImageRequirements } from './image-analyzer'
import { generateImagePrompt } from './image-prompt-generator'
import { getReplicateClient } from './replicate'

interface GenerationResult {
    imageUrl: string
    modelUsed: string
    cost: number
    processingTime: number
    needsText: boolean
}

export async function generateBlogImage(
    request: ImageGenerationRequest
): Promise<GenerationResult> {

    const startTime = Date.now()

    try {
        // Step 1: Analyze if text is needed
        console.log('🔍 Analyzing image requirements...')
        const requirements = await analyzeImageRequirements(request)

        console.log(`📝 Needs text: ${requirements.needsText}`)
        if (requirements.needsText) {
            console.log(`✍️ Text content: "${requirements.textContent}"`)
        }

        // Step 2: Determine which model to use
        const modelConfig = selectModel(request.userTier, requirements.needsText)
        console.log(`🎨 Selected model: ${modelConfig.model}`)

        // Step 3: Generate detailed prompt
        console.log('✍️ Generating image prompt...')
        const imagePrompt = await generateImagePrompt(requirements, request.blogTitle)
        console.log(`📋 Prompt: ${imagePrompt.substring(0, 100)}...`)

        // Step 4: Generate image with selected model
        console.log('🖼️ Generating image...')
        const imageUrl = await generateWithModel(
            modelConfig.model,
            imagePrompt,
            requirements
        )

        const processingTime = Date.now() - startTime

        console.log(`✅ Image generated in ${processingTime}ms`)

        return {
            imageUrl,
            modelUsed: modelConfig.model,
            cost: modelConfig.cost,
            processingTime,
            needsText: requirements.needsText,
        }

    } catch (error) {
        console.error('❌ Primary generation failed:', error)
        console.log('🔄 Trying fallback model...')
        return await generateWithFallback(request, startTime)
    }
}

function selectModel(userTier: UserTier, needsText: boolean) {
    if (needsText) {
        // Pro and Agency tiers get Recraft v3 (best-in-class text rendering)
        // Starter/Trial tiers get Ideogram v3 Turbo (fast, good text, cheaper)
        const imageTier = getImageTier(userTier)
        if (imageTier === 'pro' || imageTier === 'agency') {
            console.log(`📝 Text required (${imageTier}) - using Recraft v3`)
            return AI_MODELS.image.textInImage.premium
        }
        console.log('📝 Text required - using Ideogram v3 Turbo')
        return AI_MODELS.image.textInImage.standard
    }

    // No text needed — use tier-appropriate FLUX model
    const imageTier = getImageTier(userTier)
    const tierModel = AI_MODELS.image.tiers[imageTier]
    console.log(`⭐ ${userTier} tier - using ${tierModel.model}`)
    return tierModel
}

async function generateWithModel(
    model: string,
    prompt: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    requirements: any
): Promise<string> {

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let output: any

    // FLUX Schnell
    if (model.includes('flux-schnell')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-schnell" as any,
            {
                input: {
                    prompt,
                    num_outputs: 1,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                    output_quality: 90,
                    disable_safety_checker: false,
                }
            }
        )
    }

    // FLUX Dev
    else if (model.includes('flux-dev')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-dev" as any,
            {
                input: {
                    prompt,
                    num_outputs: 1,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                    output_quality: 95,
                    disable_safety_checker: false,
                }
            }
        )
    }

    // FLUX Pro
    else if (model.includes('flux-pro')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-pro" as any,
            {
                input: {
                    prompt,
                    aspect_ratio: "16:9",
                    safety_tolerance: 2,
                    output_format: "webp",
                }
            }
        )
    }

    // Ideogram v3 Turbo (for text in images — standard tier)
    else if (model.includes('ideogram')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "ideogram-ai/ideogram-v3-turbo" as any,
            {
                input: {
                    prompt,
                    aspect_ratio: "16:9",
                    magic_prompt_option: "Auto",
                    output_format: "webp",
                }
            }
        )
    }

    // Recraft v3 (for text in images — agency/premium tier)
    else if (model.includes('recraft')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "recraft-ai/recraft-v3" as any,
            {
                input: {
                    prompt,
                    size: "1365x1024", // ~16:9
                    output_format: "webp",
                }
            }
        )
    }

    // SDXL fallback
    else if (model.includes('sdxl')) {
        output = await getReplicateClient().run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "stability-ai/sdxl" as any,
            {
                input: {
                    prompt,
                    width: 1024,
                    height: 576, // 16:9 ratio
                    num_outputs: 1,
                    output_format: "webp",
                    output_quality: 90,
                }
            }
        )
    }

    // Extract URL from output — handle Replicate SDK v1+ FileOutput objects
    if (!output) throw new Error('No image output from model')

    const first = Array.isArray(output) ? output[0] : output
    if (!first) throw new Error('Empty image output from model')

    // Plain string URL
    if (typeof first === 'string') return first

    // FileOutput object — extract URL via multiple methods
    if (typeof first === 'object' && first !== null) {
        if (typeof (first as Record<string, unknown>).url === 'function') {
            return String((first as { url: () => string }).url())
        }
        if (typeof (first as Record<string, unknown>).url === 'string') {
            return (first as { url: string }).url
        }
        const str = String(first)
        if (str.startsWith('http')) return str
    }

    throw new Error('Unexpected image output format')
}

async function generateWithFallback(
    request: ImageGenerationRequest,
    startTime: number
): Promise<GenerationResult> {

    try {
        const fallbackModel = AI_MODELS.image.fallback

        // Generate simpler prompt for fallback
        const simplePrompt = `A professional, clean, modern illustration for a blog post titled: "${request.blogTitle}". Minimalist style, clean composition, professional colors, 16:9 aspect ratio, no text or typography.`

        const imageUrl = await generateWithModel(
            fallbackModel.model,
            simplePrompt,
            { needsText: false, imageType: 'illustration', style: 'minimalist' }
        )

        const processingTime = Date.now() - startTime

        console.log(`✅ Fallback image generated in ${processingTime}ms`)

        return {
            imageUrl,
            modelUsed: fallbackModel.model + ' (fallback)',
            cost: fallbackModel.cost,
            processingTime,
            needsText: false,
        }

    } catch (fallbackError) {
        console.error('❌ Fallback also failed:', fallbackError)
        throw new Error('Image generation failed completely')
    }
}

// Export for use in other modules
export { analyzeImageRequirements, generateImagePrompt }
