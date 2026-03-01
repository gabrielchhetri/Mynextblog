export const PRICING_TIERS = {
    trial: {
        id: 'trial',
        name: '$1 Trial',
        price: 1,
        credits: 17, // Updated from 10 to 17
        description: '7-day Pro trial with full access',
        features: [
            '17 lifetime credits',
            '~1 full post with images to test',
            'Full Pro features',
            'All 6 languages',
            '7-day trial period',
            '$1 refund if not satisfied',
        ],
    },
    starter: {
        id: 'starter',
        name: 'Starter',
        price: 49,
        credits: 100,
        description: 'For solo niche site builders',
        features: [
            '100 lifetime credits',
            '~7 full posts with images',
            'AI images (FLUX Schnell)',
            'All 6 languages included',
            '1 workspace, 1 user',
            'Full SEO audit on every post',
            'Content scheduling',
            'Email support',
        ],
    },
    pro: {
        id: 'pro',
        name: 'Pro',
        price: 99,
        credits: 300,
        description: 'For professional content sites',
        popular: true,
        features: [
            '300 lifetime credits',
            '~21 full posts with images',
            'Premium AI images (FLUX Dev)',
            'All 6 languages included',
            '3 workspaces, 3 users',
            'Full SEO audit on every post',
            'Priority support',
            'Advanced analytics',
            'Team collaboration',
            'Custom templates',
        ],
    },
    agency: {
        id: 'agency',
        name: 'Agency',
        price: 199,
        credits: 1000,
        description: 'For agencies managing client sites',
        features: [
            '1,000 lifetime credits',
            '~71 full posts with images',
            'Premium AI images (FLUX Pro)',
            'All 6 languages included',
            '10 workspaces, 10 users',
            'Full SEO audit on every post',
            'Priority support',
            'White-label options',
            'Custom integrations',
            'Priority processing',
        ],
    },
} as const

export const CREDIT_PACKS = {
    small: {
        id: 'pack_100',
        name: '100 Credits',
        credits: 100,
        price: 29,
        description: '~7 full posts with images',
    },
    medium: {
        id: 'pack_250',
        name: '250 Credits',
        credits: 250,
        price: 49,
        description: '~17 full posts with images',
    },
    large: {
        id: 'pack_800',
        name: '800 Credits',
        credits: 800,
        price: 129,
        description: '~57 full posts with images',
    },
} as const

export const CREDIT_COSTS = {
    research: 2,
    writing: 8,
    image: 3,
    seo: 1,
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
