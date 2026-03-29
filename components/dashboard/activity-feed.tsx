"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Globe, FileText, Clock, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-client"
import type { ElementType } from "react"

interface ActivityItem {
    id: number | string
    action: string
    time: string
    icon: ElementType
    iconBg: string
    iconColor: string
    href?: string
}

function timeAgo(dateStr: string): string {
    const now = new Date()
    const date = new Date(dateStr)
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? '' : 's'} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

interface DraftRow {
    id: number
    title: string | null
    status: string | null
    created_at: string
    updated_at: string
}

function draftToActivity(draft: DraftRow): ActivityItem {
    const title = draft.title || "Untitled"
    if (draft.status === 'published') {
        return {
            id: draft.id,
            action: `Published '${title}'`,
            time: timeAgo(draft.updated_at || draft.created_at),
            icon: Globe,
            iconBg: "bg-teal/10",
            iconColor: "text-teal",
            href: `/editor/${draft.id}`,
        }
    }
    const isEdited = draft.updated_at !== draft.created_at
    return {
        id: draft.id,
        action: `${isEdited ? 'Edited' : 'Created'} '${title}'`,
        time: timeAgo(draft.updated_at || draft.created_at),
        icon: isEdited ? Pencil : FileText,
        iconBg: isEdited ? "bg-sky-500/10" : "bg-violet/10",
        iconColor: isEdited ? "text-sky-500" : "text-violet",
        href: `/editor/${draft.id}`,
    }
}

export function ActivityFeed() {
    const router = useRouter()
    const [activities, setActivities] = useState<ActivityItem[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchActivity = async () => {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                setIsLoading(false)
                return
            }

            const { data: drafts } = await supabase
                .from('drafts')
                .select('id, title, status, created_at, updated_at')
                .eq('user_id', user.id)
                .order('updated_at', { ascending: false })
                .limit(4)

            if (drafts && drafts.length > 0) {
                setActivities(drafts.map(draftToActivity))
            }
            setIsLoading(false)
        }
        fetchActivity()
    }, [])

    return (
        <Card className="border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none overflow-hidden h-full">
            <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
                <h3 className="text-sm font-display font-bold text-ink flex items-center gap-2">
                    <Clock className="h-4 w-4 text-ink-muted" />
                    Activity
                </h3>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-[11px] font-semibold text-ink-muted hover:text-violet"
                    onClick={() => router.push('/dashboard/content')}
                >
                    View All
                </Button>
            </div>
            <CardContent className="p-0">
                {isLoading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className="flex items-center gap-4 px-6 py-3.5 animate-pulse border-b border-border/30 last:border-0">
                            <div className="h-9 w-9 rounded-full bg-surface-2 shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <div className="h-3 bg-surface-2 rounded w-3/4" />
                                <div className="h-2.5 bg-surface-2 rounded w-1/3" />
                            </div>
                        </div>
                    ))
                ) : activities.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6 text-center space-y-3">
                        <div className="h-12 w-12 rounded-full bg-surface-2 flex items-center justify-center">
                            <Clock className="h-5 w-5 text-ink-faint" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-bold text-ink">No activity yet</p>
                            <p className="text-xs text-ink-muted">Your recent actions will appear here.</p>
                        </div>
                    </div>
                ) : (
                    activities.map((activity, i) => (
                        <div
                            key={activity.id}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    router.push(activity.href || '/dashboard/content')
                                }
                            }}
                            className={`flex items-center gap-4 px-6 py-3.5 hover:bg-surface-2/50 transition-colors cursor-pointer ${
                                i < activities.length - 1 ? "border-b border-border/30" : ""
                            }`}
                            onClick={() => router.push(activity.href || '/dashboard/content')}
                        >
                            <div className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${activity.iconBg}`}>
                                <activity.icon className={`h-4 w-4 ${activity.iconColor}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-medium text-ink truncate">
                                    {activity.action}
                                </p>
                                <p className="text-[11px] text-ink-faint mt-0.5">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    )
}
