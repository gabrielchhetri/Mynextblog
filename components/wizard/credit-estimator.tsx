"use client"

import { motion } from "framer-motion"
import { Sparkles, FileText, Search, Image, Zap, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface CreditEstimatorProps {
    contentType?: string
    wordCount?: number
    researchDepth?: "quick" | "standard" | "deep"
    includeImages?: boolean
}

interface CreditBreakdown {
    name: string
    icon: React.ElementType
    credits: number
    description: string
}

export function CreditEstimator({
    contentType = "blog",
    wordCount = 1500,
    researchDepth = "standard",
    includeImages = false
}: CreditEstimatorProps) {
    // Credit Cost Metrics (from lib/pricing.ts CREDIT_COSTS):
    // Research (Claude Haiku) = 2 credits
    // Writing (Claude Sonnet) = 8 credits
    // Images (FLUX) = 3 credits each

    const researchCredits = 2
    const writingCredits = 8
    const imageCredits = includeImages ? 3 : 0
    const totalCredits = researchCredits + writingCredits + imageCredits

    // Time Estimates for V3 UI
    const timeMap = {
        quick: "2-3 min",
        standard: "4-5 min",
        deep: "6-8 min"
    }

    const breakdown: CreditBreakdown[] = [
        {
            name: "AI Research",
            icon: Search,
            credits: researchCredits,
            description: `Claude Haiku 4.5 deep-dive`,
        },
        {
            name: "Content Generation",
            icon: FileText,
            credits: writingCredits,
            description: `Claude Sonnet 4.6 writing engine`,
        },
        ...(includeImages ? [{
            name: "Image Generation",
            icon: Image,
            credits: imageCredits,
            description: "Flux.1 illustration",
        }] : []),
    ]

    return (
        <Card className="bg-linear-to-br from-violet/5 to-violet/10 border-violet/20 shadow-lg">
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                    {/* Breakdown */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-violet">
                            <Zap className="w-4 h-4" />
                            Cost & Time Estimate
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {breakdown.map((item) => {
                                const Icon = item.icon
                                return (
                                    <div
                                        key={item.name}
                                        className="flex items-center gap-2 text-xs text-ink-muted bg-bg px-2 py-1 rounded-md border border-white/6"
                                    >
                                        <Icon className="w-3.5 h-3.5" />
                                        <span>{item.name}:</span>
                                        <span className="font-medium text-ink">{item.credits}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Total Credits */}
                    <div className="flex flex-col items-end gap-1">
                        <motion.div
                            key={totalCredits}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet text-white shadow-sm"
                        >
                            <Sparkles className="w-5 h-5" />
                            <div className="text-right">
                                <div className="text-2xl font-bold">{totalCredits}</div>
                                <div className="text-[10px] uppercase tracking-wider opacity-80">Credits</div>
                            </div>
                        </motion.div>

                        {/* Time Estimator UI */}
                        <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted px-2">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Est: {timeMap[researchDepth]}</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
