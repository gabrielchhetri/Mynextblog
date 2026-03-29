"use client"

import { createClient } from "@/lib/supabase-client"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

import { StatsOverview } from "@/components/dashboard/stats-overview"
import { DashboardCharts } from "@/components/dashboard/dashboard-charts"
import { RecentDrafts } from "@/components/dashboard/recent-drafts"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ConnectWidget } from "@/components/dashboard/connect-widget"
import { WorkspacesWidget } from "@/components/dashboard/workspaces-widget"
import { GenerationModal } from "@/components/dashboard/generation-modal"
import { type ContentItem, type ContentStatus } from "@/lib/content-types"
import { useDashboard } from "@/lib/dashboard-context"
import { useWorkspace } from "@/lib/workspace-context"

export default function DashboardPage() {
    const router = useRouter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const supabase = useMemo(() => createClient(), [])
    const { user, profile, refreshCounts, isLoading: isDataLoading } = useDashboard()
    const { activeWorkspace } = useWorkspace()
    const [greeting] = useState(() => {
        const hour = new Date().getHours()
        if (hour < 12) return "Good Morning"
        if (hour < 18) return "Good Afternoon"
        return "Good Evening"
    })
    const [drafts, setDrafts] = useState<ContentItem[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isGenerationModalOpen, setIsGenerationModalOpen] = useState(false)

    useEffect(() => {
        const getUserData = async () => {
            if (!user) return

            let query = supabase
                .from('drafts')
                .select('*')
                .eq('user_id', user.id)
                .order('updated_at', { ascending: false })

            if (activeWorkspace?.id) {
                query = query.eq('workspace_id', activeWorkspace.id)
            }

            const { data: draftsRes, error } = await query

            if (error) {
                console.error("Error fetching drafts:", error)
                setIsLoading(false)
                return
            }

            if (draftsRes) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const formattedDrafts: ContentItem[] = draftsRes.map((d: Record<string, any>) => ({
                    id: d.id,
                    title: d.title || "Untitled Post",
                    slug: d.id,
                    status: d.status as ContentStatus,
                    seoScore: d.metadata?.quality_score ?? 0,
                    targetKeyword: d.topic || "N/A",
                    wordCount: d.metadata?.word_count ?? 0,
                    tags: [],
                    scheduledDate: d.scheduled_at || null,
                    publishedDate: d.published_at || null,
                    createdAt: d.created_at,
                    updatedAt: d.updated_at,
                    userId: d.user_id
                }))
                setDrafts(formattedDrafts)
            }
            setIsLoading(false)
        }
        getUserData()
    }, [router, supabase, user, activeWorkspace?.id])

    const handleDelete = async (id: number) => {
        const { error } = await supabase
            .from('drafts')
            .delete()
            .eq('id', id)

        if (error) {
            console.error("Error deleting draft:", error)
            return
        }

        setDrafts(prev => prev.filter(d => d.id !== id))
        refreshCounts()
    }

    if (!user) return null

    const displayName = profile?.full_name || user.email?.split('@')[0]

    return (
        <div className="space-y-6 pb-10">
            {/* Row 1: Header */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-violet">Overview</p>
                    <h1 className="text-2xl font-display font-bold tracking-tight text-ink md:text-3xl">
                        {greeting}, <span className="text-violet">{displayName}</span>
                    </h1>
                    <p className="mt-1.5 text-sm text-ink-muted">
                        Manage your content and campaigns across all workspaces.
                    </p>
                </div>
                <Button
                    size="lg"
                    className="h-11 gap-2 rounded-2xl bg-violet px-6 font-semibold text-white shadow-sm shadow-violet/20 transition-all active:scale-[0.98] hover:bg-violet/90"
                    onClick={() => router.push("/dashboard/new")}
                >
                    <Plus className="h-4 w-4" />
                    New Campaign
                </Button>
            </div>

            {/* Row 2: Stats */}
            <StatsOverview drafts={drafts} profile={profile} />

            {/* Row 3: Charts */}
            <DashboardCharts />

            {/* Row 4: Recent Drafts + Activity Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <RecentDrafts drafts={drafts} isLoading={isLoading} onDelete={handleDelete} />
                <ActivityFeed />
            </div>

            {/* Row 5: Quick Actions + Workspaces + Connections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <QuickActions />
                <div className="border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none overflow-hidden">
                    <div className="border-b border-border/40 px-6 py-4">
                        <h3 className="text-sm font-display font-bold text-ink">Workspaces</h3>
                    </div>
                    <div className="p-3">
                        <WorkspacesWidget />
                    </div>
                </div>
                <ConnectWidget />
            </div>

            <GenerationModal
                open={isGenerationModalOpen}
                onOpenChange={setIsGenerationModalOpen}
            />
        </div>
    )
}
