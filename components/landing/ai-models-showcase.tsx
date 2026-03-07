"use client"

import { motion } from "framer-motion"
import { PenTool, Image as ImageIcon, Search } from "lucide-react"

export function AIModelsShowcase() {
    const models = [
        {
            name: "Claude Sonnet 4.6",
            role: "Content Writing",
            desc: "Anthropic's flagship AI writes engaging, SEO-optimized blog posts with natural flow and perfect structure.",
            icon: PenTool,
            color: "border-primary/30",
            labelColor: "text-primary",
            bgColor: "bg-primary/5",
        },
        {
            name: "FLUX AI Images",
            role: "Image Generation",
            desc: "State-of-the-art image generation creates unique, relevant visuals for every post.",
            icon: ImageIcon,
            color: "border-purple-500/30",
            labelColor: "text-purple-500",
            bgColor: "bg-purple-500/5",
            badges: ["Schnell", "Dev", "Pro"],
        },
        {
            name: "Claude Haiku 4.5",
            role: "Research & SEO",
            desc: "Lightning-fast AI handles topic research, SEO optimization, and image prompts in seconds.",
            icon: Search,
            color: "border-teal-500/30",
            labelColor: "text-teal-500",
            bgColor: "bg-teal-500/5",
        },
    ]

    return (
        <section className="py-24 md:py-32 bg-white/2 border-y border-white/4">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">
                        AI Stack
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                        Powered by the Best AI Models
                    </h2>
                    <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto">
                        We chain together cutting-edge AI models, each doing what it does best
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {models.map((model, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className={`group bg-white/3 backdrop-blur-xl border border-white/6 rounded-3xl p-8 text-center hover:${model.color} hover:shadow-[0_0_30px_-8px] hover:shadow-primary/10 transition-all duration-300`}
                        >
                            {/* Icon */}
                            <div className={`mx-auto mb-6 h-20 w-20 rounded-2xl ${model.bgColor} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                                {(() => {
                                    const Icon = model.icon
                                    return <Icon className={`h-10 w-10 ${model.labelColor}`} />
                                })()}
                            </div>

                            <h3 className="text-xl font-black mb-2">{model.name}</h3>
                            <p className={`text-xs font-bold ${model.labelColor} mb-3`}>
                                {model.role}
                            </p>
                            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                                {model.desc}
                            </p>

                            {/* Tier badges */}
                            {model.badges && (
                                <div className="flex gap-1 justify-center flex-wrap mt-4">
                                    {model.badges.map((badge) => (
                                        <span
                                            key={badge}
                                            className="px-2 py-0.5 rounded-full bg-muted text-[10px] font-bold"
                                        >
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
