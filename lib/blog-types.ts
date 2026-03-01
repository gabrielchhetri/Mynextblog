export interface BlogPost {
    id: string
    slug: string
    title: string
    excerpt: string | null
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    content: any // Tiptap JSON
    featured_image: string | null
    author_id: string | null
    category: string | null
    tags: string[]
    meta_title: string | null
    meta_description: string | null
    target_keyword: string | null
    status: 'draft' | 'published' | 'scheduled'
    published_at: string | null
    created_at: string
    updated_at: string
    author?: BlogAuthor
}

export interface BlogAuthor {
    id: string
    user_id: string | null
    name: string
    bio: string | null
    avatar_url: string | null
    linkedin_url: string | null
    twitter_url: string | null
    website_url: string | null
    expertise: string[]
    created_at: string
}

export const BLOG_CATEGORIES = [
    'AI Writing',
    'Content Marketing',
    'SEO',
    'Blogging Tips',
    'Platform Integrations',
    'Team Collaboration',
    'Automation',
    'Product Updates',
] as const

export type BlogCategory = typeof BLOG_CATEGORIES[number]
