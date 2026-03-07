import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'
import { Sparkles, FileText, Zap, Download, CheckCircle, Cpu, Palette, Search } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'How It Works - AI Blog Content Creation Explained | MyNextBlog',
    description: 'Learn how MyNextBlog uses Claude Haiku 4.5 for research, Claude Sonnet 4.6 for writing, and FLUX AI for images to create publish-ready blog content in 6 languages.',
    alternates: {
        canonical: 'https://mynextblog.com/how-it-works',
    },
}

export default function HowItWorksPage() {
    const steps = [
        {
            number: "01",
            icon: Search,
            title: "Choose Topic, Template & Language",
            description: "Enter your keyword, select from 17 professional blog templates (How-To, Listicle, Case Study, etc.), choose your language from 6 options (EN/ES/FR/DE/PT/HI), and set image count (1-3). Claude Haiku 4.5 then researches your topic in real-time.",
            model: "Claude Haiku 4.5",
            features: ["17 blog templates", "6 native languages", "Real-time research"]
        },
        {
            number: "02",
            icon: FileText,
            title: "Content Generation with Claude Sonnet",
            description: "Claude Sonnet 4.6, Anthropic's flagship model, writes your complete blog post natively in your selected language. It creates SEO-optimized, engaging content with proper structure, natural flow, and compelling narratives. Not translated; written from scratch.",
            model: "Claude Sonnet 4.6",
            features: ["1,000-1,500 words", "SEO optimized", "Native language writing"]
        },
        {
            number: "03",
            icon: Palette,
            title: "Smart AI Image Generation",
            description: "Our intelligent system analyzes your content to determine if text is needed (for 'Top 10' lists, quotes, stats). Then selects the right model: FLUX AI (Schnell/Dev/Pro based on your tier) for visual content or Ideogram v2 for text-heavy images.",
            model: "FLUX AI or Ideogram v2",
            features: ["Auto text detection", "16:9 optimized", "Tier-based quality"]
        },
        {
            number: "04",
            icon: Zap,
            title: "SEO Optimization & Metadata",
            description: "Claude Haiku 4.5 generates optimized meta titles, descriptions, and suggests keywords. Your content is automatically structured for maximum search engine visibility with heading hierarchy, keyword density analysis, and readability scoring.",
            model: "Claude Haiku 4.5",
            features: ["Auto meta tags", "Keyword suggestions", "Readability optimization"]
        },
        {
            number: "05",
            icon: Download,
            title: "Export & Publish Anywhere",
            description: "Review your post in the full editor. Not happy with a section? Regenerate just that section for 2 credits. Happy with everything? Export clean HTML or Markdown and paste into WordPress, Ghost, Medium, or any CMS. One-click publishing coming Q2 2026.",
            model: "Export System",
            features: ["8 platforms supported", "Section regeneration", "Clean HTML/Markdown"]
        }
    ]

    return (
        <>
            {/* HowTo Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "HowTo",
                "name": "How to Create Blog Content with MyNextBlog AI",
                "description": "Step-by-step guide to using MyNextBlog's AI-powered content creation with Claude Haiku 4.5, Claude Sonnet 4.6, and FLUX AI",
                "step": steps.map((step, index) => ({
                    "@type": "HowToStep",
                    "position": index + 1,
                    "name": step.title,
                    "text": step.description
                }))
            }} />

            <div className="min-h-screen flex flex-col bg-background">
                <Navbar />

                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="relative bg-linear-to-br from-sidebar via-sidebar/95 to-sidebar/90 text-white py-32 overflow-hidden">
                        {/* Decorative background elements */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
                            <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl"></div>
                        </div>

                        <div className="max-w-7xl mx-auto px-6 relative z-10">
                            <div className="text-center">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                                    <Cpu className="h-4 w-4" />
                                    <span className="text-sm font-bold">Powered by Claude 4.6 & FLUX AI</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                                    How MyNextBlog Works
                                </h1>

                                <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                                    From keyword to publish-ready content in under 2 minutes.
                                    Claude researches, Claude writes, FLUX illustrates. You publish.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Steps Section */}
                    <section className="py-24 bg-background">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl md:text-5xl font-black mb-4">
                                    5 Steps to Publish-Ready Content
                                </h2>
                                <p className="text-xl text-muted-foreground">
                                    No technical skills required. Choose your topic, template, and language. We handle the rest.
                                </p>
                            </div>

                            <div className="space-y-24">
                                {steps.map((step, index) => (
                                    <div
                                        key={index}
                                        className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                                    >
                                        {/* Visual Side */}
                                        <div className="flex-1">
                                            <div className="relative">
                                                <div className="absolute -inset-4 bg-linear-to-r from-primary/20 to-teal/20 rounded-3xl blur-2xl"></div>
                                                <div className="relative bg-white/3 backdrop-blur-xl border-2 border-white/6 rounded-3xl p-12 flex items-center justify-center">
                                                    <div className="relative">
                                                        <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-teal/20 rounded-full blur-xl"></div>
                                                        <div className="relative h-32 w-32 rounded-full bg-linear-to-br from-primary to-teal flex items-center justify-center">
                                                            <step.icon className="h-16 w-16 text-white" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content Side */}
                                        <div className="flex-1">
                                            <div className="text-8xl font-black text-primary/10 mb-4">
                                                {step.number}
                                            </div>

                                            {/* AI Model Badge */}
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                                                <Cpu className="h-3 w-3 text-primary" />
                                                <span className="text-xs font-bold text-primary">{step.model}</span>
                                            </div>

                                            <h3 className="text-3xl font-black mb-4">
                                                {step.title}
                                            </h3>
                                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                                {step.description}
                                            </p>
                                            <ul className="space-y-3">
                                                {step.features.map((feature, i) => (
                                                    <li key={i} className="flex items-center gap-3">
                                                        <CheckCircle className="h-5 w-5 text-teal shrink-0" />
                                                        <span className="font-semibold">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* AI Models Showcase */}
                    <section className="py-24 bg-white/2">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl md:text-5xl font-black mb-4">
                                    The AI Behind Your Content
                                </h2>
                                <p className="text-xl text-muted-foreground">
                                    We use the best AI models for each specific task
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <Sparkles className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Claude Sonnet 4.6</h3>
                                            <p className="text-sm text-primary font-bold">Content Writing</p>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground mb-4">
                                        Anthropic&apos;s flagship model released October 2024. The best combination of speed and intelligence for long-form content generation in 6 native languages.
                                    </p>
                                    <div className="flex gap-2 flex-wrap">
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Extended Thinking</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">200K Context</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Fast</span>
                                    </div>
                                </div>

                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <Palette className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">FLUX AI Suite</h3>
                                            <p className="text-sm text-primary font-bold">Image Generation</p>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground mb-4">
                                        State-of-the-art image models from Black Forest Labs. Tier-based quality: Schnell (Starter), Dev (Pro), Pro (Agency). Contextual images matched to your content.
                                    </p>
                                    <div className="flex gap-2 flex-wrap">
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">1-10s Generation</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">16:9 Optimized</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">WebP</span>
                                    </div>
                                </div>

                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <Cpu className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Claude Haiku 4.5</h3>
                                            <p className="text-sm text-primary font-bold">Research & SEO</p>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground mb-4">
                                        Ultra-fast model for real-time topic research, SEO meta generation, and keyword analysis. Researches natively in your selected language before writing begins.
                                    </p>
                                    <div className="flex gap-2 flex-wrap">
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Fastest</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Cost-Effective</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">200K Context</span>
                                    </div>
                                </div>

                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8">
                                    <div className="flex items-start gap-4 mb-6">
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                            <FileText className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Ideogram v2</h3>
                                            <p className="text-sm text-primary font-bold">Text in Images</p>
                                        </div>
                                    </div>
                                    <p className="text-muted-foreground mb-4">
                                        Specialized model for generating images with readable text. Auto-selected for &quot;Top 10&quot; lists, quotes, and statistics. Ensures text legibility in generated images.
                                    </p>
                                    <div className="flex gap-2 flex-wrap">
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Typography</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Smart Detection</span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-xs font-bold">Auto Mode</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Benefits Section */}
                    <section className="py-24 bg-background">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl md:text-5xl font-black mb-4">
                                    Why Use AI for Blog Content?
                                </h2>
                                <p className="text-xl text-muted-foreground">
                                    Save time, improve consistency, and scale your content production.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                {[
                                    {
                                        title: "Save 5 to 10 Hours Per Week",
                                        description: "Eliminate manual research, writing, image creation, and formatting tasks. Focus on strategy and editing.",
                                        stat: "5-10 hrs"
                                    },
                                    {
                                        title: "Publish 3x More Content",
                                        description: "Consistent publishing schedule without burning out your team. Maintain quality while scaling output.",
                                        stat: "3x"
                                    },
                                    {
                                        title: "Export to 8 Platforms",
                                        description: "Clean HTML and Markdown exports to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, LinkedIn.",
                                        stat: "8"
                                    }
                                ].map((benefit, i) => (
                                    <div key={i} className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8 text-center hover:border-primary/30 transition-all">
                                        <div className="text-6xl font-black text-primary mb-4">
                                            {benefit.stat}
                                        </div>
                                        <h3 className="text-xl font-black mb-3">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-muted-foreground">
                                            {benefit.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-24 bg-linear-to-br from-primary/5 to-teal/5">
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">
                                Ready to Create Better Content?
                            </h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Join 5,000+ creators using Claude Sonnet 4.6 and FLUX AI to produce publish-ready blog content in 6 languages.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/signup?trial=true"
                                    className="inline-flex items-center justify-center h-14 px-8 font-bold rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors"
                                >
                                    Start $1 Trial (17 Credits) →
                                </Link>
                                <Link
                                    href="/pricing"
                                    className="inline-flex items-center justify-center h-14 px-8 font-bold rounded-xl border-2 border-border hover:border-primary transition-colors"
                                >
                                    View Pricing
                                </Link>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">
                                $1 for 7 days • 17 credits included • Lifetime access from $49 • 7-day refund guarantee
                            </p>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    )
}
