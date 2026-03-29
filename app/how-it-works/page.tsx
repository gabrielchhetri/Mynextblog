"use client"

import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, FileText, Zap, Download, CheckCircle, Cpu, Palette, Search, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Choose Topic, Template & Language",
        description: "Enter your keyword, select from 24 professional blog templates, choose your language from 6 options, and set image count. Claude Haiku 4.5 then researches your topic in real-time.",
        model: "Claude Haiku 4.5",
        features: ["24 blog templates", "6 native languages", "Real-time research"],
        accent: "gold",
    },
    {
        number: "02",
        icon: FileText,
        title: "Content Generation with Claude Sonnet",
        description: "Claude Sonnet 4.6, Anthropic's flagship model, writes your complete blog post natively in your selected language. SEO-optimized, engaging content with proper structure and natural flow.",
        model: "Claude Sonnet 4.6",
        features: ["1,000-2,500 words", "SEO optimized", "Native language writing"],
        accent: "violet",
    },
    {
        number: "03",
        icon: Palette,
        title: "Smart AI Image Generation",
        description: "Our intelligent system analyzes your content to determine the right model: FLUX AI for visual content or Ideogram v2 for text-heavy images. Tier-based quality automatically applied.",
        model: "FLUX AI or Ideogram v2",
        features: ["Auto text detection", "16:9 optimized", "Tier-based quality"],
        accent: "gold",
    },
    {
        number: "04",
        icon: Zap,
        title: "SEO Optimization & Metadata",
        description: "Claude Haiku 4.5 generates optimized meta titles, descriptions, and suggests keywords. Content is structured for maximum search engine visibility with heading hierarchy and readability scoring.",
        model: "Claude Haiku 4.5",
        features: ["Auto meta tags", "Keyword suggestions", "Readability optimization"],
        accent: "teal",
    },
    {
        number: "05",
        icon: Download,
        title: "Export & Publish Anywhere",
        description: "Review your post in the full editor. Not happy with a section? Regenerate just that part for 2 credits. Export clean HTML or publish directly to WordPress, Ghost, Medium, and 5 more platforms.",
        model: "Export System",
        features: ["8 platforms supported", "Section regeneration", "Clean HTML/Markdown"],
        accent: "sky",
    },
]

const accentColors: Record<string, { iconBg: string; iconColor: string; border: string }> = {
    gold: { iconBg: "bg-gold/12", iconColor: "text-gold", border: "border-gold/20" },
    violet: { iconBg: "bg-violet/12", iconColor: "text-violet", border: "border-violet/20" },
    teal: { iconBg: "bg-teal/12", iconColor: "text-teal", border: "border-teal/20" },
    sky: { iconBg: "bg-sky/12", iconColor: "text-sky", border: "border-sky/20" },
}

