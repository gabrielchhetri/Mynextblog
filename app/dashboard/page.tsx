"use client"

import { createClient } from "@/lib/supabase-client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { LayoutDashboard, FileText, Sparkles, MessageSquare, Megaphone, Share2, BarChart3, Settings, LogOut, Search, User, CreditCard, ChevronDown, Plus, Moon, Sun, Menu, X, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

import { StatsOverview } from "@/components/dashboard/stats-overview"
import { RecentDrafts } from "@/components/dashboard/recent-drafts"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { ConnectWidget } from "@/components/dashboard/connect-widget"
import { WorkspacesWidget } from "@/components/dashboard/workspaces-widget"
import { GenerationModal } from "@/components/dashboard/generation-modal"
import { OnboardingModal } from "@/components/dashboard/onboarding-modal"
import { type ContentItem, type ContentStatus } from "@/lib/content-types"
import { useDashboard } from "@/lib/dashboard-context"
import { useWorkspace } from "@/lib/workspace-context"

export default function DashboardPage() {
    const router = useRouter()
    const supabase = createClient()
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

            // Start query
            let query = supabase
                .from('drafts')
                .select('*')
                .eq('user_id', user.id)
                .order('updated_at', { ascending: false })

            // Filter by active workspace if available
            if (activeWorkspace?.id) {
                query = query.eq('workspace_id', activeWorkspace.id)
            }

            const { data: draftsRes, error } = await query

            if (draftsRes) {
                // Map to ContentItem type (matches actual table structure)
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const formattedDrafts: ContentItem[] = draftsRes.map((d: Record<string, any>) => ({
                    id: d.id,
                    title: d.title || "Untitled Post",
                    slug: d.id, // Your table doesn't have slug, use id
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
        refreshCounts() // Sync sidebar badges
    }

    if (!user) return null

    const displayName = profile?.full_name || user.email?.split('@')[0]

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-10">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-display font-black tracking-tight text-ink">
                        {greeting}, <span className="text-primary">{displayName}</span>
                    </h1>
                    <p className="text-sm font-medium text-ink-muted">
                        Manage your content and campaigns across all workspaces.
                    </p>
                </div>
                <Button
                    size="lg"
                    className="h-11 px-6 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20 transition-all active:scale-95 gap-2"
                    onClick={() => router.push("/dashboard/new")}
                >
                    <Plus className="h-4 w-4" />
                    New Campaign
                </Button>
            </div>

            {/* Stats Row */}
            <StatsOverview drafts={drafts} profile={profile} />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Recent Posts */}
                <div className="lg:col-span-2">
                    <RecentDrafts drafts={drafts} isLoading={isLoading} onDelete={handleDelete} />
                </div>

                {/* Right Column: Widgets */}
                <div className="space-y-8">
                    <QuickActions />
                    <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl overflow-hidden">
                        <div className="p-5 border-b border-border">
                            <h3 className="text-sm font-display font-black text-ink">Workspaces</h3>
                        </div>
                        <div className="p-3">
                            <WorkspacesWidget />
                        </div>
                    </div>
                    <ConnectWidget />
                </div>
            </div>

            <GenerationModal
                open={isGenerationModalOpen}
                onOpenChange={setIsGenerationModalOpen}
            />
        </div>
    )
}
