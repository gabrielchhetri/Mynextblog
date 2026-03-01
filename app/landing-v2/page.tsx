import { Navbar } from "@/components/landing/navbar"
import { HeroV2 } from "@/components/landing/hero-v2"
import { HeadlineGenerator } from "@/components/landing/headline-generator"
import { AIModelsShowcase } from "@/components/landing/ai-models-showcase"
import { SocialProof } from "@/components/landing/social-proof"
import { Problem } from "@/components/landing/problem"
import { Process } from "@/components/landing/process"
import { Features } from "@/components/landing/features"
import { ComparisonTable } from "@/components/landing/comparison-table"
import { Testimonials } from "@/components/landing/testimonials"
import { Pricing } from "@/components/landing/pricing"
import { FAQ } from "@/components/landing/faq"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { JsonLd } from "@/components/seo/json-ld"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'AI Blog Writer: Research, Write, Publish in One Click | MyNextBlog',
    description: 'The antidote to generic AI content. Claude Sonnet 4.6 research and writing + FLUX AI images. Publish-ready blog posts in one click. Lifetime access from $49.',
    alternates: {
        canonical: 'https://mynextblog.com/landing-v2',
    },
}

export default function LandingV2Page() {
    return (
        <>
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "WebPage",
                "name": "MyNextBlog - AI Blog Writer",
                "description": "AI-powered blog writing and publishing platform with multi-platform integration.",
                "url": "https://mynextblog.com/landing-v2"
            }} />

            <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
                <Navbar />
                <main className="flex-1">
                    <HeroV2 />
                    <AIModelsShowcase />
                    <SocialProof />
                    <Problem />
                    <Process />
                    <HeadlineGenerator />
                    <Features />
                    <ComparisonTable />
                    <Pricing />
                    <Testimonials />
                    <FAQ />
                </main>
                <CTA />
                <Footer />
                <StickyCTA />
            </div>
        </>
    )
}
