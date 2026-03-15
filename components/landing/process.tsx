"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Lightbulb, Search, PenTool, Rocket } from "lucide-react"
import type { ElementType } from "react"

interface Step {
    icon: ElementType
    title: string
    desc: string
    iconBg: string
    accent: string
}

export function Process() {
    const prefersReducedMotion = useReducedMotion()
    const [isDesktop, setIsDesktop] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)")
        setIsDesktop(mq.matches)
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
        mq.addEventListener("change", handler)
        return () => mq.removeEventListener("change", handler)
    }, [])

    const steps: Step[] = [
        {
            icon: Lightbulb,
            title: "Choose Your Topic",
            desc: "Enter your keyword, pick from 17 templates, and choose your language.",
            iconBg: "bg-gold/8",
            accent: "text-gold",
        },
        {
            icon: Search,
            title: "AI Researches Everything",
            desc: "Claude Haiku searches the web and structures verified sources in seconds.",
            iconBg: "bg-teal/8",
            accent: "text-teal",
        },
        {
            icon: PenTool,
            title: "Write With AI Precision",
            desc: "Claude Sonnet writes SEO-optimized content with natural flow and structure.",
            iconBg: "bg-violet/8",
            accent: "text-violet",
        },
        {
            icon: Rocket,
            title: "Publish Everywhere",
            desc: "Export to WordPress, Ghost, Medium, or any CMS with one click.",
            iconBg: "bg-sky/8",
            accent: "text-sky",
        },
    ]

    // 3D flip entrance on desktop, simple fade-up on mobile / reduced motion
    const use3D = isDesktop && !prefersReducedMotion

    return (
        <section id="how-it-works" className="py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-14">
                    <h2 className="font-display font-bold text-3xl md:text-[2.5rem] tracking-tight mb-3">
                        Launch your journey in four quick
                        <br />and simple steps
                    </h2>
                    <p className="text-ink-soft text-[15px] max-w-xl mx-auto">
                        Three AI models chained in the correct order. From keyword to publish-ready blog in minutes.
                    </p>
                </div>

                <div
                    className="grid sm:grid-cols-2 gap-5"
                    style={use3D ? { perspective: 800 } : undefined}
                >
                    {steps.map((step, i) => {
                        const Icon = step.icon
                        return (
                            <motion.div
                                key={i}
                                initial={
                                    use3D
                                        ? { opacity: 0, rotateY: -15, y: 20 }
                                        : { opacity: 0, y: 20 }
                                }
                                whileInView={
                                    use3D
                                        ? { opacity: 1, rotateY: 0, y: 0 }
                                        : { opacity: 1, y: 0 }
                                }
                                viewport={{ once: true }}
                                transition={{
                                    delay: i * 0.08,
                                    duration: 0.5,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                whileHover={
                                    prefersReducedMotion
                                        ? {}
                                        : {
                                              translateY: -4,
                                              boxShadow:
                                                  "0 20px 40px -12px rgba(20, 24, 39, 0.1), 0 4px 12px rgba(20, 24, 39, 0.04)",
                                          }
                                }
                                className="bg-white rounded-2xl border border-black/[0.06] p-7 shadow-sm transition-colors duration-200 cursor-default"
                                style={use3D ? { transformStyle: "preserve-3d" } : undefined}
                            >
                                <div className={`mb-4 h-12 w-12 rounded-xl ${step.iconBg} flex items-center justify-center`}>
                                    <Icon className={`h-5 w-5 ${step.accent}`} />
                                </div>
                                <h3 className="text-base font-bold mb-2">{step.title}</h3>
                                <p className="text-sm text-ink-muted leading-relaxed">{step.desc}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
