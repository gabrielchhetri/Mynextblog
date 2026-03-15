export const PRICING_TIERS = {
    trial: {
        id: 'trial',
        name: '$1 Trial',
        price: 1,
        credits: 17,
        description: '7-day Pro trial with full access',
        features: [
            '17 lifetime credits',
            '~1 full post with images to test',
            'Up to 800 words per post',
            'Full Pro features',
            'All 6 languages',
            '7-day trial period',
            '$1 refund if not satisfied',
        ],
    },
    starter: {
        id: 'starter',
        name: 'Starter',
        price: 39,
        comparePrice: 97,
        credits: 150,
        description: 'For solo creators & niche site builders',
        features: [
            '150 lifetime credits',
            '~10 full posts with images',
            'Up to 800 words per post',
            'AI images (FLUX Schnell + Ideogram v2)',
            'All 6 native languages (not translated)',
            '2 workspaces, 1 user',
            'Full SEO audit on every post',
            'Section-level regeneration',
            'Content repurposing (blog to social)',
            '24 blog templates',
            'Content scheduling',
            'Email support',
        ],
    },
    pro: {
        id: 'pro',
        name: 'Pro',
        price: 79,
        comparePrice: 197,
        credits: 500,
        description: 'For professional content sites & teams',
        popular: true,
        features: [
            '500 lifetime credits',
            '~35 full posts with images',
            'Up to 1,200 words per post',
            'Premium AI images (FLUX Dev + Ideogram v2)',
            'All 6 native languages (not translated)',
            '5 workspaces, 5 users',
            'Full SEO audit on every post',
            'Section-level regeneration',
            'Content repurposing (blog to social)',
            'Brand Voice profiles (3 voices)',
            'Bulk generation (up to 5 posts)',
            '24 blog templates + custom templates',
            'Content calendar & scheduling',
            'Advanced analytics',
            'Team collaboration',
            'Priority support',
        ],
    },
    agency: {
        id: 'agency',
        name: 'Agency',
        price: 149,
        comparePrice: 397,
        credits: 1500,
        description: 'For agencies & large content operations',
        features: [
            '1,500 lifetime credits',
            '~107 full posts with images',
            'Up to 1,500 words per post',
            'Premium AI images (FLUX Pro + Ideogram v2)',
            'All 6 native languages (not translated)',
            '25 workspaces, 25 users',
            'Full SEO audit on every post',
            'Section-level regeneration',
            'Content repurposing (blog to social)',
            '10 Brand Voice profiles',
            'Bulk generation (up to 25 posts)',
            '24 blog templates + custom templates',
            'Content calendar & scheduling',
            'Advanced analytics',
            'Team collaboration',
            'White-label options',
            'API access (beta)',
            'Custom integrations',
            'Dedicated onboarding call',
            'Priority processing & support',
        ],
    },
} as const

export const CREDIT_COSTS = {
    research: 2,
    writing: 8,
    image: 3,
    seo: 1,
    optimize: 1,
    ideas: 1,
    section_regeneration: 2,
} as const

export function calculatePostCost(imageCount: number = 1): number {
    return (
        CREDIT_COSTS.research +
        CREDIT_COSTS.writing +
        CREDIT_COSTS.image * imageCount +
        CREDIT_COSTS.seo
    )
}

// 1 image = 14 credits
// 2 images = 17 credits
// 3 images = 20 credits
