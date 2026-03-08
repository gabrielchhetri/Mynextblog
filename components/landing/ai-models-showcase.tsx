"use client"

import { motion } from "framer-motion"
import { PenTool, Image as ImageIcon, Search } from "lucide-react"
import type { ElementType } from "react"

interface ModelCard {
    name: string
    role: string
    desc: string
    icon: ElementType
    accent: string
    iconBg: string
    badges?: string[]
}

export function AIModelsShowcase() {
    const models: ModelCard[] = [
        {
            name: "Claude Sonnet 4.6",
            role: "Content Writing",
            desc: "Anthropic's flagship model writes engaging, SEO-optimized posts with natural flow and perfect structure.",
            icon: PenTool,
            accent: "text-violet",
            iconBg: "bg-violet/10 border-violet/15",
        },
        {
            name: "FLUX AI Images",
            role: "Image Generation",
            desc: "State-of-the-art image generation creates unique, contextual visuals for every post.",
            icon: ImageIcon,
            accent: "text-gold",
            iconBg: "bg-gold/10 border-gold/15",
            badges: ["Schnell", "Dev", "Pro"],
        },
        {
            name: "Claude Haiku 4.5",
            role: "Research & SEO",
            desc: "Lightning-fast research agent handles topic analysis, source discovery, and SEO in seconds.",
            icon: Search,
            accent: "text-teal",
            iconBg: "bg-teal/10 border-teal/15",
        },
    ]

    return (
        <section className="py-20 md:py-28 border-b border-white/6">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">AI Stack</span>
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight font-display">
                        Powered by the Best AI Models
                    </h2>
                    <p className="text-lg text-ink-soft max-w-2xl mx-auto">
                        Three cutting-edge AI models chained together — each doing what it does best.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-5">
                    {models.map((model, i) => {
                        const Icon = model.icon
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-white/2 border border-white/6 rounded-2xl p-8 text-center hover:border-violet/20 transition-all"
                            >
                                <div className={`mx-auto mb-5 h-14 w-14 rounded-xl border ${model.iconBg} flex items-center justify-center`}>
                                    <Icon className={`h-7 w-7 ${model.accent}`} />
                                </div>

                                <h3 className="text-lg font-bold mb-1">{model.name}</h3>
                                <p className={`text-xs font-semibold ${model.accent} mb-3 uppercase tracking-wider`}>{model.role}</p>
                                <p className="text-sm text-ink-muted leading-relaxed">{model.desc}</p>

                                {model.badges && (
                                    <div className="flex gap-1.5 justify-center flex-wrap mt-4">
                                        {model.badges.map((badge) => (
                                            <span key={badge} className="px-2.5 py-0.5 rounded-full bg-white/4 border border-white/6 text-[10px] font-semibold text-ink-soft">
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
