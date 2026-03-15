import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createHmac, timingSafeEqual } from 'crypto'
import { DODO_PAYMENTS_CONFIG } from '@/lib/dodo-payments'
import { sendCreditPurchaseEmail } from '@/lib/emails/credit-purchase-confirmation'

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const maxDuration = 60

export async function POST(request: NextRequest) {
    // C-1: Read raw body FIRST (before .json()) so HMAC digest is over the exact bytes sent
    const rawBody = await request.text()

    // C-1: Verify HMAC signature BEFORE any DB operations (C-2)
    const signature = request.headers.get('webhook-signature') // adjust header name per Dodo docs
    const webhookSecret = process.env.DODO_WEBHOOK_SECRET

    if (!webhookSecret) {
        console.error('[Dodo Webhook] DODO_WEBHOOK_SECRET not configured')
        return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 })
    }

    if (!signature) {
        return NextResponse.json({ error: 'Missing signature' }, { status: 401 })
    }

    const expectedSig = createHmac('sha256', webhookSecret).update(rawBody).digest('hex')
    const sigBuf = Buffer.from(signature)
    const expectedBuf = Buffer.from(expectedSig)

    if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    // C-2: Initialize Supabase AFTER signature check — never touch DB on unverified requests
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!,
        { auth: { autoRefreshToken: false, persistSession: false } }
    )

    try {
        const payload = JSON.parse(rawBody) as {
            type: string
            data: { client_reference_id: string; product_id: string; metadata?: Record<string, unknown> }
        }

        console.log('[Dodo Webhook] Received:', payload.type)

        if (payload.type === 'payment.success') {
            const userId: string = payload.data?.client_reference_id
            const productId: string = payload.data?.product_id
            const metadata: Record<string, unknown> = payload.data?.metadata || {}

            // C-1: Validate userId is a valid UUID (prevents injection / invalid lookups)
            if (!userId || !UUID_REGEX.test(userId)) {
                console.error('[Dodo Webhook] Invalid client_reference_id:', userId)
                return NextResponse.json({ error: 'Invalid user reference' }, { status: 400 })
            }

            const productKey = Object.keys(DODO_PAYMENTS_CONFIG.products).find(
                key => DODO_PAYMENTS_CONFIG.products[key as keyof typeof DODO_PAYMENTS_CONFIG.products].id === productId
            )

            if (!productKey) {
                console.error('[Dodo Webhook] Unknown product:', productId)
                return NextResponse.json({ error: 'Unknown product' }, { status: 400 })
            }

            const product = DODO_PAYMENTS_CONFIG.products[productKey as keyof typeof DODO_PAYMENTS_CONFIG.products] as Record<string, unknown>

            // Handle $1 Trial — SET credits (not add) since it's a fresh start
            if (productKey === 'trial') {
                const trialCredits = product.credits as number
                const trialEnd = new Date()
                trialEnd.setDate(trialEnd.getDate() + 7)

                const { error: trialError } = await supabase
                    .from('profiles')
                    .update({
                        subscription_tier: 'trial',
                        credits_remaining: trialCredits,
                        credits_monthly_limit: trialCredits,
                        subscription_status: 'active',
                        subscription_start: new Date().toISOString(),
                        subscription_end: trialEnd.toISOString(),
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', userId)

                if (trialError) {
                    console.error('[Dodo Webhook] Failed to activate trial:', trialError)
                    return NextResponse.json({ error: 'Failed to activate trial' }, { status: 500 })
                }

                console.log(`[Dodo Webhook] ✅ Activated $1 trial for user ${userId} (${trialCredits} credits, 7 days)`)

                await supabase.from('purchases').insert({
                    user_id: userId,
                    product_id: productId,
                    product_name: product.name as string,
                    amount: product.price as number,
                    credits_added: trialCredits,
                    payment_status: 'completed',
                    created_at: new Date().toISOString()
                }).then(({ error }) => {
                    if (error) console.error('[Dodo Webhook] Purchase log failed:', error)
                })

                return NextResponse.json({ success: true, tier: 'trial', credits: trialCredits })
            }

            // Handle credit top-ups — gate on product.type only (not client metadata)
            if (product.type === 'topup') {
                const creditsToAdd = product.credits as number

                // C-3: Atomic credit addition via RPC — eliminates read-modify-write race condition
                const { error: rpcError } = await supabase.rpc('add_credits', {
                    p_user_id: userId,
                    p_amount: creditsToAdd
                })

                if (rpcError) {
                    console.error('[Dodo Webhook] Failed to add credits:', rpcError)
                    return NextResponse.json({ error: 'Failed to add credits' }, { status: 500 })
                }

                console.log(`[Dodo Webhook] ✅ Added ${creditsToAdd} credits to user ${userId}`)

                // Best-effort: send email + log purchase (don't fail the webhook on these)
                const { data: userProfile } = await supabase
                    .from('profiles')
                    .select('email, full_name, credits_remaining')
                    .eq('id', userId)
                    .single()

                if (userProfile) {
                    await sendCreditPurchaseEmail({
                        userEmail: userProfile.email as string,
                        userName: (userProfile.full_name as string | null) || 'there',
                        creditsAdded: creditsToAdd,
                        amount: product.price as number,
                        newTotal: userProfile.credits_remaining as number,
                        productName: product.name as string
                    }).catch(err => console.error('[Dodo Webhook] Email send failed:', err))
                }

                await supabase.from('purchases').insert({
                    user_id: userId,
                    product_id: productId,
                    product_name: product.name as string,
                    amount: product.price as number,
                    credits_added: creditsToAdd,
                    payment_status: 'completed',
                    created_at: new Date().toISOString()
                }).then(({ error }) => {
                    if (error) console.error('[Dodo Webhook] Purchase log failed:', error)
                })

                return NextResponse.json({ success: true, credits_added: creditsToAdd })
            }

            // Handle LTD subscription plans
            if (product.type === 'ltd') {
                const newCredits = product.credits as number
                const newTier = productKey // Store exact tier key (e.g. 'starter_ltd', 'pro_ltd')

                // Step 1: Look up the user's current tier to decide credit strategy
                const { data: currentProfile } = await supabase
                    .from('profiles')
                    .select('subscription_tier')
                    .eq('id', userId)
                    .single()

                const previousTier = currentProfile?.subscription_tier ?? null
                // Only stack credits when upgrading between paid LTD tiers
                // Trial and no-plan users get a clean start (their credits don't carry over)
                const PAID_TIERS = ['starter', 'starter_ltd', 'pro', 'pro_ltd', 'agency', 'agency_ltd']
                const isUpgradeFromPaidTier = previousTier !== null && PAID_TIERS.includes(previousTier)

                if (isUpgradeFromPaidTier) {
                    // Upgrading between paid LTD tiers (e.g. Starter → Pro): stack credits
                    const { error: tierError } = await supabase
                        .from('profiles')
                        .update({
                            subscription_tier: newTier,
                            credits_monthly_limit: newCredits,
                            subscription_status: 'active',
                            updated_at: new Date().toISOString()
                        })
                        .eq('id', userId)

                    if (tierError) {
                        console.error('[Dodo Webhook] Failed to set LTD tier:', tierError)
                        return NextResponse.json({ error: 'Failed to set tier' }, { status: 500 })
                    }

                    const { error: creditError } = await supabase.rpc('add_credits', {
                        p_user_id: userId,
                        p_amount: newCredits
                    })

                    if (creditError) {
                        console.error('[Dodo Webhook] Failed to add upgrade credits:', creditError)
                        return NextResponse.json({ error: 'Failed to add credits' }, { status: 500 })
                    }

                    console.log(`[Dodo Webhook] ✅ Upgraded ${previousTier} → ${newTier} for user ${userId} (+${newCredits} credits stacked)`)
                } else {
                    // First purchase from free/trial — SET credits (don't carry over trial credits)
                    const { error: tierError } = await supabase
                        .from('profiles')
                        .update({
                            subscription_tier: newTier,
                            credits_remaining: newCredits,
                            credits_monthly_limit: newCredits,
                            subscription_status: 'active',
                            subscription_end: null, // Clear trial expiry
                            updated_at: new Date().toISOString()
                        })
                        .eq('id', userId)

                    if (tierError) {
                        console.error('[Dodo Webhook] Failed to set LTD tier:', tierError)
                        return NextResponse.json({ error: 'Failed to set tier' }, { status: 500 })
                    }

                    console.log(`[Dodo Webhook] ✅ Activated ${newTier} for user ${userId} (${newCredits} credits, from ${previousTier})`)
                }

                // Best-effort: log the purchase
                await supabase.from('purchases').insert({
                    user_id: userId,
                    product_id: productId,
                    product_name: product.name as string,
                    amount: product.price as number,
                    credits_added: newCredits,
                    payment_status: 'completed',
                    created_at: new Date().toISOString()
                }).then(({ error }) => {
                    if (error) console.error('[Dodo Webhook] Purchase log failed:', error)
                })

                return NextResponse.json({ success: true, tier: newTier, credits_added: newCredits })
            }
        }

        return NextResponse.json({ received: true })
    } catch (error: unknown) {
        console.error('[Dodo Webhook] Error:', error)
        return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
    }
}
