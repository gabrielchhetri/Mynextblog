"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sparkles, RefreshCw } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

const FALLBACK_TOPICS = [
    "AI Agents 2026",
    "Vibe Coding",
    "LLM SEO",
    "SaaS Automation"
]

// Add interface for topic objects
interface HotTopic {
    title: string
    description?: string
    category?: string
    trend?: string
}

export function QuickActions() {
    const router = useRouter()
    const [topic, setTopic] = useState("")
    const [hotTopics, setHotTopics] = useState<string[]>(FALLBACK_TOPICS)
    const [isLoadingTopics, setIsLoadingTopics] = useState(true)

    const fetchHotTopics = async (bustCache = false) => {
        setIsLoadingTopics(true)
        try {
            const url = bustCache ? "/api/hot-topics?bust=true" : "/api/hot-topics"
            const response = await fetch(url, { cache: 'no-store' })
            const data = await response.json()

            if (data.topics?.length) {
                // Extract just the titles from topic objects and limit to 4
                const topicTitles = data.topics
                    .map((t: HotTopic | string) =>
                        typeof t === 'string' ? t : t.title
                    )
                    .slice(0, 4)  // ← Limit to 4 topics

                setHotTopics(topicTitles)
            }
        } catch (error) {
            console.error('Failed to fetch hot topics:', error)
            setHotTopics(FALLBACK_TOPICS)
        } finally {
            setIsLoadingTopics(false)
        }
    }

    useEffect(() => {
        fetchHotTopics(false)
    }, [])

    const handleGenerate = () => {
        const trimmed = topic.trim()
        if (!trimmed) {
            router.push('/dashboard/new')
            return
        }
        router.push(`/dashboard/new?topic=${encodeURIComponent(trimmed)}`)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleGenerate()
    }

    const handleTopicClick = (t: string) => {
        setTopic(t)
        router.push(`/dashboard/new?topic=${encodeURIComponent(t)}`)
    }

    return (
        <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl overflow-hidden">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
                <h3 className="text-sm font-display font-bold text-ink">Quick Generate</h3>
                <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <CardContent className="p-5 space-y-6">
                <div className="relative group">
                    <Input
                        placeholder="What's your post about?"
                        className="h-12 pr-12 text-sm bg-white/[0.03] border-white/[0.06] focus-visible:ring-violet/20 rounded-xl"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <Button
                        size="icon"
                        className="absolute right-1.5 top-1.5 h-9 w-9 bg-primary hover:bg-primary/90 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95"
                        onClick={handleGenerate}
                    >
                        <Sparkles className="h-4 w-4 text-white" />
                    </Button>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-mono font-medium uppercase tracking-wider text-white/35">
                            Hot topics this week
                        </p>
                        <button
                            onClick={() => fetchHotTopics(true)}
                            disabled={isLoadingTopics}
                            className="text-ink-faint hover:text-primary transition-colors disabled:opacity-50"
                            title="Refresh topics"
                        >
                            <RefreshCw className={`h-3 w-3 ${isLoadingTopics ? 'animate-spin' : ''}`} />
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {isLoadingTopics ? (
                            // 4 Skeleton loaders
                            [80, 60, 90, 70].map((w, i) => (
                                <div
                                    key={`skeleton-${i}`}
                                    className="h-6 rounded-md bg-border animate-pulse"
                                    style={{ width: `${w}px` }}
                                />
                            ))
                        ) : (
                            hotTopics.map((t, index) => (
                                <motion.button
                                    key={`topic-${index}-${t}`}
                                    onClick={() => handleTopicClick(t)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[10px] font-bold text-white/50 hover:border-violet/20 hover:text-violet transition-colors"
                                >
                                    {t}
                                </motion.button>
                            ))
                        )}
                    </div>
                </div>

                <div className="pt-2">
                    <p className="text-[11px] text-ink-muted leading-relaxed">
                        Generate a high-quality blog post in seconds. Just enter a topic or keyword to get started.
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
