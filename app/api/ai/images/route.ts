import { NextRequest, NextResponse } from "next/server"
import { replicate } from "@/lib/ai/replicate"

export async function POST(req: NextRequest) {
    try {
        const { prompt } = await req.json()

        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
        }

        // Using Flux Schnell for fast, high-quality generation
        const output = await replicate.run(
            "black-forest-labs/flux-schnell",
            {
                input: {
                    prompt: prompt,
                    num_outputs: 1,
                    aspect_ratio: "16:9",
                    output_format: "webp",
                    output_quality: 80
                }
            }
        )

        // Replicate returns an array of output URLs (or streams)
        // Flux Schnell usually returns an array of strings (URLs)
        const imageUrl = Array.isArray(output) ? output[0] : output

        return NextResponse.json({ imageUrl })
    } catch (error) {
        console.error("Image Generation API Error:", error)
        return NextResponse.json(
            { error: "Failed to generate image", details: error instanceof Error ? error.message : "Unknown error" },
            { status: 500 }
        )
    }
}
