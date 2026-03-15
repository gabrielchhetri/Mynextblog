import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"
import { GoogleGenAI } from "@google/genai"
import { checkRateLimit } from "@/lib/rate-limit"

export const maxDuration = 60

const GEMINI_IMAGE_MODEL = "gemini-2.0-flash-preview-image-generation"

export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { prompt, aspect_ratio, resolution } = body

        if (!prompt || typeof prompt !== "string" || prompt.length < 5) {
            return NextResponse.json(
                { error: "A detailed prompt is required (min 5 chars)" },
                { status: 400 }
            )
        }

        // Auth check — only logged-in users can generate
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        const apiKey = process.env.GEMINI_API_KEY
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not set")
        }

        const client = new GoogleGenAI({ apiKey })

        const response = await client.models.generateContent({
            model: GEMINI_IMAGE_MODEL,
            contents: prompt,
            config: {
                responseModalities: ["IMAGE"],
                imageConfig: {
                    aspectRatio: aspect_ratio || "1:1",
                    imageSize: resolution || "2K",
                },
            },
        })

        // Extract base64 image from response parts
        const parts = response.candidates?.[0]?.content?.parts
        if (!parts) {
            return NextResponse.json(
                { error: "No image generated — the prompt may have been blocked by safety filters." },
                { status: 500 }
            )
        }

        for (const part of parts) {
            if (part.inlineData) {
                const base64 = part.inlineData.data
                const mimeType = part.inlineData.mimeType || "image/png"
                return NextResponse.json({
                    base64,
                    mimeType,
                    model: GEMINI_IMAGE_MODEL,
                })
            }
        }

        return NextResponse.json(
            { error: "Model returned no image data" },
            { status: 500 }
        )
    } catch (error: unknown) {
        console.error("[generate-asset] Error:", error)
        return NextResponse.json({ error: "Asset generation failed. Please try again." }, { status: 500 })
    }
}
