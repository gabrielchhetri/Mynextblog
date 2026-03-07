"use client"

import { motion } from "framer-motion"
import { Cpu, Layers, Zap, Hexagon, Component, Box, Star, Users, FileText } from "lucide-react"

export function Logos() {
    const logos = [
        { name: "TechCrunch", icon: Hexagon },
        { name: "The Verge", icon: Zap },
        { name: "Medium", icon: Layers },
        { name: "Wired", icon: Cpu },
        { name: "Substack", icon: Box },
        { name: "IndieHackers", icon: Component },
    ]

    // Duplicate for infinite scroll
    const scrollingLogos = [...logos, ...logos, ...logos, ...logos]

    const stats = [
        { label: "Happy Users", value: "40,000+", icon: Users },
        { label: "Average Rating", value: "4.9", icon: Star, suffix: "★" },
        { label: "Articles Generated", value: "1M+", icon: FileText },
    ]

    return (
        <section className="py-10 border-y border-white/4 bg-white/2 overflow-hidden">
            {/* Stats Bar */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="container mx-auto px-6 mb-8"
            >
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3 text-center"
                        >
                            <div className="p-2 rounded-lg bg-primary/10">
                                <stat.icon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="text-left">
                                <div className="text-2xl font-bold">
                                    {stat.value}
                                    {stat.suffix && <span className="text-gold">{stat.suffix}</span>}
                                </div>
                                <div className="text-xs text-muted-foreground">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <div className="container mx-auto px-6 mb-8 text-center">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Trusted by industry leaders</p>
            </div>
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
                    {scrollingLogos.map((logo, i) => (
                        <div key={i} className="flex items-center gap-3 text-muted-foreground/60 font-medium text-xl hover:text-foreground transition-colors cursor-default">
                            <logo.icon className="h-8 w-8" />
                            {logo.name}
                        </div>
                    ))}
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 px-8">
                    {scrollingLogos.map((logo, i) => (
                        <div key={`${i}-2`} className="flex items-center gap-3 text-muted-foreground/60 font-medium text-xl hover:text-foreground transition-colors cursor-default">
                            <logo.icon className="h-8 w-8" />
                            {logo.name}
                        </div>
                    ))}
                </div>
                <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-background to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-background to-transparent z-10" />
            </div>
        </section>
    )
}
