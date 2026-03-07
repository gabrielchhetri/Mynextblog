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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="md:col-span-1"
        >
            <div className="group relative border border-white/6 bg-white/3 backdrop-blur-xl rounded-3xl overflow-hidden h-full transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_-8px] hover:shadow-primary/15">
                <div className="relative z-20 h-full p-8 flex flex-col items-center text-center">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/15 group-hover:shadow-[0_0_20px_-5px] group-hover:shadow-primary/20 transition-all duration-300">
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            {(() => {
                                const Icon = feature.icon
                                return <Icon className="h-7 w-7 text-primary" />
                            })()}
                        </motion.div>
                    </div>

                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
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
        <section id="features" className="py-24 md:py-32">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto mb-16 px-0 md:px-0">
                    <span className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4 block">Features</span>
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter leading-tight">
                        Everything a serious<br /><span className="text-muted-foreground/80">content operation needs.</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <FeatureCard key={i} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
