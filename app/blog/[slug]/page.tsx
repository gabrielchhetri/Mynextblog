import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { supabasePublic } from '@/lib/supabase-public'
import { BlogPost as BlogPostType } from '@/lib/blog-types'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { BlogPostContent } from '@/components/blog/blog-post-content'
import { BlogAuthorCard } from '@/components/blog/blog-author-card'
import { BlogRelatedPosts } from '@/components/blog/blog-related-posts'
import { JsonLd } from '@/components/seo/json-ld'

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const { data: post } = await supabasePublic
        .from('blog_posts')
        .select('*, author:blog_authors(*)')
        .eq('slug', slug)
        .eq('status', 'published')
        .single()

    if (!post) {
        return {
            title: 'Post Not Found',
        }
    }

    return {
        title: post.meta_title || post.title,
        description: post.meta_description || post.excerpt || post.title,
        keywords: post.tags?.join(', '),
        authors: post.author ? [{ name: post.author.name }] : [],
        openGraph: {
            title: post.meta_title || post.title,
            description: post.meta_description || post.excerpt || post.title,
            type: 'article',
            publishedTime: post.published_at,
            modifiedTime: post.updated_at,
            authors: post.author ? [post.author.name] : [],
            images: post.featured_image ? [post.featured_image] : [],
            tags: post.tags || [],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.meta_title || post.title,
            description: post.meta_description || post.excerpt || post.title,
            images: post.featured_image ? [post.featured_image] : [],
        },
        alternates: {
            canonical: `https://mynextblog.com/blog/${post.slug}`,
        },
    }
}

export async function generateStaticParams() {
    const { data: posts } = await supabasePublic
        .from('blog_posts')
        .select('slug')
        .eq('status', 'published')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (posts || []).map((post: any) => ({
        slug: post.slug,
    }))
}

export const revalidate = 3600 // ISR: revalidate every hour

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const { data: post } = await supabasePublic
        .from('blog_posts')
        .select('*, author:blog_authors(*)')
        .eq('slug', slug)
        .eq('status', 'published')
        .single()

    if (!post) {
        notFound()
    }

    // Fetch related posts
    const { data: relatedPosts } = await supabasePublic
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .eq('category', post.category)
        .neq('id', post.id)
        .limit(3)

    const blogPost = post as BlogPostType

    return (
        <>
            {/* BlogPosting Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                "headline": blogPost.title,
                "description": blogPost.excerpt || blogPost.title,
                "image": blogPost.featured_image || "https://mynextblog.com/og-image.png",
                "author": {
                    "@type": "Person",
                    "name": "MyNextBlog Team",
                    "url": "https://mynextblog.com/about"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "MyNextBlog",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://mynextblog.com/logo.png"
                    }
                },
                "datePublished": blogPost.published_at,
                "dateModified": blogPost.updated_at,
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://mynextblog.com/blog/${blogPost.slug}`
                },
                "keywords": blogPost.tags?.join(', '),
                "articleSection": blogPost.category
            }} />

            {/* BreadcrumbList Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://mynextblog.com"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Blog",
                        "item": "https://mynextblog.com/blog"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": blogPost.title,
                        "item": `https://mynextblog.com/blog/${blogPost.slug}`
                    }
                ]
            }} />

            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <article className="max-w-4xl mx-auto px-6 py-16">
                        <BlogPostContent post={blogPost} />
                        {blogPost.author && <BlogAuthorCard author={blogPost.author} />}
                    </article>
                    {relatedPosts && relatedPosts.length > 0 && (
                        <BlogRelatedPosts posts={relatedPosts as BlogPostType[]} />
                    )}
                </main>
                <Footer />
            </div>
        </>
    )
}
