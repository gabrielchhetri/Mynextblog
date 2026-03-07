"use client"

import { motion } from "framer-motion"
import { AlertCircle, Search, Image as ImageIcon, CreditCard, Ban } from "lucide-react"

const problems = [
    {
        icon: Ban,
        title: "It sounds AI-written",
        desc: "Jasper and Writesonic start with a blank prompt and generate generic filler. The output is recognisable from the first sentence. It ranks poorly, converts worse, and embarrasses your brand."
    },
    {
        icon: Search,
        title: "No real research",
        desc: "Most tools skip the research step entirely. You still have to open 10 tabs, take notes, summarise sources, and paste context in manually, defeating the purpose of AI automation."
    },
    {
        icon: ImageIcon,
        title: "No images, or bad ones",
        desc: "Stock photos are generic. Generating images separately means context-free results and extra steps. Most AI writing tools do not even try."
    },
    {
        icon: CreditCard,
        title: "$50–$100 every month",
        desc: "Jasper costs $125/month. Writesonic $99. Surfer SEO $89. You pay whether you publish 30 posts or 0. The subscriptions pile up. The anxiety compounds. The ROI is unclear."
    }
]

export function Problem() {
    return (
        <section className="py-24 md:py-32 bg-background relative overflow-hidden">
            {/* Background Mesh/Blobs for depth */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-125 h-125 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-125 h-125 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">The Problem</span>
                    <h2 className="text-3xl md:text-5xl lg:text-5xl font-black tracking-tighter mb-6 leading-[1.1]">
                        AI content tools promise a lot.<br />
                        <span className="text-muted-foreground/80">Most deliver generic output.</span>
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        You&apos;ve tried the alternatives. The output sounds like it was written by someone who read about your topic but never lived it. That&apos;s because it was: by a model with no real research, no context, and no pipeline.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-px bg-white/4 border border-white/6 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl">
                    {problems.map((problem, i) => {
                        const Icon = problem.icon
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/3 p-8 md:p-12 hover:bg-white/6 transition-colors flex flex-col items-center text-center"
                            >
                                <div className="mb-6 h-12 w-12 rounded-xl bg-surface-2 border border-white/6 flex items-center justify-center shadow-sm">
                                    <Icon className="h-6 w-6 text-primary" />
                                </div>
                                <h4 className="text-xl font-bold mb-3">{problem.title}</h4>
                                <p className="text-muted-foreground leading-relaxed">
                                    {problem.desc}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