export default function HowItWorksPage() {
    const prefersReducedMotion = useReducedMotion()
    const anim = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } }

    return (
        <div className="min-h-screen flex flex-col bg-bg">
            <Navbar />

            <main className="flex-1">
                {/* Hero */}
                <section className="relative bg-gradient-to-br from-[#1A1A2E] via-[#1A1A2E]/95 to-[#1A1A2E]/90 text-white pt-32 pb-20 overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-10 w-72 h-72 bg-violet rounded-full blur-3xl" />
                        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl" />
                    </div>

                    <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
                        <motion.div {...anim()} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                            <Cpu className="h-3.5 w-3.5" />
                            <span className="text-xs font-bold tracking-wide">Powered by Claude 4.6 & FLUX AI</span>
                        </motion.div>

                        <motion.h1 {...anim(0.05)} className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-tight mb-6">
                            How MyNextBlog{' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 to-indigo-300">Works</span>
                        </motion.h1>

                        <motion.p {...anim(0.1)} className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                            From keyword to publish-ready content in under 2 minutes. Claude researches, Claude writes, FLUX illustrates. You publish.
                        </motion.p>
                    </div>
                </section>

                {/* Steps */}
                <section className="py-20 sm:py-28 bg-bg">
                    <div className="max-w-5xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-16">
                            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                                5 Steps to Publish-Ready Content
                            </h2>
                            <p className="text-ink-muted text-[15px] sm:text-base max-w-xl mx-auto">
                                No technical skills required. Choose your topic, template, and language. We handle the rest.
                            </p>
                        </motion.div>

                        <div className="space-y-6">
                            {steps.map((step, index) => {
                                const colors = accentColors[step.accent]
                                return (
                                    <motion.div
                                        key={index}
                                        {...anim(index * 0.05)}
                                        className="group bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-8 hover:shadow-xl hover:shadow-black/[0.04] dark:hover:shadow-white/[0.02] transition-all duration-300"
                                    >
                                        <div className="flex flex-col sm:flex-row gap-6">
                                            {/* Step number + icon */}
                                            <div className="flex items-start gap-4 sm:w-48 shrink-0">
                                                <span className="text-4xl font-display font-extrabold text-ink/[0.06] dark:text-white/[0.06] leading-none">
                                                    {step.number}
                                                </span>
                                                <div className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                                                    <step.icon className={`h-5.5 w-5.5 ${colors.iconColor}`} />
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1">
                                                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${colors.iconBg} ${colors.border} border mb-3`}>
                                                    <Cpu className={`h-3 w-3 ${colors.iconColor}`} />
                                                    <span className={`text-[11px] font-bold ${colors.iconColor}`}>{step.model}</span>
                                                </div>

                                                <h3 className="text-xl font-bold tracking-tight mb-2">{step.title}</h3>
                                                <p className="text-sm text-ink-muted leading-relaxed mb-4">{step.description}</p>

                                                <div className="flex flex-wrap gap-2">
                                                    {step.features.map((feature, i) => (
                                                        <span key={i} className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft bg-surface-2 dark:bg-white/[0.06] rounded-lg px-3 py-1.5">
                                                            <CheckCircle className="h-3 w-3 text-teal" />
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* AI Models Showcase */}
                <section className="py-20 sm:py-24 bg-[#F4F0FF] dark:bg-[#12101E]">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-14">
                            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                                The AI Behind Your Content
                            </h2>
                            <p className="text-ink-muted text-[15px] sm:text-base max-w-lg mx-auto">
                                We use the best AI models for each specific task
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-5">
                            {[
                                { icon: Sparkles, name: "Claude Sonnet 4.6", role: "Content Writing", desc: "Anthropic's flagship model. The best combination of speed and intelligence for long-form content generation in 6 native languages.", tags: ["Extended Thinking", "200K Context", "Fast"], accent: "violet" },
                                { icon: Palette, name: "FLUX AI Suite", role: "Image Generation", desc: "State-of-the-art image models from Black Forest Labs. Tier-based quality: Schnell, Dev, Pro. Contextual images matched to your content.", tags: ["1-10s Generation", "16:9 Optimized", "WebP"], accent: "gold" },
                                { icon: Cpu, name: "Claude Haiku 4.5", role: "Research & SEO", desc: "Ultra-fast model for real-time topic research, SEO meta generation, and keyword analysis. Researches natively in your selected language.", tags: ["Fastest", "Cost-Effective", "200K Context"], accent: "teal" },
                                { icon: FileText, name: "Ideogram v2", role: "Text in Images", desc: "Specialized model for generating images with readable text. Auto-selected for lists, quotes, and statistics.", tags: ["Typography", "Smart Detection", "Auto Mode"], accent: "sky" },
                            ].map((model, i) => {
                                const colors = accentColors[model.accent]
                                return (
                                    <motion.div key={model.name} {...anim(i * 0.05)} className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-7 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className={`w-11 h-11 rounded-xl ${colors.iconBg} flex items-center justify-center shrink-0`}>
                                                <model.icon className={`h-5 w-5 ${colors.iconColor}`} />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold tracking-tight">{model.name}</h3>
                                                <p className={`text-[11px] font-bold uppercase tracking-wider ${colors.iconColor}`}>{model.role}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-ink-muted leading-relaxed mb-4">{model.desc}</p>
                                        <div className="flex gap-2 flex-wrap">
                                            {model.tags.map((tag) => (
                                                <span key={tag} className={`px-2.5 py-1 rounded-lg ${colors.iconBg} text-[11px] font-semibold ${colors.iconColor}`}>{tag}</span>
                                            ))}
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <section className="py-20 sm:py-24 bg-bg">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-14">
                            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                                Why Use AI for Blog Content?
                            </h2>
                            <p className="text-ink-muted text-[15px] sm:text-base max-w-lg mx-auto">
                                Save time, improve consistency, and scale your content production.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-5">
                            {[
                                { stat: "5-10 hrs", title: "Save 5 to 10 Hours Per Week", desc: "Eliminate manual research, writing, image creation, and formatting tasks.", accent: "violet" },
                                { stat: "3x", title: "Publish 3x More Content", desc: "Consistent publishing schedule without burning out. Maintain quality while scaling.", accent: "teal" },
                                { stat: "8", title: "Export to 8 Platforms", desc: "Clean HTML and Markdown exports to WordPress, Ghost, Medium, Webflow, and more.", accent: "gold" },
                            ].map((benefit, i) => (
                                <motion.div key={i} {...anim(i * 0.05)} className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-7 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                                    <div className="text-5xl font-display font-extrabold text-violet mb-3">{benefit.stat}</div>
                                    <h3 className="text-base font-bold tracking-tight mb-2">{benefit.title}</h3>
                                    <p className="text-sm text-ink-muted leading-relaxed">{benefit.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-4 sm:px-6 py-16 sm:py-20">
                    <motion.div {...anim()} className="max-w-4xl mx-auto rounded-[28px] bg-gradient-to-br from-[#F4F0FF] via-[#EDE8FF] to-[#F4F0FF] dark:from-[#16142A] dark:via-[#1A1830] dark:to-[#16142A] border border-violet/10 relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet/[0.08] blur-[100px] rounded-full pointer-events-none" />

                        <div className="py-16 sm:py-20 px-6 sm:px-8 text-center relative z-10">
                            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight mb-4 leading-[1.15]">
                                Ready to create better content?
                            </h2>
                            <p className="text-ink-muted text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
                                Join 5,000+ creators using Claude Sonnet 4.6 and FLUX AI to produce publish-ready blog content in 6 languages.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Link href="/signup?trial=true" className="inline-flex items-center justify-center h-12 px-8 rounded-full font-semibold text-[15px] bg-ink text-white hover:bg-ink/90 shadow-md shadow-ink/10 transition-all duration-200 active:scale-[0.97] btn-shimmer dark-btn">
                                    Start $1 Trial <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                                <Link href="/pricing" className="inline-flex items-center justify-center h-12 px-6 rounded-full font-semibold text-[15px] text-ink border border-ink/15 bg-white/80 hover:bg-white dark:bg-white/10 dark:hover:bg-white/15 dark:text-white dark:border-white/15 transition-all duration-200">
                                    View Pricing
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
