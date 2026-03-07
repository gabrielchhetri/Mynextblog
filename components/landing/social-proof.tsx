"use client"

import { motion } from "framer-motion"

export function SocialProof() {
    const stats = [
        { value: "5,000+", label: "Active Creators" },
        { value: "15,000+", label: "Posts Generated" },
        { value: "4.9/5", label: "Average Rating" },
    ]

    const quickStats = [
        { strong: "3 AI Models", rest: " in one pipeline" },
        { strong: "6 Languages", rest: " native quality" },
        { strong: "$0", rest: " monthly fees" },
    ]

    return (
        <section className="py-24 md:py-32 bg-white/2 border-y border-white/4 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Stat Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-3xl p-8 text-center hover:border-primary/30 hover:shadow-[0_0_30px_-8px] hover:shadow-primary/10 transition-all"
                        >
                            <div className="text-5xl font-black text-foreground mb-2 tabular-nums">
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Stats Bar */}
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                    {quickStats.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="inline-flex items-center gap-1.5 text-sm"
                        >
                            <span className="text-foreground font-black text-lg tabular-nums">{item.strong}</span>
                            <span className="text-muted-foreground font-medium">{item.rest}</span>
                            {i !== quickStats.length - 1 && (
                                <div className="hidden lg:block ml-6 h-4 w-px bg-border/40" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
