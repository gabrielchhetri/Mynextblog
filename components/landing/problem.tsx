"use client"

import { motion } from "framer-motion"
import { Ban, Search, Image as ImageIcon, CreditCard } from "lucide-react"

const problems = [
    {
        icon: Ban,
        title: "It sounds AI-written",
        desc: "Jasper and Writesonic start with a blank prompt and generate generic filler. The output is recognisable from the first sentence. It ranks poorly and converts worse.",
        accent: "text-rose",
        bg: "bg-rose/8",
    },
    {
        icon: Search,
        title: "No real research",
        desc: "Most tools skip research entirely. You still open 10 tabs, take notes, and paste context manually — defeating the purpose of AI automation.",
        accent: "text-gold",
        bg: "bg-gold/8",
    },
    {
        icon: ImageIcon,
        title: "No images, or bad ones",
        desc: "Stock photos are generic. Generating images separately means context-free results and extra steps. Most AI writing tools don't even try.",
        accent: "text-sky",
        bg: "bg-sky/8",
    },
    {
        icon: CreditCard,
        title: "$50–$100 every month",
        desc: "Jasper costs $125/month. Writesonic $99. Surfer $89. You pay whether you publish 30 posts or 0. The subscriptions pile up.",
        accent: "text-violet",
        bg: "bg-violet/8",
    },
]

export function Problem() {
    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-125 h-125 bg-violet/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-rose/60 mb-3 block">The Problem</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-5 leading-[1.08] font-display">
                        AI content tools promise a lot.{" "}
                        <span className="text-ink-muted">Most deliver generic output.</span>
                    </h2>
                    <p className="text-lg text-ink-soft leading-relaxed max-w-2xl mx-auto">
                        You&apos;ve tried the alternatives. The output sounds like it was written by a model with no research, no context, and no pipeline.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {problems.map((problem, i) => {
                        const Icon = problem.icon
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-white/2 border border-white/6 rounded-2xl p-7 hover:border-white/10 transition-colors"
                            >
                                <div className={`mb-4 h-10 w-10 rounded-lg ${problem.bg} flex items-center justify-center`}>
                                    <Icon className={`h-5 w-5 ${problem.accent}`} />
                                </div>
                                <h4 className="text-lg font-bold mb-2">{problem.title}</h4>
                                <p className="text-sm text-ink-muted leading-relaxed">{problem.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
