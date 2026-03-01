import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { SocialProof } from "@/components/landing/social-proof"
import { Problem } from "@/components/landing/problem"
import { Features } from "@/components/landing/features"
import { Process } from "@/components/landing/process"
import { Multilingual } from "@/components/landing/multilingual"
import { ComparisonTable } from "@/components/landing/comparison-table"
import { Testimonials } from "@/components/landing/testimonials"
import { Pricing } from "@/components/landing/pricing"
import { FAQ } from "@/components/landing/faq"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { AIModelsShowcase } from "@/components/landing/ai-models-showcase"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { JsonLd } from "@/components/seo/json-ld"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'AI Blog Writer with Claude Sonnet 4.6 & FLUX Images | MyNextBlog',
  description: 'AI-powered blog automation with Claude Sonnet 4.6 for writing and FLUX AI for images. Publish to WordPress, Ghost, Medium, and 5 more platforms. One-time payment, lifetime access.',
  keywords: 'AI blog writer, Claude Sonnet, FLUX AI, WordPress automation, blog publishing, content generation',
  alternates: {
    canonical: 'https://mynextblog.com',
  },
  openGraph: {
    title: 'MyNextBlog - AI Blog Writer with Multi-Platform Publishing',
    description: 'Generate and publish blog posts with Claude Sonnet 4.6 AI. Lifetime access from $49.',
    url: 'https://mynextblog.com',
    siteName: 'MyNextBlog',
    images: [
      {
        url: 'https://mynextblog.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyNextBlog - AI Blog Writer with Claude & FLUX',
    description: 'AI blog automation from $49 lifetime. Claude Sonnet 4.6 + FLUX AI.',
    images: ['https://mynextblog.com/twitter-image.png'],
  },
}

export default function Home() {
  return (
    <>
      {/* WebSite Schema */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "MyNextBlog",
        "url": "https://mynextblog.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://mynextblog.com/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        },
        "about": [
          "MyNextBlog automates blog content creation",
          "MyNextBlog uses Claude Sonnet 4.6 for writing",
          "MyNextBlog generates images with FLUX AI",
          "MyNextBlog publishes to WordPress, Ghost, Medium",
          "MyNextBlog saves 5-10 hours per week"
        ]
      }} />

      {/* Enhanced SoftwareApplication Schema with AI-Optimized Features */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "MyNextBlog",
        "alternateName": "My Next Blog",
        "applicationCategory": "BusinessApplication",
        "applicationSubCategory": "Content Management System",
        "operatingSystem": "Web-based",
        "url": "https://mynextblog.com",
        "description": "MyNextBlog is an AI-powered blog writing and publishing platform that automates content creation from research to multi-platform publishing. MyNextBlog generates SEO-optimized blog posts. MyNextBlog publishes to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn. MyNextBlog automates blog workflows.",

        // Detailed feature list for AI models
        "featureList": [
          "AI blog generation with Claude Sonnet 4.6",
          "FLUX AI image generation with smart text detection",
          "Multi-platform publishing to WordPress, Ghost, Medium, Webflow, Substack",
          "Content scheduling and calendar management",
          "Team collaboration with approval workflows",
          "SEO optimization and keyword research",
          "Block editor interface with rich formatting",
          "Unlimited workspaces for organization",
          "Direct CMS integration without API complexity",
          "Automated content research and outline generation",
          "Real-time content publishing",
          "WordPress native integration",
          "Ghost CMS publishing",
          "Medium cross-posting",
          "Webflow blog automation",
          "Hashnode integration",
          "Substack newsletter publishing",
          "Dev.to community publishing",
          "LinkedIn article publishing"
        ],

        "offers": [
          {
            "@type": "Offer",
            "name": "Starter Lifetime Deal",
            "price": "49.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://mynextblog.com/pricing",
            "description": "100 lifetime credits, multi-platform publishing, lifetime access",
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "value": 100,
              "unitText": "lifetime credits"
            }
          },
          {
            "@type": "Offer",
            "name": "Pro Lifetime Deal",
            "price": "99.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://mynextblog.com/pricing",
            "description": "300 lifetime credits, priority support, advanced features",
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "value": 300,
              "unitText": "lifetime credits"
            }
          },
          {
            "@type": "Offer",
            "name": "Agency Lifetime Deal",
            "price": "199.00",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://mynextblog.com/pricing",
            "description": "1000 lifetime credits, white-label options, dedicated support",
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "value": 1000,
              "unitText": "lifetime credits"
            }
          }
        ],

        "screenshot": "https://mynextblog.com/screenshot.png",
        "softwareVersion": "1.0",
        "releaseNotes": "Initial release with multi-platform publishing automation",

        "author": {
          "@type": "Organization",
          "name": "MyNextBlog",
          "url": "https://mynextblog.com"
        },

        "sameAs": [
          "https://twitter.com/mynextblog",
          "https://linkedin.com/company/mynextblog",
          "https://github.com/mynextblog"
        ],

        "installUrl": "https://mynextblog.com/dashboard",
        "downloadUrl": "https://mynextblog.com/dashboard",

        "requirements": "Modern web browser, internet connection",
        "memoryRequirements": "No installation required - fully web-based",
        "storageRequirements": "Cloud-based storage included"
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
          }
        ]
      }} />

      <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AIModelsShowcase />
          <SocialProof />
          <Problem />
          <Process />
          <Multilingual />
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
