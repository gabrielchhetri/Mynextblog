"use client"

import { motion } from "framer-motion"

export function SocialProof() {
    const stats = [
        { value: "5,000+", label: "Active Creators", accent: "text-violet" },
        { value: "15,000+", label: "Posts Generated", accent: "text-teal" },
        { value: "4.9/5", label: "Average Rating", accent: "text-gold" },
    ]

    const quickStats = [
        { strong: "3 AI Models", rest: "in one pipeline" },
        { strong: "6 Languages", rest: "native quality" },
        { strong: "$0", rest: "monthly fees" },
    ]

    return (
        <section className="py-20 md:py-28 border-y border-white/6 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Stat Cards */}
                <div className="grid md:grid-cols-3 gap-5 mb-12">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/2 border border-white/6 rounded-2xl p-8 text-center hover:border-violet/20 transition-colors"
                        >
                            <div className={`text-5xl font-black mb-1.5 tabular-nums ${stat.accent}`}>
                                {stat.value}
                            </div>
                            <div className="text-sm text-ink-muted font-medium uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Stats Bar */}
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                    {quickStats.map((item, i) => (
                        <div key={i} className="inline-flex items-center gap-1.5 text-sm">
                            <span className="text-ink font-bold tabular-nums">{item.strong}</span>
                            <span className="text-ink-muted">{item.rest}</span>
                            {i !== quickStats.length - 1 && (
                                <div className="hidden lg:block ml-6 h-4 w-px bg-white/6" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
