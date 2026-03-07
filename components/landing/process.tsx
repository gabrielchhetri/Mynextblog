"use client"

import { motion } from "framer-motion"
import { Search, PenTool, ImageIcon, FileDown, Lightbulb } from "lucide-react"

export function Process() {
    const steps = [
        {
            num: "01",
            title: "Choose topic, template, and language",
            desc: "Enter your keyword, select from 17 professional blog templates (How-To, Listicle, Case Study, etc.), choose your language from 6 options, and set image count. That's all MyNextBlog needs to start.",
            icon: Lightbulb,
        },
        {
            num: "02",
            title: "Claude Haiku researches in real time",
            desc: "Claude Haiku 4.5 searches the web and structures the latest information, statistics, and verified sources for your keyword. Your draft starts from a foundation of real knowledge, not pattern matching.",
            model: "Powered by Claude Haiku 4.5",
            icon: Search,
        },
        {
            num: "03",
            title: "Claude Sonnet writes with that context",
            desc: "Claude Sonnet 4.6 receives the research and writes a 1,000 to 1,500 word post with proper structure, accurate facts, natural flow, and full on-page SEO.",
            model: "Powered by Claude Sonnet 4.6",
            icon: PenTool,
        },
        {
            num: "04",
            title: "FLUX generates contextual images",
            desc: "Choose 1, 2, or 3 images. FLUX AI generates custom illustrations matched to your post topic. Ideogram v2 auto-detects when text is needed. Embedded directly, ready to publish.",
            model: "Powered by FLUX AI",
            icon: ImageIcon,
        },
        {
            num: "05",
            title: "Export clean HTML and publish anywhere",
            desc: "Review your post in the full editor. Not happy? Regenerate just that section for 2 credits. Happy? Export clean HTML or Markdown and paste into WordPress, Ghost, Medium, or any CMS.",
            icon: FileDown,
        }
    ]

    return (
        <section id="process" className="py-24 md:py-32 bg-white/2 border-y border-white/4 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">
                        How It Works
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-[1.05]">
                        Claude + FLUX. One pipeline.{" "}
                        <span className="text-primary italic">One click.</span>
                    </h2>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        MyNextBlog chains together best-in-class AI models in the correct order. Each model does what it does best.
                    </p>
                </div>

                {/* Steps */}
                <div className="space-y-16">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className={`grid lg:grid-cols-[auto_1fr] gap-8 items-start`}
                        >
                            {/* Step Number + Icon */}
                            <div className="flex items-center gap-6">
                                <div className="text-sm font-black text-primary font-mono opacity-50 w-8">
                                    {step.num}
                                </div>
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm shadow-[0_0_15px_-3px] shadow-primary/15">
                                    {(() => {
                                        const Icon = step.icon
                                        return <Icon className="h-7 w-7 text-primary" />
                                    })()}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="space-y-3">
                                <h3 className="text-2xl font-black tracking-tight">{step.title}</h3>
                                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                    {step.desc}
                                </p>
                                {step.model && (
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm text-xs font-bold uppercase tracking-widest text-primary">
                                        {step.model}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
