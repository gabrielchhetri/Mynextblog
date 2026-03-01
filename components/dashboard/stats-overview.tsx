"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion, useSpring, useTransform } from "framer-motion"
import { FileText, Zap, CheckCircle, Search } from "lucide-react"
import { useEffect } from "react"
import { type ContentItem } from "@/lib/content-types"

interface AnimatedNumberProps {
    value: number
}

function AnimatedNumber({ value }: AnimatedNumberProps) {
    const spring = useSpring(0, { stiffness: 100, damping: 30 })
    const display = useTransform(spring, (current) => Math.floor(current))

    useEffect(() => {
        spring.set(value)
    }, [value, spring])

    return <motion.span>{display}</motion.span>
}

interface StatsOverviewProps {
    drafts: ContentItem[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    profile: any
}

export function StatsOverview({ drafts = [], profile }: StatsOverviewProps) {
    // Credits from profile
    const creditsRemaining = profile?.credits_remaining ?? 0
    const creditsTotal = profile?.credits_monthly_limit ?? 10
    const creditsPercent = Math.round((creditsRemaining / creditsTotal) * 100)

    // Draft counts
    const totalDrafts = drafts.filter(d => d.status !== 'published').length
    const seoHighScores = drafts.filter(d => (d.seoScore ?? 0) >= 90).length
    const publishedCount = drafts.filter(d => d.status === 'published').length

    const stats = [
        {
            title: "Credits Remaining",
            value: creditsRemaining,
            icon: Zap,
            color: "text-red",
            bg: "bg-red-dim",
            desc: `of ${creditsTotal} this month`,
            progress: creditsPercent,
        },
        {
            title: "Total Drafts",
            value: totalDrafts,
            icon: FileText,
            color: "text-gold",
            bg: "bg-gold-dim",
            desc: "awaiting review",
            progress: null,
        },
        {
            title: "SEO High Scores",
            value: seoHighScores,
            icon: Search,
            color: "text-blue",
            bg: "bg-blue-dim",
            desc: "posts scored 90+",
            progress: null,
        },
        {
            title: "Published Posts",
            value: publishedCount,
            icon: CheckCircle,
            color: "text-teal",
            bg: "bg-teal-dim",
            desc: "all time",
            progress: null,
        },
    ]

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    <Card className="border-border bg-surface shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${stat.bg} ${stat.color}`}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-muted mb-0.5">
                                    {stat.title}
                                </p>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-xl font-display font-black text-ink">
                                        <AnimatedNumber value={stat.value} />
                                    </span>
                                    <span className="text-[10px] font-medium text-ink-faint">
                                        {stat.desc}
                                    </span>
                                </div>
                                {/* Progress bar: only on credits card */}
                                {stat.progress !== null && (
                                    <div className="mt-2 h-1 w-full bg-border rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{ background: "#E8321A" }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${stat.progress}%` }}
                                            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                                        />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}
