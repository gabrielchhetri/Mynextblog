import { NextResponse } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { FAST_MODEL } from "@/lib/ai/anthropic"
import { createClient } from "@/lib/supabase-server"
import { optimizeSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"

export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // Validate input
        const parsed = optimizeSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { content, keyword, instructions, language } = parsed.data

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

        // Pre-check credits
        const creditCost = CREDIT_COSTS.optimize
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining')
            .eq('id', user.id)
            .single()

        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json(
                { error: `Insufficient credits. Optimization requires ${creditCost} credit.` },
                { status: 402 }
            )
        }

        // Lazy-init Anthropic client (env vars checked at request time, not import time)
        const aiKey = process.env.ANTHROPIC_API_KEY
        if (!aiKey) throw new Error("ANTHROPIC_API_KEY is not set")
        const anthropic = new Anthropic({ apiKey: aiKey })

        const langNote = language && language !== 'en'
            ? ` Produce the optimized content in ${language.toUpperCase()} (native quality, not translated).`
            : ''

        const msg = await anthropic.messages.create({
            model: FAST_MODEL,
            max_tokens: 4096,
            system: `You are an expert SEO copywriter. You will be given HTML content. Your goal is to improve it based on the user's instructions (e.g., increase keyword density, improve readability) WITHOUT changing the core meaning or structure too drastically. Return ONLY the improved HTML.${langNote}`,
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

        // Deduct credits ONLY after successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Optimize API] Credit deduction error (content already delivered):", creditError)
        } else if (!success) {
            console.warn("[Optimize API] Credit deduction returned false (race condition) for user:", user.id)
        }

        return NextResponse.json({ improvedContent: responseText })
    } catch (error: unknown) {
        console.error("Optimization Error:", error)
        return NextResponse.json({ error: "Failed to optimize content. Please try again." }, { status: 500 })
    }
}
