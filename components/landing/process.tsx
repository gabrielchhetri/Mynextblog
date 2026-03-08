"use client"

import { motion } from "framer-motion"
import { Search, PenTool, ImageIcon, FileDown, Lightbulb } from "lucide-react"

export function Process() {
    const steps = [
        {
            num: "01",
            title: "Choose topic, template & language",
            desc: "Enter your keyword, pick from 17 templates, choose from 6 languages, and set image count.",
            icon: Lightbulb,
            accent: "text-gold",
            iconBg: "bg-gold/10 border-gold/15",
        },
        {
            num: "02",
            title: "Claude Haiku researches in real time",
            desc: "Claude Haiku 4.5 searches the web and structures the latest information, statistics, and verified sources.",
            model: "Claude Haiku 4.5",
            icon: Search,
            accent: "text-teal",
            iconBg: "bg-teal/10 border-teal/15",
        },
        {
            num: "03",
            title: "Claude Sonnet writes with that context",
            desc: "Claude Sonnet 4.6 receives the research and writes a structured, SEO-optimized post with natural flow.",
            model: "Claude Sonnet 4.6",
            icon: PenTool,
            accent: "text-violet",
            iconBg: "bg-violet/10 border-violet/15",
        },
        {
            num: "04",
            title: "FLUX generates contextual images",
            desc: "Choose 1–3 images. FLUX AI generates custom illustrations matched to your post. Ideogram v2 auto-detects text needs.",
            model: "FLUX AI",
            icon: ImageIcon,
            accent: "text-sky",
            iconBg: "bg-sky/10 border-sky/15",
        },
        {
            num: "05",
            title: "Export clean HTML and publish",
            desc: "Review in the editor, regenerate sections for 2 credits, then export to WordPress, Ghost, Medium, or any CMS.",
            icon: FileDown,
            accent: "text-green",
            iconBg: "bg-green/10 border-green/15",
        },
    ]

    return (
        <section id="process" className="py-20 md:py-28 border-y border-white/6 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="text-center mb-16">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">How It Works</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-5 leading-[1.05] font-display">
                        Claude + FLUX. One pipeline.{" "}
                        <span className="text-violet">One click.</span>
                    </h2>
                    <p className="text-lg text-ink-soft leading-relaxed max-w-2xl mx-auto">
                        Three AI models chained in the correct order. Each does what it does best.
                    </p>
                </div>

                {/* Steps — vertical timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-[31px] top-4 bottom-4 w-px bg-linear-to-b from-violet/30 via-teal/20 to-transparent hidden md:block" />

                    <div className="space-y-10">
                        {steps.map((step, i) => {
                            const Icon = step.icon
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className="grid grid-cols-[auto_1fr] gap-6 items-start"
                                >
                                    {/* Icon circle */}
                                    <div className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border ${step.iconBg}`}>
                                        <Icon className={`h-7 w-7 ${step.accent}`} />
                                    </div>

                                    {/* Content */}
                                    <div className="pt-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-xs font-mono font-bold text-ink-faint">{step.num}</span>
                                            <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                                        </div>
                                        <p className="text-base text-ink-soft leading-relaxed max-w-xl mb-2">
                                            {step.desc}
                                        </p>
                                        {step.model && (
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/3 border border-white/6 text-xs font-semibold ${step.accent}`}>
                                                Powered by {step.model}
                                            </span>
                                        )}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
