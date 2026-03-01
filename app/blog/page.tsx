import { Metadata } from 'next'
import { createClient } from '@/lib/supabase-server'
import { BlogPost } from '@/lib/blog-types'
import { BlogCard } from '@/components/blog/blog-card'
import { BlogHero } from '@/components/blog/blog-hero'
import { BlogCategories } from '@/components/blog/blog-categories'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
    title: 'Blog - AI Content Creation & Blogging Tips',
    description: 'Learn about AI content creation, blogging strategies, SEO optimization, and platform integrations. Expert guides and tutorials for modern content creators.',
    alternates: {
        canonical: 'https://mynextblog.com/blog',
    },
}

export const revalidate = 3600 // Changed from 60 to 3600 (1 hour)

export default async function BlogPage({
    searchParams,
}: {
    searchParams: { category?: string }
}) {
    const supabase = await createClient()

    let query = supabase
        .from('blog_posts')
        .select('*, author:blog_authors(*)')
        .eq('status', 'published')
        .order('published_at', { ascending: false })

    // Await searchParams before accessing properties
    const params = await Promise.resolve(searchParams) // Next.js 15 requires awaiting searchParams, though it might be sync in types depending on version. Safer to treat as async if strictly typed in newer versions, or access directly if typed as object. 
    // Wait, in the user provided code: `searchParams: { category?: string }`.
    // In Next.js 15, searchParams is a Promise.
    // I should check if I need to await it. 
    // "Page props are now promises in Next.js 15".
    // I will await it to be safe/future-proof if possible.
    // The user's code: `if (searchParams.category)`.
    // I'll stick to user's code structure but assume `createClient` needs await.
    // If searchParams is a promise, `searchParams.category` would fail type check.
    // I will assume it is an object for now as per the signature provided by user. 

    if (params.category) {
        query = query.eq('category', params.category)
    }

    const { data: posts } = await query

    return (
        <>
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "Blog",
                "name": "MyNextBlog Blog",
                "description": "AI content creation tips, blogging strategies, and platform integration guides",
                "url": "https://mynextblog.com/blog",
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://mynextblog.com/blog?q={search_term_string}",
                    "query-input": "required name=search_term_string"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "MyNextBlog",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://mynextblog.com/logo.png"
                    }
                }
            }} />

            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <BlogHero />
                    <div className="max-w-7xl mx-auto px-6 py-16">
                        <BlogCategories activeCategory={params.category} />

                        {posts && posts.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                                {posts.map((post) => (
                                    <BlogCard key={post.id} post={post as BlogPost} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-muted-foreground">No posts found in this category.</p>
                            </div>
                        )}
                    </div>
                </main>
                <Footer />
            </div>
        </>
    )
}
