"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Search,
    Eye,
    TrendingUp,
    Sparkles,
    ChevronDown,
    ChevronUp,
    Check,
    AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface QualityMetrics {
    overall: number
    seo: number
    readability: number
    engagement: number
}

interface QualityScoreProps {
    content: string
    title?: string
    keywords?: string[]
    onAutoOptimize?: () => void
    isPremium?: boolean
}

// Simple scoring algorithm (in production, use AI-powered analysis)
function calculateQualityScore(content: string, title: string, keywords: string[]): QualityMetrics {
    const wordCount = content.split(/\s+/).filter(Boolean).length
    const sentenceCount = content.split(/[.!?]+/).filter(Boolean).length
    const paragraphCount = content.split(/\n\n+/).filter(Boolean).length

    // SEO Score (40% weight)
    let seoScore = 0
    if (title.length > 10 && title.length < 70) seoScore += 25
    if (keywords.some(kw => content.toLowerCase().includes(kw.toLowerCase()))) seoScore += 25
    if (wordCount > 300) seoScore += 25
    if (content.includes('#')) seoScore += 25 // Has headings

    // Readability Score (30% weight)
    let readabilityScore = 0
    const avgSentenceLength = wordCount / Math.max(sentenceCount, 1)
    if (avgSentenceLength < 20) readabilityScore += 30
    if (avgSentenceLength > 8 && avgSentenceLength < 25) readabilityScore += 30
    if (paragraphCount >= 3) readabilityScore += 20
    if (wordCount > 500) readabilityScore += 20

    // Engagement Score (30% weight)
    let engagementScore = 0
    if (content.includes('?')) engagementScore += 25 // Questions
    if (content.includes('!')) engagementScore += 15 // Excitement
    if (content.match(/\d+/)) engagementScore += 20 // Numbers/stats
    if (content.includes('"') || content.includes("'")) engagementScore += 20 // Quotes
    if (wordCount > 800) engagementScore += 20 // Comprehensive

    // Cap at 100
    seoScore = Math.min(seoScore, 100)
    readabilityScore = Math.min(readabilityScore, 100)
    engagementScore = Math.min(engagementScore, 100)

    const overall = Math.round(seoScore * 0.4 + readabilityScore * 0.3 + engagementScore * 0.3)

    return {
        overall,
        seo: seoScore,
        readability: readabilityScore,
        engagement: engagementScore
    }
}

function getScoreColor(score: number) {
    if (score >= 80) return { bg: "bg-[#00E396]", text: "text-[#00E396]", label: "Excellent" }
    if (score >= 60) return { bg: "bg-[#FFA726]", text: "text-[#FFA726]", label: "Good" }
    if (score >= 40) return { bg: "bg-[#FFB74D]", text: "text-[#FFB74D]", label: "Fair" }
    return { bg: "bg-[#EF4444]", text: "text-[#EF4444]", label: "Needs Work" }
}

export function BlogQualityScore({
    content,
    title = "",
    keywords = [],
    onAutoOptimize,
    isPremium = false
}: QualityScoreProps) {
    const [metrics, setMetrics] = useState<QualityMetrics>({ overall: 0, seo: 0, readability: 0, engagement: 0 })
    const [showDetails, setShowDetails] = useState(false)
    const [isCalculating, setIsCalculating] = useState(false)

    // Debounced calculation
    const calculateScore = useCallback(() => {
        setIsCalculating(true)
        setTimeout(() => {
            const newMetrics = calculateQualityScore(content, title, keywords)
            setMetrics(newMetrics)
            setIsCalculating(false)
        }, 300)
    }, [content, title, keywords])

    useEffect(() => {
        const timer = setTimeout(calculateScore, 500)
        return () => clearTimeout(timer)
    }, [calculateScore])

    const scoreColor = getScoreColor(metrics.overall)

    const detailItems = [
        { label: "SEO Optimization", score: metrics.seo, icon: Search, weight: "40%" },
        { label: "Readability", score: metrics.readability, icon: Eye, weight: "30%" },
        { label: "Engagement", score: metrics.engagement, icon: TrendingUp, weight: "30%" },
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl border bg-card"
        >
            {/* Main Score Gauge */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">Blog Quality Score</p>
                    <p className={`text-xs ${scoreColor.text}`}>{scoreColor.label}</p>
                </div>
                <div className="relative">
                    <motion.div
                        key={metrics.overall}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`
                            w-16 h-16 rounded-full flex items-center justify-center
                            border-4 ${scoreColor.text} border-current
                            ${isCalculating ? 'animate-pulse' : ''}
                        `}
                        style={{
                            background: `conic-gradient(currentColor ${metrics.overall * 3.6}deg, transparent 0deg)`,
                            opacity: 0.2
                        }}
                    >
                        <div className="absolute inset-2 rounded-full bg-card flex items-center justify-center">
                            <span className={`text-xl font-bold ${scoreColor.text}`}>
                                {metrics.overall}
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-4">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.overall}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`absolute inset-y-0 left-0 ${scoreColor.bg} rounded-full`}
                />
            </div>

            {/* Toggle Details */}
            <button
                onClick={() => setShowDetails(!showDetails)}
                className="w-full flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
                <span>Score Breakdown</span>
                {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {/* Details */}
            <AnimatePresence>
                {showDetails && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-4 space-y-3">
                            {detailItems.map((item) => {
                                const itemColor = getScoreColor(item.score)
                                return (
                                    <div key={item.label} className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <item.icon className="h-3 w-3 text-muted-foreground" />
                                                <span>{item.label}</span>
                                                <span className="text-muted-foreground">({item.weight})</span>
                                            </div>
                                            <span className={`font-medium ${itemColor.text}`}>
                                                {item.score}/100
                                            </span>
                                        </div>
                                        <div className="rounded-2xl border border-muted/30 bg-card overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${item.score}%` }}
                                                className={`h-full ${itemColor.bg} rounded-full`}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Auto-Optimize Button (Premium) */}
                        <div className="mt-4">
                            {isPremium ? (
                                <Button
                                    onClick={onAutoOptimize}
                                    className="w-full bg-gradient-to-r from-[#6C5CE7] to-[#00D4FF] hover:opacity-90"
                                    size="sm"
                                >
                                    <Sparkles className="h-3 w-3 mr-2" />
                                    Auto-Optimize
                                </Button>
                            ) : (
                                <div className="p-8 rounded-2xl border border-muted/30 bg-card relative overflow-hidden group">
                                    <p className="text-xs text-muted-foreground mb-2">
                                        Unlock AI Auto-Optimize with Pro
                                    </p>
                                    <Button variant="outline" size="sm" className="text-xs">
                                        Upgrade to Pro
                                    </Button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
