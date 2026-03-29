"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FileText, MoreHorizontal, Pencil, Trash2, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"
import { type ContentItem } from "@/lib/content-types"
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog"

interface RecentDraftsProps {
    drafts: ContentItem[]
    isLoading: boolean
    onDelete?: (id: number) => void
}

export function RecentDrafts({ drafts, isLoading, onDelete }: RecentDraftsProps) {
    const router = useRouter()
    const [deleteTarget, setDeleteTarget] = useState<number | null>(null)

    const displayDrafts = drafts.slice(0, 5).map(d => ({
        ...d,
        credits_used: Math.ceil((d.wordCount || 0) / 500) || 1
    }))

    const formatDate = (dateStr: string | null) => {
        if (!dateStr) return "—"
        const d = new Date(dateStr)
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    }

    return (
        <Card className="border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none overflow-hidden">
            <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
                <h3 className="text-sm font-display font-bold text-ink">Recent Posts</h3>
                <Button variant="outline" size="sm" className="h-8 text-[11px] font-semibold rounded-lg" onClick={() => router.push('/dashboard/content')}>
                    View All
                </Button>
            </div>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/40">
                                <th className="px-6 py-3 text-[11px] font-semibold text-ink-muted">Title</th>
                                <th className="px-6 py-3 text-[11px] font-semibold text-ink-muted">Status</th>
                                <th className="px-6 py-3 text-[11px] font-semibold text-ink-muted">Date</th>
                                <th className="px-6 py-3 text-right text-[11px] font-semibold text-ink-muted">Words</th>
                                <th className="w-10"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                [1, 2, 3].map(i => (
                                    <tr key={i} className="animate-pulse border-b border-border/30 last:border-0">
                                        <td colSpan={5} className="px-6 py-4"><div className="h-4 bg-surface-2 rounded w-1/2"></div></td>
                                    </tr>
                                ))
                            ) : displayDrafts.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
                                            <div className="relative">
                                                <div className="h-16 w-16 rounded-2xl bg-surface-2 border-2 border-dashed border-border flex items-center justify-center">
                                                    <FileText className="h-7 w-7 text-ink-faint" />
                                                </div>
                                                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-violet shadow-sm">
                                                    <span className="text-white text-xs font-bold">+</span>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5">
                                                <p className="text-sm font-bold text-ink">No posts yet</p>
                                                <p className="text-xs text-ink-muted max-w-55 leading-relaxed">
                                                    Generate your first post to get started.
                                                </p>
                                            </div>
                                            <Button
                                                size="sm"
                                                className="h-9 gap-2 bg-ink px-5 text-xs font-semibold text-white shadow-sm hover:bg-ink/90 dark-btn"
                                                onClick={() => router.push('/dashboard/new')}
                                            >
                                                <FileText className="h-3.5 w-3.5" />
                                                Generate First Post
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ) : displayDrafts.map((draft) => (
                                <tr
                                    key={draft.id}
                                    className="border-b border-border/30 last:border-0 group cursor-pointer hover:bg-surface-2/50 transition-colors"
                                    onClick={() => router.push(`/editor/${draft.id}`)}
                                >
                                    <td className="px-6 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 transition-colors group-hover:bg-surface-3">
                                                <FileText className="h-4 w-4 text-ink-muted group-hover:text-violet transition-colors" />
                                            </div>
                                            <span className="text-[13px] font-medium text-ink truncate max-w-50">{draft.title || "Untitled draft"}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md ${
                                            draft.status === 'published' ? 'bg-teal/10 text-teal' : 'bg-amber-400/10 text-amber-500'
                                        }`}>
                                            {draft.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3.5">
                                        <span className="text-[12px] text-ink-muted">{formatDate(draft.updatedAt)}</span>
                                    </td>
                                    <td className="px-6 py-3.5 text-right">
                                        <span className="text-[12px] font-medium text-ink-muted tabular-nums">{draft.wordCount || 0}</span>
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label="Post actions"
                                                    className="h-8 w-8 text-ink-faint md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="w-40">
                                                <DropdownMenuItem
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        router.push(`/editor/${draft.id}`)
                                                    }}
                                                >
                                                    <Pencil className="h-3.5 w-3.5 mr-2" />
                                                    Edit
                                                </DropdownMenuItem>
                                                {draft.status === 'published' && (
                                                    <DropdownMenuItem
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            router.push(`/editor/${draft.id}`)
                                                        }}
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5 mr-2" />
                                                        View Post
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuItem
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setDeleteTarget(draft.id)
                                                    }}
                                                    className="text-red-600"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5 mr-2" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>

            <ConfirmDeleteDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => !open && setDeleteTarget(null)}
                onConfirm={() => {
                    if (deleteTarget !== null) {
                        onDelete?.(deleteTarget)
                        setDeleteTarget(null)
                    }
                }}
                title="Delete this draft?"
                description="This draft will be permanently removed. This action cannot be undone."
            />
        </Card>
    )
}
