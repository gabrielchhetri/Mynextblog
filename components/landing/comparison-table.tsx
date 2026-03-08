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
    if (value === "✓") return <span className="text-teal font-bold text-xl leading-none">✓</span>
    if (value === "✗") return <span className="text-ink-faint text-xl leading-none">✕</span>
    if (value === "Partial") return <span className="text-gold font-bold text-[13px] tracking-tight">Partial</span>
    if (value === "Basic") return <span className="text-ink-muted text-sm">Basic</span>
    return <span className={isMain ? "font-bold text-ink" : "text-ink-muted text-sm"}>{value}</span>
}

export function ComparisonTable() {
    return (
        <section id="comparison" className="py-20 md:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">How We Compare</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 leading-[1.05] font-display">
                        The only complete pipeline<br /><span className="text-ink-muted">in the market.</span>
                    </h2>
                    <p className="text-base text-ink-soft max-w-2xl mx-auto">
                        Most AI writing tools skip research or use cheaper models. We combine Claude Haiku, Claude Sonnet, and FLUX AI in one pipeline.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto overflow-x-auto rounded-2xl border border-white/6">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-white/6">
                                <th className="p-5 text-left text-xs font-bold uppercase tracking-wider text-ink-muted w-1/4">Feature</th>
                                <th className="p-5 text-center bg-violet/15 relative">
                                    <div className="text-sm font-black uppercase tracking-wider text-violet">MyNextBlog</div>
                                </th>
                                <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-ink-faint">Jasper AI</th>
                                <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-ink-faint">Writesonic</th>
                                <th className="p-5 text-center text-xs font-bold uppercase tracking-wider text-ink-faint">Frase.io</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/4">
                            {rows.map((row, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="group hover:bg-white/2 transition-colors"
                                >
                                    <td className="p-5 text-sm font-semibold">{row.feature}</td>
                                    <td className="p-5 text-center bg-violet/5 font-semibold">
                                        <StatusIndicator value={row.ab} isMain />
                                    </td>
                                    <td className="p-5 text-center">
                                        <StatusIndicator value={row.jasper} />
                                    </td>
                                    <td className="p-5 text-center">
                                        <StatusIndicator value={row.writesonic} />
                                    </td>
                                    <td className="p-5 text-center">
                                        <StatusIndicator value={row.frase} />
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 text-center">
                    <p className="text-sm text-ink-muted">
                        <span className="font-bold text-ink">The difference is clear:</span> MyNextBlog is the only tool that combines research, writing, and images with native multilingual support, all for a one-time price.
                    </p>
                </div>
            </div>
        </section>
    )
}
