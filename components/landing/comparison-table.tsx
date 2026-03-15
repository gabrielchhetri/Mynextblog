"use client"

import { motion } from "framer-motion"
import { Check, X, Minus } from "lucide-react"

type CellValue = boolean | string

interface ComparisonRow {
    feature: string
    myNextBlog: CellValue
    jasper: CellValue
    copyAi: CellValue
    writesonic: CellValue
}

const competitors = ["MyNextBlog", "Jasper", "Copy.ai", "Writesonic"] as const

const rows: ComparisonRow[] = [
    {
        feature: "AI Writing Model",
        myNextBlog: "Claude Sonnet 4.6",
        jasper: "GPT-4 / Custom",
        copyAi: "GPT-4",
        writesonic: "GPT-4",
    },
    {
        feature: "AI Research Step",
        myNextBlog: true,
        jasper: false,
        copyAi: false,
        writesonic: false,
    },
    {
        feature: "Image Generation",
        myNextBlog: "FLUX AI + Ideogram",
        jasper: "Basic built-in",
        copyAi: false,
        writesonic: "Basic built-in",
    },
    {
        feature: "Multi-platform Publishing",
        myNextBlog: "8 platforms",
        jasper: false,
        copyAi: false,
        writesonic: "WordPress only",
    },
    {
        feature: "Native Multilingual",
        myNextBlog: "6 languages",
        jasper: "30+ (translated)",
        copyAi: "25+ (translated)",
        writesonic: "25+ (translated)",
    },
    {
        feature: "Built-in SEO Audit",
        myNextBlog: true,
        jasper: "SurferSEO add-on",
        copyAi: false,
        writesonic: "Basic",
    },
    {
        feature: "Brand Voice Profiles",
        myNextBlog: "Up to 10",
        jasper: "1 per project",
        copyAi: "3 brand voices",
        writesonic: false,
    },
    {
        feature: "Bulk Generation",
        myNextBlog: "Up to 25 posts",
        jasper: false,
        copyAi: false,
        writesonic: "Basic batch",
    },
    {
        feature: "Content Repurposing",
        myNextBlog: true,
        jasper: false,
        copyAi: true,
        writesonic: false,
    },
    {
        feature: "Section Regeneration",
        myNextBlog: true,
        jasper: false,
        copyAi: false,
        writesonic: false,
    },
    {
        feature: "Blog Templates",
        myNextBlog: "24 templates",
        jasper: "50+",
        copyAi: "90+",
        writesonic: "70+",
    },
    {
        feature: "Max Content Length",
        myNextBlog: "~2,500 words",
        jasper: "~3,000 words",
        copyAi: "~2,000 words",
        writesonic: "~3,000 words",
    },
    {
        feature: "Pricing Model",
        myNextBlog: "One-time from $39",
        jasper: "From $39/mo",
        copyAi: "From $29/mo",
        writesonic: "From $39/mo",
    },
    {
        feature: "Free Trial",
        myNextBlog: "$1 trial (17 credits)",
        jasper: "7-day free trial",
        copyAi: "Free tier (limited)",
        writesonic: "Free tier (limited)",
    },
]

function CellContent({ value }: { value: CellValue }) {
    if (value === true) {
        return (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green/10">
                <Check className="h-3.5 w-3.5 text-green" />
            </span>
        )
    }
    if (value === false) {
        return (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose/10">
                <X className="h-3.5 w-3.5 text-rose" />
            </span>
        )
    }
    return <span className="text-sm text-ink-soft">{value}</span>
}

export function ComparisonTable() {
    return (
        <section className="py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <h2 className="font-display font-bold text-3xl md:text-[2.5rem] tracking-tight mb-3">
                        How We Compare
                    </h2>
                    <p className="text-ink-soft text-[15px] max-w-xl mx-auto">
                        See why creators choose MyNextBlog over subscription-based alternatives.
                    </p>
                </motion.div>

                {/* Desktop table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="overflow-x-auto rounded-2xl border border-black/[0.06] bg-white"
                >
                    <table className="w-full min-w-[640px]">
                        <thead>
                            <tr className="border-b border-black/[0.06]">
                                <th className="text-left px-5 py-4 text-xs font-semibold text-ink-muted uppercase tracking-wider w-[180px]">
                                    Feature
                                </th>
                                {competitors.map((name) => (
                                    <th
                                        key={name}
                                        className={`px-5 py-4 text-center text-sm font-bold ${
                                            name === "MyNextBlog"
                                                ? "bg-violet/[0.04] text-violet"
                                                : "text-ink-soft"
                                        }`}
                                    >
                                        {name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <tr
                                    key={row.feature}
                                    className={i < rows.length - 1 ? "border-b border-black/[0.04]" : ""}
                                >
                                    <td className="px-5 py-3.5 text-sm font-medium text-ink">
                                        {row.feature}
                                    </td>
                                    <td className="px-5 py-3.5 text-center bg-violet/[0.04]">
                                        <div className="flex justify-center">
                                            <CellContent value={row.myNextBlog} />
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center">
                                            <CellContent value={row.jasper} />
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center">
                                            <CellContent value={row.copyAi} />
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 text-center">
                                        <div className="flex justify-center">
                                            <CellContent value={row.writesonic} />
                                        </div>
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
