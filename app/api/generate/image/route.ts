import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import Replicate from 'replicate'
import { analyzeImageRequirements } from '@/lib/ai/image-analyzer'
import { generateImagePrompt } from '@/lib/ai/image-prompt-generator'
import { checkRateLimit } from '@/lib/rate-limit'

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN!,
})

export const runtime = 'nodejs'
export const maxDuration = 60

// Tier-based model configuration
const IMAGE_MODELS = {
    starter: 'black-forest-labs/flux-schnell',
    pro: 'black-forest-labs/flux-dev',
    agency: 'black-forest-labs/flux-pro',
    textInImage: 'ideogram-ai/ideogram-v2',
    fallback: 'stability-ai/sdxl',
}

const MODEL_COSTS = {
    'black-forest-labs/flux-schnell': 0.003,
    'black-forest-labs/flux-dev': 0.005,
    'black-forest-labs/flux-pro': 0.05,
    'ideogram-ai/ideogram-v2': 0.08,
    'stability-ai/sdxl': 0.01,
}

export async function POST(req: NextRequest) {
    const startTime = Date.now()

    try {
        const supabase = await createClient()

        // Verify user
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
        }

        const { blogTitle, blogExcerpt } = await req.json()

        if (!blogTitle || !blogExcerpt) {
            return NextResponse.json(
                { error: 'blogTitle and blogExcerpt are required' },
                { status: 400 }
            )
        }

        // Get user tier
        const { data: profile } = await supabase
            .from('profiles')
            .select('tier')
            .eq('id', user.id)
            .single()

        const userTier = profile?.tier || 'starter'

        // Step 1: Analyze image requirements (direct function call instead of HTTP)
        console.log('🔍 Step 1: Analyzing image requirements')
        const analysis = await analyzeImageRequirements({
            blogTitle,
            blogExcerpt,
            userTier,
        })
        console.log(`📝 Needs text: ${analysis.needsText}`)

        // Step 2: Select model
        let selectedModel: string
        if (analysis.needsText) {
            selectedModel = IMAGE_MODELS.textInImage
            console.log('📝 Using Ideogram v2 for text in image')
        } else {
            selectedModel = IMAGE_MODELS[userTier as keyof typeof IMAGE_MODELS] || IMAGE_MODELS.starter
            console.log(`🎨 Using ${selectedModel} for ${userTier} tier`)
        }

        // Step 3: Generate prompt (direct function call instead of HTTP)
        console.log('✍️ Step 2: Generating image prompt')
        const prompt = await generateImagePrompt(analysis, blogTitle)
        console.log(`📋 Prompt: ${prompt.substring(0, 100)}...`)

        // Step 4: Generate image with Replicate
        console.log('🖼️ Step 3: Generating image with Replicate')
        const imageUrl = await generateWithModel(selectedModel, prompt)

        const processingTime = Date.now() - startTime
        const cost = MODEL_COSTS[selectedModel as keyof typeof MODEL_COSTS] || 0

        // Log generation
        await supabase.from('image_generation_logs').insert({
            user_id: user.id,
            model_used: selectedModel,
            cost: cost,
            processing_time: processingTime,
            blog_title: blogTitle,
            needs_text: analysis.needsText,
        })

        console.log(`✅ Image generated in ${processingTime}ms`)

        return NextResponse.json({
            success: true,
            imageUrl,
            modelUsed: selectedModel,
            cost,
            processingTime,
            needsText: analysis.needsText,
        })

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error('❌ Image generation error:', error)

        // Try fallback
        try {
            console.log('🔄 Attempting fallback generation...')
            // Fallback does not need req.json since we lost it
            const fallbackUrl = await generateWithModel(IMAGE_MODELS.fallback, "A professional, clean, modern illustration for a blog post. Minimalist style, clean composition, professional colors, 16:9 aspect ratio, no text or typography.")

            return NextResponse.json({
                success: true,
                imageUrl: fallbackUrl,
                modelUsed: IMAGE_MODELS.fallback + ' (fallback)',
                cost: MODEL_COSTS['stability-ai/sdxl'],
                processingTime: Date.now() - startTime,
                needsText: false,
            })
        } catch (fallbackError) {
            console.error('❌ Fallback also failed:', fallbackError)
            return NextResponse.json(
                { error: error.message || 'Image generation failed' },
                { status: 500 }
            )
        }
    }
}

async function generateWithModel(model: string, prompt: string): Promise<string> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let output: any

    // FLUX Schnell
    if (model.includes('flux-schnell')) {
        output = await replicate.run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-schnell" as any,
            {
                input: {
                    prompt,
                    num_outputs: 1,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                    output_quality: 90,
                }
            }
        )
    }

    // FLUX Dev
    else if (model.includes('flux-dev')) {
        output = await replicate.run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-dev" as any,
            {
                input: {
                    prompt,
                    num_outputs: 1,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                    output_quality: 95,
                }
            }
        )
    }

    // FLUX Pro
    else if (model.includes('flux-pro')) {
        output = await replicate.run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "black-forest-labs/flux-pro" as any,
            {
                input: {
                    prompt,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                }
            }
        )
    }

    // Ideogram v2
    else if (model.includes('ideogram')) {
        output = await replicate.run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "ideogram-ai/ideogram-v2" as any,
            {
                input: {
                    prompt,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                }
            }
        )
    }

    // SDXL fallback
    else {
        output = await replicate.run(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            "stability-ai/sdxl" as any,
            {
                input: {
                    prompt,
                    width: 1024,
                    height: 576,
                    num_outputs: 1,
                    output_format: "webp",
                }
            }
        )
    }

    // Extract URL
    if (Array.isArray(output) && output.length > 0) {
        return output[0]
    }

    if (typeof output === 'string') {
        return output
    }

    throw new Error('No image URL in output')
}
