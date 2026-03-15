"use client"

import { motion } from "framer-motion"
import { TrendingUp, CreditCard } from "lucide-react"

export function SocialProof() {
    return (
        <section className="py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    {/* Left - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display font-bold text-3xl md:text-[2.75rem] leading-[1.15] tracking-tight text-ink mb-5">
                            Make Better Content
                            <br />Decisions That Help
                            <br />You Grow
                        </h2>
                        <p className="text-ink-soft text-[15px] leading-relaxed mb-8 max-w-md">
                            Manage all your content channels, track performance, and create with AI — all from a single platform.
                        </p>

                        <button className="h-11 px-7 rounded-full font-semibold text-sm bg-ink hover:bg-ink/90 text-white shadow-sm transition-colors duration-200 cursor-pointer inline-flex items-center gap-2">
                            Get Started
                            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                                <TrendingUp className="w-3 h-3 text-white" />
                            </span>
                        </button>
                    </motion.div>

                    {/* Right - Stats cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        <div className="bg-white rounded-2xl border border-black/[0.06] p-5">
                            <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">Active Users</p>
                            <div className="flex items-baseline gap-2 mb-3">
                                <span className="text-2xl font-bold text-ink">5,000+</span>
                                <span className="text-xs text-teal font-semibold">Creators</span>
                            </div>
                            <div className="flex items-end gap-1 h-10">
                                {[40, 55, 35, 65, 50, 80, 70, 90, 75, 95].map((h, i) => (
                                    <div key={i} className="flex-1 bg-violet/10 rounded-sm" style={{ height: `${h}%` }} />
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-black/[0.06] p-5">
                            <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">Posts Generated</p>
                            <div className="flex items-baseline gap-2 mb-3">
                                <span className="text-2xl font-bold text-ink">15,000+</span>
                                <span className="text-xs text-teal font-semibold">This Year</span>
                            </div>
                            <div className="flex items-end gap-1 h-10">
                                {[30, 45, 60, 40, 70, 55, 85, 65, 90, 80].map((h, i) => (
                                    <div key={i} className="flex-1 bg-teal/10 rounded-sm" style={{ height: `${h}%` }} />
                                ))}
                            </div>
                        </div>

                        <div className="col-span-2 bg-surface-2/60 rounded-2xl p-5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                                    <CreditCard className="w-5 h-5 text-violet" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-ink">$0 Monthly Fees</p>
                                    <p className="text-xs text-ink-muted">Lifetime deal from $39</p>
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-teal">4.9/5</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
