"use client"

import { motion } from "framer-motion"
import { Check, X, Crown } from "lucide-react"

type CellValue = boolean | string

interface ComparisonRow {
    feature: string
    myNextBlog: CellValue
    jasper: CellValue
    copyAi: CellValue
    writesonic: CellValue
}

const rows: ComparisonRow[] = [
    { feature: "AI Writing Model", myNextBlog: "Claude Sonnet 4.6", jasper: "GPT-4 / Custom", copyAi: "GPT-4", writesonic: "GPT-4" },
    { feature: "AI Research Step", myNextBlog: true, jasper: false, copyAi: false, writesonic: false },
    { feature: "Image Generation", myNextBlog: "FLUX AI + Ideogram", jasper: "Basic built-in", copyAi: false, writesonic: "Basic built-in" },
    { feature: "Multi-platform Publishing", myNextBlog: "8 platforms", jasper: false, copyAi: false, writesonic: "WordPress only" },
    { feature: "Native Multilingual", myNextBlog: "6 languages", jasper: "30+ (translated)", copyAi: "25+ (translated)", writesonic: "25+ (translated)" },
    { feature: "Built-in SEO Audit", myNextBlog: true, jasper: "SurferSEO add-on", copyAi: false, writesonic: "Basic" },
    { feature: "Brand Voice Profiles", myNextBlog: "Up to 10", jasper: "1 per project", copyAi: "3 brand voices", writesonic: false },
    { feature: "Bulk Generation", myNextBlog: "Up to 25 posts", jasper: false, copyAi: false, writesonic: "Basic batch" },
    { feature: "Section Regeneration", myNextBlog: true, jasper: false, copyAi: false, writesonic: false },
    { feature: "Blog Templates", myNextBlog: "24 templates", jasper: "50+", copyAi: "90+", writesonic: "70+" },
    { feature: "Max Content Length", myNextBlog: "~2,500 words", jasper: "~3,000 words", copyAi: "~2,000 words", writesonic: "~3,000 words" },
    { feature: "Pricing Model", myNextBlog: "One-time from $39", jasper: "From $39/mo", copyAi: "From $29/mo", writesonic: "From $39/mo" },
    { feature: "Free Trial", myNextBlog: "$1 trial (17 credits)", jasper: "7-day free trial", copyAi: "Free tier (limited)", writesonic: "Free tier (limited)" },
]

function CellContent({ value, highlight }: { value: CellValue; highlight?: boolean }) {
    if (value === true) {
        return (
            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${highlight ? "bg-green/12" : "bg-green/8"}`}>
                <Check className="h-3.5 w-3.5 text-green" />
            </span>
        )
    }
    if (value === false) {
        return (
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-rose/6">
                <X className="h-3.5 w-3.5 text-rose/50" />
            </span>
        )
    }
    return <span className={`text-sm ${highlight ? "font-semibold text-ink" : "text-ink-soft"}`}>{value}</span>
}

export function ComparisonTable() {
    return (
        <section className="py-20 md:py-28 bg-bg">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight mb-4">
                        How we{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet to-indigo">compare</span>
                    </h2>
                    <p className="text-ink-soft text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed">
                        See why creators choose a one-time deal over monthly subscriptions.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="overflow-x-auto rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1A1A2E] shadow-lg shadow-black/[0.03]"
                >
                    <table className="w-full min-w-[700px]">
                        <thead>
                            <tr className="border-b border-black/[0.06] dark:border-white/[0.08]">
                                <th className="text-left px-5 py-4 text-xs font-semibold text-ink-muted uppercase tracking-wider w-[180px]">
                                    Feature
                                </th>
                                <th className="px-5 py-4 text-center bg-gradient-to-b from-amber-500/[0.08] to-amber-500/[0.02]">
                                    <div className="flex items-center justify-center gap-1.5">
                                        <Crown className="h-3.5 w-3.5 text-amber-500" />
                                        <span className="text-sm font-bold text-amber-500">MyNextBlog</span>
                                    </div>
                                </th>
                                <th className="px-5 py-4 text-center text-sm font-semibold text-ink-muted">Jasper</th>
                                <th className="px-5 py-4 text-center text-sm font-semibold text-ink-muted">Copy.ai</th>
                                <th className="px-5 py-4 text-center text-sm font-semibold text-ink-muted">Writesonic</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <tr
                                    key={row.feature}
                                    className={`${i < rows.length - 1 ? "border-b border-black/[0.04] dark:border-white/[0.06]" : ""} hover:bg-surface-2/30 transition-colors`}
                                >
                                    <td className="px-5 py-3.5 text-sm font-medium text-ink">{row.feature}</td>
                                    <td className="px-5 py-3.5 text-center bg-violet/[0.03]">
                                        <div className="flex justify-center">
                                            <CellContent value={row.myNextBlog} highlight />
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center"><CellContent value={row.jasper} /></div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center"><CellContent value={row.copyAi} /></div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center"><CellContent value={row.writesonic} /></div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </section>
    )
}
