"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, X, TrendingUp, Clock, Target, Lightbulb, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface Insight {
    id: string
    icon: React.ElementType
    title: string
    description: string
    action?: string
    href?: string
    color: string
}

const mockInsights: Insight[] = [
    {
        id: "1",
        icon: TrendingUp,
        title: "SEO score improved 15%",
        description: "Your content optimization is paying off! Keep focusing on keywords and meta descriptions.",
        action: "View Analytics",
        href: "/dashboard/analytics",
        color: "text-green-500",
    },
    {
        id: "2",
        icon: Clock,
        title: "Best posting time: Tuesday 10am",
        description: "Based on your audience engagement, Tuesday mornings see 40% more views.",
        color: "text-blue-500",
    },
    {
        id: "3",
        icon: Target,
        title: "You're 2 posts away from your weekly goal",
        description: "Keep up the momentum! You've been consistent for 3 weeks now.",
        action: "Create Post",
        href: "/dashboard/content/create",
        color: "text-purple-500",
    },
    {
        id: "4",
        icon: Lightbulb,
        title: "Trending topic: AI Tools for Productivity",
        description: "This topic is gaining traction in your niche. Consider writing about it.",
        action: "Generate Ideas",
        href: "/dashboard/generate",
        color: "text-amber-500",
    },
]

export function AIInsightsBanner() {
    const router = useRouter()
    const [isVisible, setIsVisible] = useState(true)
    const [currentInsight, setCurrentInsight] = useState(0)

    const insight = mockInsights[currentInsight]
    const Icon = insight.icon

    const nextInsight = () => {
        setCurrentInsight((prev) => (prev + 1) % mockInsights.length)
    }

    if (!isVisible) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative overflow-hidden rounded-xl bg-linear-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 backdrop-blur-xl p-4"
            >
                {/* Sparkle decoration */}
                <div className="absolute top-2 right-12 opacity-20">
                    <Sparkles className="w-6 h-6 text-primary" />
                </div>

                <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`p-2.5 rounded-lg bg-background border shadow-sm ${insight.color}`}>
                        <Icon className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-xs font-medium text-primary uppercase tracking-wider">AI Insight</span>
                        </div>
                        <h3 className="font-semibold text-foreground">{insight.title}</h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{insight.description}</p>

                        <div className="flex items-center gap-3 mt-3">
                            {insight.action && insight.href && (
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    className="h-8 cursor-pointer"
                                    onClick={() => router.push(insight.href!)}
                                >
                                    {insight.action}
                                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                                </Button>
                            )}
                            <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 text-muted-foreground cursor-pointer"
                                onClick={nextInsight}
                            >
                                Next tip ({currentInsight + 1}/{mockInsights.length})
                            </Button>
                        </div>
                    </div>

                    {/* Close button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground cursor-pointer"
                        onClick={() => setIsVisible(false)}
                    >
                        <X className="w-4 h-4" />
                    </Button>
                </div>

                {/* Progress dots */}
                <div className="flex justify-center gap-1.5 mt-3">
                    {mockInsights.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentInsight(i)}
                            className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${i === currentInsight ? 'bg-primary w-4' : 'bg-primary/30'
                                }`}
                        />
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    )
}
