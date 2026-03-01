"use client"

import { motion } from "framer-motion"

const rows = [
    { feature: "AI Research Integration", ab: "Claude Haiku 4.5", jasper: "✗", writesonic: "✗", frase: "Partial" },
    { feature: "Writing Model Quality", ab: "Claude Sonnet 4.6", jasper: "GPT-4", writesonic: "GPT-3.5", frase: "GPT-3.5" },
    { feature: "AI Image Generation", ab: "FLUX AI (3 tiers)", jasper: "✗", writesonic: "✗", frase: "✗" },
    { feature: "Professional Templates", ab: "17 templates", jasper: "Basic", writesonic: "Basic", frase: "✗" },
    { feature: "Full On-Page SEO Audit", ab: "✓", jasper: "Partial", writesonic: "Partial", frase: "✓" },
    { feature: "Section-Level Regeneration", ab: "2 credits", jasper: "Full rewrite", writesonic: "Full rewrite", frase: "✗" },
    { feature: "Native Multilingual", ab: "6 languages", jasper: "✗", writesonic: "✗", frase: "✗" },
    { feature: "One-Time Lifetime Deal", ab: "✓", jasper: "✗", writesonic: "✗", frase: "✗" },
    { feature: "Monthly Price After Purchase", ab: "$0 forever", jasper: "$49–$125/mo", writesonic: "$19–$99/mo", frase: "$15–$115/mo" },
]

function StatusIndicator({ value, isMain }: { value: string, isMain?: boolean }) {
    if (value === "✓") return <span className="text-teal-600 font-bold text-xl leading-none drop-shadow-sm">✓</span>
    if (value === "✗") return <span className="text-red-500/80 text-xl leading-none font-medium">✕</span>
    if (value === "Partial") return <span className="text-amber-600 font-bold text-[13px] tracking-tight">Partial</span>
    if (value === "Basic") return <span className="text-muted-foreground/60 text-sm">Basic</span>
    return <span className={isMain ? "font-bold text-foreground" : "text-muted-foreground/60 text-sm"}>{value}</span>
}

export function ComparisonTable() {
    return (
        <section id="comparison" className="py-24 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <span className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4 block">How We Compare</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 leading-[1.05]">
                        The only complete pipeline<br /><span className="text-muted-foreground/80">in the market.</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Most AI writing tools skip research or use cheaper models. We combine Claude Haiku, Claude Sonnet, and FLUX AI in one pipeline.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b-2 border-border/20">
                                <th className="p-6 text-left text-xs font-black uppercase tracking-wider text-muted-foreground/50 w-1/4">Feature</th>
                                <th className="p-6 text-center bg-primary text-white relative">
                                    <div className="text-sm font-black uppercase tracking-wider">MyNextBlog</div>
                                </th>
                                <th className="p-6 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground/40">Jasper AI</th>
                                <th className="p-6 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground/40">Writesonic</th>
                                <th className="p-6 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground/40">Frase.io</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10">
                            {rows.map((row, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="group hover:bg-muted/30 transition-colors"
                                >
                                    <td className="p-6 text-sm font-semibold text-foreground">{row.feature}</td>
                                    <td className="p-6 text-center bg-primary/5 font-semibold">
                                        <StatusIndicator value={row.ab} isMain />
                                    </td>
                                    <td className="p-6 text-center">
                                        <StatusIndicator value={row.jasper} />
                                    </td>
                                    <td className="p-6 text-center">
                                        <StatusIndicator value={row.writesonic} />
                                    </td>
                                    <td className="p-6 text-center">
                                        <StatusIndicator value={row.frase} />
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-muted-foreground">
                        <span className="font-bold text-foreground">The difference is clear:</span> MyNextBlog is the only tool that combines research, writing, and images with native multilingual support, all for a one-time price.
                    </p>
                </div>
            </div>
        </section>
    )
}
