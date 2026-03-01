import { NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { FAST_MODEL } from "@/lib/ai/anthropic"
import { createClient } from "@/lib/supabase-server"
import { optimizeSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"

export const maxDuration = 60

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || "",
})

export async function POST(req: Request) {
    try {
        // H-2: Validate input
        const parsed = optimizeSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { content, keyword, instructions } = parsed.data

        // Add missing auth check
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // M-1: Rate limit
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // L-7: Use FAST_MODEL constant instead of hardcoded string
        const msg = await anthropic.messages.create({
            model: FAST_MODEL,
            max_tokens: 4096,
            system: "You are an expert SEO copywriter. You will be given HTML content. Your goal is to improve it based on the user's instructions (e.g., increase keyword density, improve readability) WITHOUT changing the core meaning or structure too drastically. Return ONLY the improved HTML.",
            messages: [
                {
                    role: "user",
                    content: `
                    Keyword: ${keyword || 'None'}
                    Instructions: ${instructions || 'Improve SEO and readability'}

                    Current Content (HTML):
                    ${content}
                    `
                }
            ],
        })

        const responseText = msg.content[0].type === 'text' ? msg.content[0].text : ""

        return NextResponse.json({ improvedContent: responseText })
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Failed to optimize content"
        console.error("Optimization Error:", msg)
        return NextResponse.json({ error: msg }, { status: 500 })
    }
}
