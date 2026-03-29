"use client"

import { useState, useEffect } from "react"
import { AnalyticsDashboard } from "@/components/dashboard/analytics-dashboard"
import { SeoReportsTable } from "@/components/dashboard/seo-reports-table"
import { TrendingUp, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase-client"
import type { ContentItem, ContentStatus } from "@/lib/content-types"
import { countContentWords, extractContentExcerpt, getContentCharacterCount } from "@/lib/content-text"

function mapStatus(status: string | null): ContentStatus {
    const statusMap: Record<string, ContentStatus> = {
        'draft': 'draft',
        'drafts': 'draft',
        'writing': 'writing',
        'reviewing': 'reviewing',
        'scheduled': 'scheduled',
        'published': 'published',
        'failed': 'failed',
    }
    return statusMap[status?.toLowerCase() || ''] || 'draft'
}

function calculateSeoScore(draft: Record<string, unknown>): number {
    let score = 30
    if (draft.title && typeof draft.title === 'string' && draft.title.length > 10) score += 15
    const contentLength = getContentCharacterCount(draft.content)
    if (contentLength > 500) score += 20
    if (contentLength > 1500) score += 15
    if (draft.target_keyword) score += 10
    if (Array.isArray(draft.tags) && draft.tags.length > 0) score += 10
    return Math.min(score, 100)
}

function countWords(content?: string | object | null): number {
    return countContentWords(content)
}

function extractExcerpt(content?: string | object | null): string {
    return extractContentExcerpt(content)
}

export default function AnalyticsPage() {
    const [activeTab, setActiveTab] = useState("overview")
    const [items, setItems] = useState<ContentItem[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        fetchDrafts()
    }, [])

    const fetchDrafts = async () => {
        setIsLoading(true)
        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()
            if (authError || !user) return

            const { data, error } = await supabase
                .from("drafts")
                .select("*")
                .eq("user_id", user.id)
                .order("updated_at", { ascending: false })

            if (error) {
                console.error("Supabase Error:", error)
            } else {
                const contentItems: ContentItem[] = (data || []).map((draft: Record<string, unknown>) => ({
                    id: draft.id as number,
                    title: (draft.title as string) || "Untitled Draft",
                    slug: draft.slug as string | undefined,
                    status: mapStatus(draft.status as string | null),
                    seoScore: (draft.seo_score as number) || calculateSeoScore(draft),
                    targetKeyword: (draft.target_keyword as string) || "",
                    wordCount: (draft.word_count as number) || countWords(draft.content as string | null),
                    tags: (draft.tags as string[]) || [],
                    scheduledDate: (draft.scheduled_at as string) || null,
                    publishedDate: (draft.published_at as string) || null,
                    createdAt: draft.created_at as string,
                    updatedAt: draft.updated_at as string,
                    userId: draft.user_id as string,
                    workspace_id: draft.workspace_id as string | undefined,
                    excerpt: (draft.excerpt as string) || extractExcerpt(draft.content as string | null),
                    content: draft.content as string | undefined,
                }))
                setItems(contentItems)
            }
        } catch (err) {
            console.error("Fetch Exception:", err)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex-1 space-y-8 p-1 pt-2 animate-in fade-in duration-500">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between py-2">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-violet" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">Insights Engine</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tightest font-display">Analytics</h1>
                </div>
                <div className="flex items-center p-1 bg-surface rounded-xl border border-border">
                    {[
                        { id: 'overview', label: 'Overview' },
                        { id: 'content', label: 'Reports' },
                    ].map((tab) => (
                        <Button
                            key={tab.id}
                            variant={activeTab === tab.id ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setActiveTab(tab.id)}
                            className={`h-8 px-4 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-bg shadow-sm text-ink'
                                    : 'text-ink-muted hover:text-ink'
                                }`}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="space-y-8">
                {isLoading ? (
                    <div className="h-96 flex flex-col items-center justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-violet mb-3" />
                        <p className="text-sm font-bold text-ink-muted">Loading analytics...</p>
                    </div>
                ) : activeTab === 'overview' ? (
                    <AnalyticsDashboard items={items} />
                ) : (
                    <SeoReportsTable items={items} />
                )}
            </div>
        </div>
    )
}
