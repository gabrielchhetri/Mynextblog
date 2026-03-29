"use client"

import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { motion, useReducedMotion } from 'framer-motion'
import {
    Sparkles, Zap, Globe, Calendar, Users, BarChart,
    Image as ImageIcon, FileText, CheckCircle,
    Workflow, Lock, MessageSquare, Cpu, Palette, ArrowRight
} from 'lucide-react'
import Link from 'next/link'

const features = [
    {
        icon: Sparkles,
        category: "AI Generation",
        title: "Claude Sonnet 4.6 Powered",
        description: "Generate high-quality blog posts with Anthropic's latest Claude Sonnet 4.6. State-of-the-art AI that researches topics, creates outlines, and writes complete articles in minutes.",
        highlights: ["1000-1500 word articles", "SEO-optimized content", "Natural, engaging writing", "Multiple tone & style options"],
        accent: "violet",
    },
    {
        icon: Palette,
        category: "Smart Images",
        title: "Intelligent AI Image Generation",
        description: "FLUX AI-powered images that automatically adapt to your content. Smart detection adds text when needed or creates pure visuals for standard posts.",
        highlights: ["FLUX Schnell/Dev/Pro models", "Auto text detection (Ideogram v2)", "16:9 blog-optimized format", "Unique, relevant images"],
        accent: "gold",
    },
    {
        icon: Globe,
        category: "Multi-Platform",
        title: "8 Platform Integrations",
        description: "Publish to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn from one dashboard.",
        highlights: ["Native integrations", "One-click publishing", "Auto-formatting", "Simultaneous posting"],
        accent: "sky",
    },
    {
        icon: Cpu,
        category: "Smart Research",
        title: "AI-Powered Research",
        description: "Claude Haiku 4.5 analyzes trending topics, competitor content, and generates comprehensive outlines before writing begins.",
        highlights: ["Topic trend analysis", "Keyword research", "Competitor analysis", "SEO recommendations"],
        accent: "teal",
    },
    {
        icon: Zap,
        category: "SEO",
        title: "AI SEO Optimization",
        description: "Claude Haiku 4.5 generates optimized meta tags, descriptions, and suggests keywords to help you rank higher.",
        highlights: ["Auto meta descriptions", "Keyword suggestions", "Readability scoring", "Internal linking hints"],
        accent: "rose",
    },
    {
        icon: Workflow,
        category: "Automation",
        title: "Complete Workflow Automation",
        description: "From research to publishing, everything runs on autopilot. AI handles the entire content pipeline end-to-end.",
        highlights: ["Topic research (Claude Haiku)", "Content generation (Claude Sonnet)", "Image creation (FLUX AI)", "Auto-publishing"],
        accent: "indigo",
    },
    {
        icon: FileText,
        category: "Editor",
        title: "Rich Block Editor",
        description: "Intuitive editor with formatting tools, image upload, and real-time preview. Edit AI-generated content with precision.",
        highlights: ["WYSIWYG editing", "Markdown support", "Code blocks", "Table support"],
        accent: "violet",
    },
    {
        icon: MessageSquare,
        category: "Languages",
        title: "6-Language Support",
        description: "Create content in English, Spanish, Portuguese, French, German, and Hindi with native-quality AI writing.",
        highlights: ["Native language AI", "Localized content", "Per-post language selection", "Multilingual blogs"],
        accent: "teal",
    },
    {
        icon: Users,
        category: "Collaboration",
        title: "Team Workspaces",
        description: "Collaborate with your team. Assign roles, manage permissions, and streamline content approval workflows.",
        highlights: ["Multiple team members", "Role-based access", "Approval workflows", "Activity tracking"],
        accent: "sky",
    },
    {
        icon: BarChart,
        category: "Analytics",
        title: "Performance Tracking",
        description: "Monitor your content performance across platforms. Track published posts, engagement, and publishing history.",
        highlights: ["Publishing stats", "Platform analytics", "Content insights", "Export reports"],
        accent: "gold",
    },
    {
        icon: Calendar,
        category: "Scheduling",
        title: "Content Calendar",
        description: "Plan and schedule posts weeks in advance. Visualize your content pipeline and maintain consistent publishing.",
        highlights: ["Drag-and-drop scheduling", "Auto-publish timing", "Editorial calendar view", "Recurring posts"],
        accent: "rose",
    },
    {
        icon: Lock,
        category: "Security",
        title: "Enterprise Security",
        description: "Your content is safe with encrypted storage, secure API connections, and compliance with data protection standards.",
        highlights: ["End-to-end encryption", "Secure API connections", "Regular backups", "GDPR compliant"],
        accent: "indigo",
    },
]

