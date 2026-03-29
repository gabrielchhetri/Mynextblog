"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion, useSpring, useTransform, useReducedMotion } from "framer-motion"
import { FileText, Zap, CheckCircle, Search } from "lucide-react"
import { useEffect } from "react"
import { type ContentItem } from "@/lib/content-types"

interface AnimatedNumberProps {
    value: number
}

function AnimatedNumber({ value }: AnimatedNumberProps) {
    const shouldReduceMotion = useReducedMotion()
    const spring = useSpring(0, { stiffness: 100, damping: 30 })
    const display = useTransform(spring, (current) => Math.floor(current))

    useEffect(() => {
        if (shouldReduceMotion) {
            spring.jump(value)
        } else {
            spring.set(value)
        }
    }, [value, spring, shouldReduceMotion])

    return <motion.span>{display}</motion.span>
}

interface StatsOverviewProps {
    drafts: ContentItem[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    profile: any
}

export function StatsOverview({ drafts = [], profile }: StatsOverviewProps) {
    const shouldReduceMotion = useReducedMotion()
    const creditsRemaining = profile?.credits_remaining ?? 0
    const creditsTotal = profile?.credits_monthly_limit ?? 0
    const creditsPercent = creditsTotal > 0 ? Math.round((creditsRemaining / creditsTotal) * 100) : 0

    const totalDrafts = drafts.filter(d => d.status !== 'published').length
    const seoHighScores = drafts.filter(d => (d.seoScore ?? 0) >= 90).length
    const publishedCount = drafts.filter(d => d.status === 'published').length

    const stats = [
        {
            title: "Credits Left",
            value: creditsRemaining,
            icon: Zap,
            color: "text-violet",
            iconBg: "bg-violet/10",
            period: `of ${creditsTotal} total`,
            change: creditsPercent > 50 ? `${creditsPercent}%` : `${creditsPercent}%`,
            changePositive: creditsPercent > 40,
        },
        {
            title: "Active Drafts",
            value: totalDrafts,
            icon: FileText,
            color: "text-amber-500",
            iconBg: "bg-amber-500/10",
            period: "Awaiting review",
            change: totalDrafts > 0 ? `${totalDrafts} pending` : "None",
            changePositive: true,
        },
        {
            title: "SEO Score 90+",
            value: seoHighScores,
            icon: Search,
            color: "text-sky-500",
            iconBg: "bg-sky-500/10",
            period: "High quality posts",
            change: seoHighScores > 0 ? "Excellent" : "—",
            changePositive: seoHighScores > 0,
        },
        {
            title: "Published",
            value: publishedCount,
            icon: CheckCircle,
            color: "text-teal",
            iconBg: "bg-teal/10",
            period: "All time",
            change: publishedCount > 0 ? `${publishedCount} total` : "Start now",
            changePositive: publishedCount > 0,
        },
    ]

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { delay: index * 0.05 }}
                >
                    <Card className="group border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none hover:shadow-md hover:border-border transition-all duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-5">
                                <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${stat.iconBg} transition-transform duration-300 group-hover:scale-105`}>
                                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                                </div>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                    stat.changePositive
                                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                                        : "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                                }`}>
                                    {stat.change}
                                </span>
                            </div>
                            <p className="text-[12px] font-medium text-ink-muted mb-1">
                                {stat.title}
                            </p>
                            <span className="text-3xl font-display font-bold text-ink">
                                <AnimatedNumber value={stat.value} />
                            </span>
                            <p className="text-[11px] text-ink-faint mt-1">{stat.period}</p>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}
