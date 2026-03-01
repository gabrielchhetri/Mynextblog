import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { supabasePublic } from '@/lib/supabase-public'
import { Competitor } from '@/lib/comparison-types'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { AlternativeHero } from '@/components/alternatives/alternative-hero'
import { AlternativeReasons } from '@/components/alternatives/alternative-reasons'
import { AlternativeComparison } from '@/components/alternatives/alternative-comparison'
import { AlternativeCTA } from '@/components/alternatives/alternative-cta'
import { JsonLd } from '@/components/seo/json-ld'

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const { data: competitor } = await supabasePublic
        .from('competitors')
        .select('*')
        .eq('slug', slug)
        .single()

    if (!competitor) {
        return { title: 'Alternative Not Found' }
    }

    const title = `Best ${competitor.name} Alternatives 2026 - Top Competitors Compared`
    const description = `Looking for ${competitor.name} alternatives? Compare MyNextBlog and other top AI writing tools. See features, pricing, and reviews of the best ${competitor.name} competitors.`

    return {
        title,
        description,
        keywords: [
            `${competitor.name} alternative`,
            `${competitor.name} competitors`,
            `best ${competitor.name} alternative`,
            'AI writing tool alternative',
            'AI blog writer alternative',
            competitor.name,
            'MyNextBlog',
        ],
        openGraph: {
            title,
            description,
            type: 'article',
            images: ['/og-alternatives.png'],
        },
        alternates: {
            canonical: `https://mynextblog.com/alternatives/${slug}`,
        },
    }
}

export async function generateStaticParams() {
    const { data: competitors } = await supabasePublic
        .from('competitors')
        .select('slug')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (competitors || []).map((comp: any) => ({
        slug: comp.slug,
    }))
}

export const revalidate = 86400 // ISR: revalidate daily

export default async function AlternativePage({ params }: Props) {
    const { slug } = await params
    const { data: competitor } = await supabasePublic
        .from('competitors')
        .select('*')
        .eq('slug', slug)
        .single()

    if (!competitor) {
        notFound()
    }

    // Fetch other alternatives for comparison grid
    const { data: alternatives } = await supabasePublic
        .from('competitors')
        .select('*')
        .neq('slug', slug)
        .limit(3)

    const comp = competitor as Competitor

    return (
        <>
            {/* Article Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": `Best ${comp.name} Alternatives`,
                "description": `Comprehensive guide to the best alternatives to ${comp.name} including MyNextBlog and other top AI writing tools`,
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
                        "name": "Alternatives",
                        "item": "https://mynextblog.com/alternatives"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": `${comp.name} Alternatives`,
                        "item": `https://mynextblog.com/alternatives/${slug}`
                    }
                ]
            }} />

            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <AlternativeHero competitor={comp} />
                    <AlternativeReasons competitor={comp} />
                    <AlternativeComparison
                        competitor={comp}
                        alternatives={alternatives as Competitor[] || []}
                    />
                    <AlternativeCTA competitor={comp} />
                </main>
                <Footer />
            </div>
        </>
    )
}