const accentMap: Record<string, { bg: string; text: string; iconBg: string; border: string }> = {
    violet: { bg: "bg-violet/6", text: "text-violet", iconBg: "bg-violet/10", border: "hover:border-violet/25" },
    gold: { bg: "bg-gold/6", text: "text-gold", iconBg: "bg-gold/10", border: "hover:border-gold/25" },
    sky: { bg: "bg-sky/6", text: "text-sky", iconBg: "bg-sky/10", border: "hover:border-sky/25" },
    teal: { bg: "bg-teal/6", text: "text-teal", iconBg: "bg-teal/10", border: "hover:border-teal/25" },
    rose: { bg: "bg-rose/6", text: "text-rose", iconBg: "bg-rose/10", border: "hover:border-rose/25" },
    indigo: { bg: "bg-indigo/6", text: "text-indigo", iconBg: "bg-indigo/10", border: "hover:border-indigo/25" },
}

const platforms = [
    { name: "WordPress", color: "#21759B" },
    { name: "Ghost", color: "#15171A" },
    { name: "Medium", color: "#000000" },
    { name: "Webflow", color: "#4353FF" },
    { name: "Hashnode", color: "#2962FF" },
    { name: "Substack", color: "#FF6719" },
    { name: "Dev.to", color: "#0A0A0A" },
    { name: "LinkedIn", color: "#0A66C2" },
]

