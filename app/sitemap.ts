import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase-server'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://mynextblog.com'
    const supabase = await createClient()

    // Fetch all published blog posts
    const { data: posts } = await supabase
        .from('blog_posts')
        .select('slug, updated_at')
        .eq('status', 'published')

    // Fetch all competitors for comparison and alternative pages
    const { data: competitors } = await supabase
        .from('competitors')
        .select('slug, updated_at')

    // Static pages
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/pricing`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/features`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/how-it-works`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/faq`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        },
    ]

    // Blog post pages
    const blogPages: MetadataRoute.Sitemap = (posts || []).map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    // Comparison pages (mynextblog-vs-competitor)
    const comparisonPages: MetadataRoute.Sitemap = (competitors || []).map((comp) => ({
        url: `${baseUrl}/compare/mynextblog-vs-${comp.slug}`,
        lastModified: new Date(comp.updated_at),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    // Alternative pages (competitor-alternatives)
    const alternativePages: MetadataRoute.Sitemap = (competitors || []).map((comp) => ({
        url: `${baseUrl}/alternatives/${comp.slug}`,
        lastModified: new Date(comp.updated_at),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }))

    return [
        ...staticPages,
        ...blogPages,
        ...comparisonPages,
        ...alternativePages,
    ]
}

export const revalidate = 3600
