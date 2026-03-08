"use client"

import type { ElementType } from "react"
import { motion } from "framer-motion"
import {
    Search,
    PenTool,
    Image as ImageIcon,
    BarChart3,
    RotateCcw,
    CreditCard,
    Globe,
    LayoutDashboard,
    History,
    FileText,
    Zap,
    Layers
} from "lucide-react"

interface FeatureItem {
    icon: ElementType
    title: string
    desc: string
}

function FeatureCard({ feature, index }: { feature: FeatureItem, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
        >
            <div className="group border border-white/6 bg-white/2 rounded-2xl overflow-hidden h-full transition-colors hover:border-violet/20">
                <div className="h-full p-7 flex flex-col">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-violet/10 border border-violet/15">
                        {(() => {
                            const Icon = feature.icon
                            return <Icon className="h-5 w-5 text-violet" />
                        })()}
                    </div>

                    <h3 className="text-base font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{feature.desc}</p>
                </div>
            </div>
        </motion.div>
    )
}

export function Features() {
    const features = [
        {
            icon: Search,
            title: "Claude Haiku Research",
            desc: "Every post starts with lightning-fast research using Claude Haiku 4.5. Real-time web access, fact verification, and source discovery, all before writing begins. No hallucinations, no fabricated stats."
        },
        {
            icon: PenTool,
            title: "Claude Sonnet 4.6 Writing",
            desc: "Anthropic's flagship model writes every post. Not GPT, not a cheaper alternative. Pure Claude Sonnet 4.6 for nuanced, human-quality long-form content that reads like a person wrote it."
        },
        {
            icon: ImageIcon,
            title: "FLUX AI Image Generation",
            desc: "Tier-based image quality: FLUX Schnell (Starter), FLUX Dev (Pro), FLUX Pro (Agency). Automatic Ideogram v2 detection for text-heavy images. Contextually matched visuals embedded directly. No stock photos."
        },
        {
            icon: FileText,
            title: "17 Professional Templates",
            desc: "Choose from How-To Guides, Listicles, Case Studies, Product Reviews, Ultimate Guides, and 12 more templates. Each template structures your content for maximum engagement and SEO impact."
        },
        {
            icon: BarChart3,
            title: "Full On-Page SEO Audit",
            desc: "Every post includes comprehensive SEO analysis: meta title, meta description, heading structure, keyword density, readability score, and prioritized improvement suggestions powered by Claude Haiku."
        },
        {
            icon: RotateCcw,
            title: "Section-Level Regeneration",
            desc: "Not happy with just the introduction? Regenerate it for 2 credits without touching the rest of the post. Surgical editing without starting from scratch. Saves time and credits."
        },
        {
            icon: CreditCard,
            title: "Transparent Credit Pricing",
            desc: "Full post with 1 image: 14 credits. With 2 images: 17 credits. With 3 images: 20 credits. You control exactly what you generate and spend. No hidden fees, no subscription anxiety, no wasted capacity."
        },
        {
            icon: Globe,
            title: "6 Native Languages",
            desc: "English, Spanish, French, German, Portuguese (Brazil), and Hindi, all at the same credit cost. Claude researches in your language, writes in your language. Not translated, not adapted. Native from the first word."
        },
        {
            icon: LayoutDashboard,
            title: "Multi-Workspace Support",
            desc: "Manage separate blogs, clients, or language markets in isolated workspaces. Each workspace has its own language default, post history, generation settings, and platform connections."
        },
        {
            icon: History,
            title: "Credit Transaction Log",
            desc: "Every credit deducted is logged with action type (research, writing, image), language, timestamp, and remaining balance. Full transparency into what you spent and what you got for it."
        },
        {
            icon: Zap,
            title: "Hot Topics API",
            desc: "Get 4 trending blog topics in your language powered by Claude's real-time analysis. Never run out of content ideas. Perfect for planning your content calendar weeks in advance."
        },
        {
            icon: Layers,
            title: "8 Platform Publishing",
            desc: "Export clean HTML and Markdown to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn. One-click publishing integrations coming Q2 2026."
        }
    ]

    return (
        <section id="features" className="py-20 md:py-28">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Features</span>
                    <h2 className="text-3xl md:text-5xl font-black mb-5 tracking-tighter leading-tight font-display">
                        Everything a serious{" "}
                        <span className="text-ink-muted">content operation needs.</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    {features.map((feature, i) => (
                        <FeatureCard key={i} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