export default function FeaturesPage() {
    const prefersReducedMotion = useReducedMotion()
    const anim = (delay = 0) => prefersReducedMotion ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } }

    return (
        <div className="min-h-screen flex flex-col bg-bg">
            <Navbar />

            <main className="flex-1">
                {/* Hero Section */}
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
                            Powerful Features for{' '}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 to-indigo-300">Modern Bloggers</span>
                        </motion.h1>

                        <motion.p {...anim(0.1)} className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                            From Claude Sonnet 4.6 content generation to FLUX AI images, everything you need to automate your blogging workflow.
                        </motion.p>
                    </div>
                </section>

                {/* AI Models Highlight */}
                <section className="py-16 sm:py-20 bg-[#F4F0FF] dark:bg-[#12101E]">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-12">
                            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight mb-3">
                                Built on the Latest AI Technology
                            </h2>
                            <p className="text-ink-muted text-[15px] max-w-lg mx-auto">
                                We use the most advanced AI models for every step of content creation
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-5">
                            {[
                                { icon: Sparkles, name: "Claude Sonnet 4.6", role: "Content Generation", desc: "Anthropic's latest model writes engaging, SEO-optimized blog posts with natural flow and perfect structure.", gradient: "from-violet/10 to-violet/[0.02]", iconColor: "text-violet", iconBg: "bg-violet/12" },
                                { icon: Palette, name: "FLUX AI Models", role: "Image Generation", desc: "Tier-based image quality: FLUX Schnell (Starter), FLUX Dev (Pro), FLUX Pro (Agency). Auto-switches to Ideogram v2 for text.", gradient: "from-gold/10 to-gold/[0.02]", iconColor: "text-gold", iconBg: "bg-gold/12" },
                                { icon: Cpu, name: "Claude Haiku 4.5", role: "Research & SEO", desc: "Fast, efficient model handles topic research, image prompt generation, and SEO meta tag optimization.", gradient: "from-teal/10 to-teal/[0.02]", iconColor: "text-teal", iconBg: "bg-teal/12" },
                            ].map((model, i) => (
                                <motion.div key={model.name} {...anim(i * 0.05)} className={`bg-gradient-to-b ${model.gradient} rounded-2xl p-6 border border-black/[0.04] dark:border-white/[0.06] bg-white dark:bg-[#1A1A2E] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}>
                                    <div className={`w-12 h-12 rounded-xl ${model.iconBg} flex items-center justify-center mb-4`}>
                                        <model.icon className={`h-5.5 w-5.5 ${model.iconColor}`} />
                                    </div>
                                    <h3 className="text-lg font-bold tracking-tight mb-1">{model.name}</h3>
                                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-3">{model.role}</p>
                                    <p className="text-sm text-ink-soft leading-relaxed">{model.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-20 sm:py-28 bg-bg">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-14">
                            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                                Everything you need to{' '}
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet to-indigo">create & publish</span>
                            </h2>
                            <p className="text-ink-muted text-[15px] sm:text-base max-w-xl mx-auto">
                                A complete content creation platform powered by the best AI models available.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {features.map((feature, index) => {
                                const colors = accentMap[feature.accent]
                                return (
                                    <motion.div
                                        key={index}
                                        {...anim(index * 0.03)}
                                        className={`group bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-7 ${colors.border} hover:shadow-xl hover:shadow-black/[0.04] dark:hover:shadow-white/[0.02] hover:-translate-y-0.5 transition-all duration-300`}
                                    >
                                        <div className={`w-11 h-11 rounded-xl ${colors.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                                            <feature.icon className={`h-5 w-5 ${colors.text}`} />
                                        </div>

                                        <div className={`text-[11px] font-bold uppercase tracking-wider ${colors.text} mb-2`}>
                                            {feature.category}
                                        </div>

                                        <h3 className="text-base font-bold tracking-tight mb-2 group-hover:text-violet transition-colors">
                                            {feature.title}
                                        </h3>

                                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                                            {feature.description}
                                        </p>

                                        <ul className="space-y-2">
                                            {feature.highlights.map((highlight, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                                                    <CheckCircle className="h-3.5 w-3.5 text-teal shrink-0 mt-0.5" />
                                                    <span>{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Platform Integrations */}
                <section className="py-20 sm:py-24 bg-[#F4F0FF] dark:bg-[#12101E]">
                    <div className="max-w-6xl mx-auto px-6">
                        <motion.div {...anim()} className="text-center mb-14">
                            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                                Publish Everywhere, Instantly
                            </h2>
                            <p className="text-ink-muted text-[15px] sm:text-base max-w-lg mx-auto">
                                Native integrations with all major blogging platforms
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {platforms.map((platform, i) => (
                                <motion.div
                                    key={platform.name}
                                    {...anim(i * 0.04)}
                                    className="group bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] p-6 flex flex-col items-center justify-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div
                                        className="h-14 w-14 rounded-2xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
                                        style={{ backgroundColor: `${platform.color}15`, color: platform.color }}
                                    >
                                        <span className="font-extrabold text-xl">{platform.name.charAt(0)}</span>
                                    </div>
                                    <h3 className="font-semibold text-sm">{platform.name}</h3>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="px-4 sm:px-6 py-16 sm:py-20">
                    <motion.div {...anim()} className="max-w-4xl mx-auto rounded-[28px] bg-gradient-to-br from-[#F4F0FF] via-[#EDE8FF] to-[#F4F0FF] dark:from-[#16142A] dark:via-[#1A1830] dark:to-[#16142A] border border-violet/10 relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet/[0.08] blur-[100px] rounded-full pointer-events-none" />

                        <div className="py-16 sm:py-20 px-6 sm:px-8 text-center relative z-10">
                            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight mb-4 leading-[1.15]">
                                Ready to experience all features?
                            </h2>
                            <p className="text-ink-muted text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
                                Start your $1 trial and explore every feature with 17 credits. No risk.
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
