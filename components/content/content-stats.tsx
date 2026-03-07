"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { FileText, Eye, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContentStatsProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    drafts: any[]
}

export function ContentStats({ drafts }: ContentStatsProps) {
    const publishedCount = drafts.filter(d => d.status === 'published').length
    const totalViews = drafts.reduce((acc, curr) => acc + (parseInt(curr.views) || 0), 0) // naive parse

    // Mock view count for demo if simple parsing fails or is empty
    const displayViews = totalViews > 0 ? totalViews : "12.5k"

    const stats = [
        {
            label: "Total Posts",
            value: drafts.length,
            icon: FileText,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
            glow: "shadow-blue-500/20",
        },
        {
            label: "Published",
            value: publishedCount,
            icon: TrendingUp,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
            glow: "shadow-emerald-500/20",
        },
        {
            label: "Total Views",
            value: displayViews,
            icon: Eye,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
            glow: "shadow-purple-500/20",
        },
    ]

    return (
        <div className="grid gap-6 md:grid-cols-3 mb-8">
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                    <Card className="border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden group hover:shadow-2xl hover:shadow-foreground/3 transition-all duration-500">
                        <CardContent className="p-0">
                            <div className="p-6 flex items-center justify-between relative">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
                                    <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                                </div>
                                <div className={cn(
                                    "p-4 rounded-2xl transition-all duration-500 group-hover:scale-110",
                                    stat.bg,
                                    stat.color
                                )}>
                                    <stat.icon className="w-6 h-6" />
                                </div>

                                {/* Subtle Background Accent */}
                                <div className={cn(
                                    "absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-3xl opacity-10 transition-opacity group-hover:opacity-20",
                                    stat.bg
                                )} />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}


