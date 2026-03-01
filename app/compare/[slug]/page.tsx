import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { supabasePublic } from '@/lib/supabase-public'
import { Competitor, MYNEXTBLOG_DATA } from '@/lib/comparison-types'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { ComparisonHero } from '@/components/comparison/comparison-hero'
import { ComparisonTable } from '@/components/comparison/comparison-table'
import { ComparisonVerdict } from '@/components/comparison/comparison-verdict'
import { ComparisonFAQ } from '@/components/comparison/comparison-faq'
import { ComparisonCTA } from '@/components/comparison/comparison-cta'
import { JsonLd } from '@/components/seo/json-ld'

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    // Parse slug: "mynextblog-vs-jasper" -> competitor slug is "jasper"
    const parts = slug.split('-vs-')
    if (parts.length !== 2 || parts[0] !== 'mynextblog') {
        return { title: 'Comparison Not Found' }
    }
    const competitorSlug = parts[1]

    const { data: competitor } = await supabasePublic
        .from('competitors')
        .select('*')
        .eq('slug', competitorSlug)
        .single()

    if (!competitor) {
        return { title: 'Comparison Not Found' }
    }

    const title = `MyNextBlog vs ${competitor.name} 2026 - Which is Better?`
    const description = `Compare MyNextBlog and ${competitor.name}. See features, pricing, pros and cons. MyNextBlog offers end-to-end publishing automation while ${competitor.name} focuses on ${competitor.best_for}.`

    return {
        title,
        description,
        keywords: [
            `MyNextBlog vs ${competitor.name}`,
            `${competitor.name} alternative`,
            'AI blog writer comparison',
            'AI content tool comparison',
            competitor.name,
            'MyNextBlog',
        ],
        openGraph: {
            title,
            description,
            type: 'article',
            images: ['/og-comparison.png'],
        },
        alternates: {
            canonical: `https://mynextblog.com/compare/${slug}`,
        },
    }
}

export async function generateStaticParams() {
    const { data: competitors } = await supabasePublic
        .from('competitors')
        .select('slug')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (competitors || []).map((comp: any) => ({
        slug: `mynextblog-vs-${comp.slug}`,
    }))
}

export const revalidate = 86400 // ISR: revalidate daily

export default async function ComparisonPage({ params }: Props) {
    const { slug } = await params
    // Parse slug: "mynextblog-vs-jasper" -> competitor slug is "jasper"
    const parts = slug.split('-vs-')
    if (parts.length !== 2 || parts[0] !== 'mynextblog') {
        notFound()
    }
    const competitorSlug = parts[1]

    const { data: competitor } = await supabasePublic
        .from('competitors')
        .select('*')
        .eq('slug', competitorSlug)
        .single()

    if (!competitor) {
        notFound()
    }

    const comp = competitor as Competitor

    return (
        <>
            {/* Article Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": `MyNextBlog vs ${comp.name}`,
                "description": `Detailed comparison between MyNextBlog and ${comp.name}. Discover which AI writing tool is best for your needs.`,
                "author": {
                    "@type": "Organization",
                    "name": "MyNextBlog"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "MyNextBlog",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://mynextblog.com/logo.png"
                    }
                },
                "datePublished": new Date().toISOString(),
                "dateModified": new Date().toISOString()
            }} />

            {/* Product Comparison Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "ItemList",
                "itemListElement": [
                    {
                        "@type": "Product",
                        "position": 1,
                        "name": "MyNextBlog",
                        "description": MYNEXTBLOG_DATA.best_for,
                        "brand": {
                            "@type": "Brand",
                            "name": "MyNextBlog"
                        },
                        "offers": {
                            "@type": "Offer",
                            "price": MYNEXTBLOG_DATA.pricing,
                            "priceCurrency": "USD",
                            "availability": "https://schema.org/InStock",
                            "url": "https://mynextblog.com/pricing"
                        }
                    },
                    {
                        "@type": "Product",
                        "position": 2,
                        "name": comp.name,
                        "description": comp.description,
                        "brand": {
                            "@type": "Brand",
                            "name": comp.name
                        },
                        "offers": comp.pricing_starts_at ? {
                            "@type": "Offer",
                            "price": comp.pricing_starts_at,
                            "priceCurrency": comp.pricing_currency,
                            "availability": "https://schema.org/InStock",
                            "url": comp.website_url
                        } : undefined
                    }
                ]
            }} />

            {/* Breadcrumbs */}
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
                        "name": "Comparisons",
                        "item": "https://mynextblog.com/compare"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": `MyNextBlog vs ${comp.name}`,
                        "item": `https://mynextblog.com/compare/${slug}`
                    }
                ]
            }} />

            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <ComparisonHero competitor={comp} />
                    <ComparisonTable
                        mynextblog={MYNEXTBLOG_DATA}
                        competitor={comp}
                    />
                    <ComparisonVerdict competitor={comp} />
                    <ComparisonFAQ competitor={comp} />
                    <ComparisonCTA />
                </main>
                <Footer />
            </div>
        </>
    )
}
