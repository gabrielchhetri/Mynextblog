export interface CompetitorFeatures {
    image_generation?: boolean
    wordpress?: boolean
    team?: boolean
    [key: string]: boolean | undefined
}

export interface Competitor {
    name: string
    slug: string
    description?: string
    pricing_starts_at?: number
    pricing_currency?: string
    website_url?: string
    rating?: number
    pros: string[]
    cons: string[]
    best_for: string
    features?: CompetitorFeatures
}


export const MYNEXTBLOG_DATA = {
    name: 'MyNextBlog',
    pricing: 39,
    pricingTiers: {
        starter: 39,
        pro: 79,
        agency: 149
    },
    aiModels: {
        content: 'Claude Sonnet 4.6',
        research: 'Claude Haiku 4.5',
        images: {
            starter: 'FLUX Schnell',
            pro: 'FLUX Dev',
            agency: 'FLUX Pro',
            textImages: 'Ideogram v2'
        },
        seo: 'Claude Haiku 4.5'
    },
    features: [
        'Claude Sonnet 4.6 content generation',
        'Claude Haiku 4.5 AI research step',
        'FLUX AI image generation (tier-based quality)',
        'Ideogram v2 for text in images (auto-selected)',
        'Multi-platform publishing (8 platforms)',
        'Content scheduling and calendar',
        'Claude Haiku 4.5 SEO optimization',
        'Brand Voice profiles (Pro/Agency)',
        'Bulk generation up to 25 posts (Pro/Agency)',
        'Content repurposing (blog to social)',
        'Section-level regeneration',
        'Team collaboration workspace',
        '24 blog templates + custom templates',
        'Up to 25 workspaces',
    ],
    pros: [
        'Latest AI models (Claude 4.6, FLUX AI)',
        'Complete workflow automation',
        'Smart image model selection',
        'Native CMS integrations',
        'Lifetime deal pricing',
    ],
    cons: [
        'Newer platform (less established)',
        'Smaller template library',
    ],
    best_for: 'Bloggers and content creators who want cutting-edge AI technology with end-to-end automation',
    rating: 4.8,
}
