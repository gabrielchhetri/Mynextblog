"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Lightbulb, Search, PenTool, Rocket } from "lucide-react"
import type { ElementType } from "react"

interface Step {
    num: string
    icon: ElementType
    title: string
    desc: string
    accent: string
    accentBg: string
    accentBorder: string
}

const steps: Step[] = [
    {
        num: "01",
        icon: Lightbulb,
        title: "Choose Your Topic",
        desc: "Enter a keyword, pick a template, and choose your language.",
        accent: "text-gold",
        accentBg: "bg-gold/8",
        accentBorder: "group-hover:border-gold/20",
    },
    {
        num: "02",
        icon: Search,
        title: "AI Researches",
        desc: "Claude Haiku searches verified sources and structures findings instantly.",
        accent: "text-teal",
        accentBg: "bg-teal/8",
        accentBorder: "group-hover:border-teal/20",
    },
    {
        num: "03",
        icon: PenTool,
        title: "AI Writes",
        desc: "Claude Sonnet crafts SEO-optimized content with natural flow and structure.",
        accent: "text-violet",
        accentBg: "bg-violet/8",
        accentBorder: "group-hover:border-violet/20",
    },
    {
        num: "04",
        icon: Rocket,
        title: "Publish Everywhere",
        desc: "Export to WordPress, Ghost, Medium, or any CMS with one click.",
        accent: "text-sky",
        accentBg: "bg-sky/8",
        accentBorder: "group-hover:border-sky/20",
    },
]

export function Process() {
    const prefersReducedMotion = useReducedMotion()

    return (
        <section id="how-it-works" className="py-20 md:py-28 bg-bg relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet/[0.02] rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14 sm:mb-16"
                >
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight mb-4">
                        How It Works
                    </h2>
                    <p className="text-ink-muted text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed">
                        Your personal AI content pipeline — from topic to published post in four simple steps.
                    </p>
                </motion.div>

                {/* Connecting line — desktop only */}
                <div className="hidden lg:block absolute top-[calc(50%+60px)] left-1/2 -translate-x-1/2 w-[calc(100%-200px)] max-w-4xl">
                    <div className="h-px bg-gradient-to-r from-transparent via-violet/15 to-transparent" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {steps.map((step, i) => {
                        const Icon = step.icon
                        return (
                            <motion.div
                                key={step.num}
                                initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className={`group relative bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] ${step.accentBorder} p-6 hover:shadow-xl hover:shadow-black/[0.04] dark:hover:shadow-white/[0.02] hover:-translate-y-1 transition-all duration-300`}
                            >
                                {/* Step number */}
                                <span className="absolute top-5 right-5 text-3xl font-display font-extrabold text-ink/[0.04] group-hover:text-ink/[0.07] transition-colors duration-300">
                                    {step.num}
                                </span>

                                {/* Icon */}
                                <div className={`w-12 h-12 rounded-xl ${step.accentBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                                    <Icon className={`h-5.5 w-5.5 ${step.accent}`} />
                                </div>

                                {/* Content */}
                                <h3 className="text-base font-bold tracking-tight mb-2">{step.title}</h3>
                                <p className="text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
