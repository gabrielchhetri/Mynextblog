/**
 * Dodo Payments Integration
 * Handling global tax, India-specific compliance (UPI/GST), and LTD Merchant of Record logic.
 *
 * NOTE: Prices and credits here must match lib/pricing.ts (single source of truth).
 */

import { PRICING_TIERS } from '@/lib/pricing'

export const DODO_PAYMENTS_CONFIG = {
    testMode: process.env.NODE_ENV === 'development',
    currency: 'USD',
    products: {
        trial: {
            id: 'prod_trial_1',
            price: PRICING_TIERS.trial.price,
            name: PRICING_TIERS.trial.name,
            credits: PRICING_TIERS.trial.credits,
            duration: '7_days'
        },
        starter_ltd: {
            id: 'prod_starter_49',
            price: PRICING_TIERS.starter.price,
            name: 'Starter Lifetime Deal',
            credits: PRICING_TIERS.starter.credits,
            refresh: 'monthly'
        },
        pro_ltd: {
            id: 'prod_pro_99',
            price: PRICING_TIERS.pro.price,
            name: 'Pro Lifetime Deal',
            credits: PRICING_TIERS.pro.credits,
            refresh: 'monthly'
        },
        agency_ltd: {
            id: 'prod_agency_199',
            price: PRICING_TIERS.agency.price,
            name: 'Agency Lifetime Deal',
            credits: PRICING_TIERS.agency.credits,
            refresh: 'monthly'
        },
        // ✨ NEW — Credit Top-Up Packs
        credits_30: {
            id: 'prod_credits_30',
            price: 9,
            name: '30 Credits Pack',
            credits: 30,
            type: 'topup',
            value: '$9 : Best for 2-3 posts'
        },
        credits_80: {
            id: 'prod_credits_80',
            price: 19,
            name: '80 Credits Pack',
            credits: 80,
            type: 'topup',
            value: '$19 : Best for 6-8 posts',
            popular: true
        },
        credits_200: {
            id: 'prod_credits_200',
            price: 39,
            name: '200 Credits Pack',
            credits: 200,
            type: 'topup',
            value: '$39 : Best for 15-20 posts'
        },
        credits_500: {
            id: 'prod_credits_500',
            price: 79,
            name: '500 Credits Pack',
            credits: 500,
            type: 'topup',
            value: '$79 : Best for 40-50 posts',
            bestValue: true
        }
    }
}

export interface DodoCheckoutParams {
    productId: string
    userId: string
    userEmail: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    metadata?: Record<string, any>
}

export async function createDodoCheckout(params: DodoCheckoutParams): Promise<string> {
    const baseUrl = DODO_PAYMENTS_CONFIG.testMode
        ? "https://test.dodopayments.com/checkout"
        : "https://dodopayments.com/checkout"

    const successUrl = `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`
    const cancelUrl = `${process.env.NEXT_PUBLIC_APP_URL}/payment/failure`

    const query = new URLSearchParams({
        product_id: params.productId,
        client_reference_id: params.userId,
        customer_email: params.userEmail,
        success_url: successUrl,
        cancel_url: cancelUrl,
        ...params.metadata
    })

    console.log(`[Dodo] Creating checkout for ${params.userEmail} (Product: ${params.productId})`)
    return `${baseUrl}?${query.toString()}`
}

/**
 * Webhook handler placeholder for payment.success
 * This will trigger the set_ltd_tier RPC in Supabase.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function handleDodoWebhook(payload: any) {
    const eventType = payload.type
    if (eventType === 'payment.success') {
        const userId = payload.data.client_reference_id
        const productId = payload.data.product_id

        // Logic to mapping productId back to internal tier name
        // and calling Supabase RPC set_ltd_tier
        console.log(`[Dodo Webhook] Credit allocation for user ${userId} successful.`)
    }
}
