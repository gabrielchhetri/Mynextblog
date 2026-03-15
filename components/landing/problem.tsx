"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Search, PenTool, Image as ImageIcon, Rocket } from "lucide-react"
import type { ElementType } from "react"

const badges: { label: string; sub: string; position: string; delay: number; icon: ElementType; iconColor: string }[] = [
    { label: "AI Research", sub: "Claude Haiku", position: "top-0 left-0 md:-left-4", delay: 0, icon: Search, iconColor: "text-teal" },
    { label: "Content Writing", sub: "Claude Sonnet", position: "top-4 right-0 md:-right-4", delay: 0.3, icon: PenTool, iconColor: "text-violet" },
    { label: "Image Gen", sub: "FLUX AI", position: "bottom-24 -left-2 md:-left-8", delay: 0.6, icon: ImageIcon, iconColor: "text-gold" },
    { label: "Publishing", sub: "8 Platforms", position: "bottom-16 -right-2 md:-right-4", delay: 0.9, icon: Rocket, iconColor: "text-sky" },
]

export function Problem() {
    return (
        <section className="py-20 md:py-28 bg-surface-2/40">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative w-full max-w-lg"
                    >
                        {/* Floating badges */}
                        {badges.map((badge) => {
                            const Icon = badge.icon
                            return (
                                <motion.div
                                    key={badge.label}
                                    animate={{ y: [-4, 4, -4] }}
                                    transition={{ duration: 3 + badge.delay, repeat: Infinity, ease: "easeInOut" }}
                                    className={`absolute z-10 bg-white rounded-xl border border-black/[0.06] shadow-md px-3.5 py-2 flex items-center gap-2 motion-safe:animate-float ${badge.position}`}
                                >
                                    <div className="w-8 h-8 rounded-lg bg-surface-2 flex items-center justify-center">
                                        <Icon className={`w-4 h-4 ${badge.iconColor}`} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-ink leading-tight">{badge.label}</p>
                                        <p className="text-[10px] text-ink-muted">{badge.sub}</p>
                                    </div>
                                </motion.div>
                            )
                        })}

                        {/* Center mascot */}
                        <div className="flex justify-center py-12">
                            <div className="relative">
                                <Image
                                    src="/landing/mascot-hero.webp"
                                    alt="MyNextBlog AI pipeline visualization"
                                    width={320}
                                    height={420}
                                    className="relative z-[1]"
                                />
                                {/* Contact shadow */}
                                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[55%] h-5 rounded-[50%] bg-black/8 blur-lg z-0" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
