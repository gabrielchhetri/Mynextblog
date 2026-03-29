import { NextResponse } from "next/server"
import { generateDraft } from "@/lib/ai/anthropic"
import { generateDraftFallback } from "@/lib/ai/gemini"
import { createClient } from "@/lib/supabase-server"
import { generateSchema } from "@/lib/validation"
import { checkRateLimit } from "@/lib/rate-limit"
import { CREDIT_COSTS } from "@/lib/pricing"
import { getMaxWordCount } from "@/lib/tier-limits"
import { getTemplateById, getTemplatePrompt } from "@/lib/blog-templates"

// Allow long-running requests (up to 60s on Vercel Pro)
export const maxDuration = 60

export async function POST(req: Request) {
    try {
        // H-2: Validate and sanitise input before touching auth or DB
        const parsed = generateSchema.safeParse(await req.json())
        if (!parsed.success) {
            return NextResponse.json({ error: parsed.error.issues }, { status: 400 })
        }
        const { research: rawResearch, context, language, templateId } = parsed.data

        // Normalize research fields: AI sometimes returns objects instead of strings
        const research = {
            ...rawResearch,
            summary: typeof rawResearch.summary === 'string' ? rawResearch.summary : JSON.stringify(rawResearch.summary),
            outline: typeof rawResearch.outline === 'string' ? rawResearch.outline : rawResearch.outline ? JSON.stringify(rawResearch.outline) : undefined,
        }

        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // M-1: Per-user rate limit (20 req/min)
        const { allowed } = await checkRateLimit(user.id)
        if (!allowed) {
            return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 })
        }

        // H-1: Pre-check credits WITHOUT deducting — deduct only after AI succeeds
        const { data: profile } = await supabase
            .from('profiles')
            .select('credits_remaining, subscription_tier')
            .eq('id', user.id)
            .single()

        // Only charge for writing here — research, image, and SEO are charged by their own routes
        const creditCost = CREDIT_COSTS.writing
        if (!profile || profile.credits_remaining < creditCost) {
            return NextResponse.json({ error: `Insufficient credits (${creditCost} required for content generation)` }, { status: 402 })
        }

        // Determine word limit based on subscription tier
        const maxWords = getMaxWordCount(profile.subscription_tier)
        console.log(`📏 [Generate API] Word limit for tier "${profile.subscription_tier}": ${maxWords} words`)

        // Build template context if a template was selected
        let fullContext = context || ''
        if (templateId) {
            const template = getTemplateById(templateId)
            if (template) {
                const templateInstructions = getTemplatePrompt(template, research.title || '')
                fullContext = fullContext
                    ? `${fullContext}\n\n--- TEMPLATE INSTRUCTIONS ---\n${templateInstructions}`
                    : templateInstructions
                console.log(`📋 [Generate API] Using template: "${template.name}" (${templateId})`)
            }
        }

        // ── Primary: Claude Sonnet 4.6 ────────────────────────────────────────
        let draft: string
        let usedFallback = false

        try {
            console.log(`✍️ [Generate API] Primary — Claude Sonnet — title: "${research.title}"`)
            draft = await generateDraft(research, fullContext, language, maxWords)
            console.log("✅ [Generate API] Claude Sonnet generation succeeded")
        } catch (primaryError: unknown) {
            const primaryMsg = primaryError instanceof Error ? primaryError.message : String(primaryError)
            console.warn(`⚠️ [Generate API] Claude Sonnet failed: ${primaryMsg}. Attempting Gemini fallback...`)

            // ── Fallback: Gemini 2.5 Flash ─────────────────────────────────────
            try {
                draft = await generateDraftFallback(research, fullContext, language, maxWords)
                usedFallback = true
                console.log("✅ [Generate API] Gemini fallback generation succeeded")
            } catch (fallbackError: unknown) {
                const fallbackMsg = fallbackError instanceof Error ? fallbackError.message : String(fallbackError)
                console.error(`❌ [Generate API] Gemini fallback also failed: ${fallbackMsg}`)
                throw new Error(`Both primary (Claude) and fallback (Gemini) failed. Primary: ${primaryMsg}. Fallback: ${fallbackMsg}`)
            }
        }

        // Deduct credits ONLY AFTER successful generation
        const { data: success, error: creditError } = await supabase.rpc('deduct_credits', {
            p_user_id: user.id,
            p_amount: creditCost
        })

        if (creditError) {
            console.error("[Generate API] Credit deduction error (generation already delivered):", creditError)
        } else if (!success) {
            console.warn("[Generate API] Credit deduction returned false (race condition) for user:", user.id)
        }

        // Extract title from research data for the client
        const title = research.title || 'Untitled Post'

        const response = NextResponse.json({ content: draft!, title })
        if (usedFallback) response.headers.set('X-AI-Provider', 'gemini-fallback')
        return response

    } catch (error: unknown) {
        console.error("[Generate API] Unhandled error:", error)
        return NextResponse.json({ error: "Failed to generate content. Please try again." }, { status: 500 })
    }
}
