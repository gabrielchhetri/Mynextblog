"use client"

import { useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useWorkspace } from "@/lib/workspace-context"
import { Button } from "@/components/ui/button"
import { Plus, LayoutGrid, List as ListIcon, Loader2, RefreshCw } from "lucide-react"
import { createClient } from "@/lib/supabase-client"
import { toast } from "sonner"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// New components
import { useContentStore } from "@/lib/content-store"
import type { ContentItem, ContentStatus } from "@/lib/content-types"
import { ContentStats } from "@/components/content/content-stats"
import { ContentGrid } from "@/components/content/content-grid"
import { ContentTable } from "@/components/content/content-table"
import { ContentFilters } from "@/components/content/content-filters"
import { SavedViewsTabs } from "@/components/content/saved-views-tabs"
import { BulkActionBar } from "@/components/content/bulk-action-bar"
import { ContentPreviewPanel } from "@/components/content/content-preview-panel"
import { ContentEmptyState } from "@/components/content/content-empty-state"
import { useState } from "react"

export default function ContentPage() {
    const router = useRouter()
    const supabase = createClient()

    // Zustand store
    const {
        items,
        setItems,
        isLoading,
        setLoading,
        viewMode,
        setViewMode,
        getFilteredItems,
        selectedIds,
    } = useContentStore()

    // Local state for delete confirmation
    const [deleteIds, setDeleteIds] = useState<number[]>([])

    // Fetch drafts on mount
    useEffect(() => {
        fetchDrafts()
    }, [])

    const fetchDrafts = async () => {
        setLoading(true)
        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()

            if (authError || !user) {
                console.error("Auth Error:", authError)
                return
            }

            const { data, error } = await supabase
                .from("drafts")
                .select("*")
                .eq("user_id", user.id)
                .order("updated_at", { ascending: false })

            if (error) {
                console.error("Supabase Error:", error)
                toast.error("Failed to load content")
            } else {
                // Transform to ContentItem format
                const contentItems: ContentItem[] = (data || []).map(draft => ({
                    id: draft.id,
                    title: draft.title || "Untitled Draft",
                    slug: draft.slug,
                    status: mapStatus(draft.status),
                    seoScore: draft.seo_score || calculateMockSeoScore(draft),
                    targetKeyword: draft.target_keyword || "",
                    wordCount: draft.word_count || countWords(draft.content),
                    tags: draft.tags || [],
                    scheduledDate: draft.scheduled_at || null,
                    publishedDate: draft.published_at || null,
                    createdAt: draft.created_at,
                    updatedAt: draft.updated_at,
                    userId: draft.user_id,
                    workspace_id: draft.workspace_id,
                    excerpt: draft.excerpt || extractExcerpt(draft.content),
                    content: draft.content,
                }))
                setItems(contentItems)
            }
        } catch (err) {
            console.error("Fetch Exception:", err)
        } finally {
            setLoading(false)
        }
    }

    // Get filtered items from store
    const filteredItems = useMemo(() => getFilteredItems(), [items, getFilteredItems])

    // Handlers
    const { workspaces } = useWorkspace()

    const handleMoveToWorkspace = async (id: number, workspaceId: string) => {
        try {
            const { error } = await supabase
                .from('drafts')
                .update({ workspace_id: workspaceId })
                .eq('id', id)

            if (error) throw error

            setItems(items.map(item =>
                item.id === id ? { ...item, workspace_id: workspaceId } : item
            ))

            const workspace = workspaces.find(w => w.id === workspaceId)
            toast.success(`Moved to "${workspace?.name}"`)
        } catch (error) {
            toast.error('Failed to move post')
        }
    }

    const handleNewPost = () => {
        router.push("/dashboard/new")
    }

    const handleStatusChange = async (id: number, status: ContentStatus) => {
        try {
            const { error } = await supabase
                .from("drafts")
                .update({ status: status === 'published' ? 'published' : status })
                .eq("id", id)

            if (error) throw error

            // Update local state
            setItems(items.map(item =>
                item.id === id ? { ...item, status } : item
            ))

            toast.success(`Status updated to ${status}`)
        } catch (error) {
            console.error("Error updating status:", error)
            toast.error("Failed to update status")
        }
    }

    const handleBulkStatusChange = async (ids: number[], status: ContentStatus) => {
        try {
            const { error } = await supabase
                .from("drafts")
                .update({ status })
                .in("id", ids)

            if (error) throw error

            setItems(items.map(item =>
                ids.includes(item.id) ? { ...item, status } : item
            ))
        } catch (error) {
            console.error("Error updating statuses:", error)
            toast.error("Failed to update statuses")
        }
    }

    const handleDelete = async (id: number) => {
        setDeleteIds([id])
    }

    const handleBulkDelete = async (ids: number[]) => {
        setDeleteIds(ids)
    }

    const confirmDelete = async () => {
        try {
            const { error } = await supabase
                .from("drafts")
                .delete()
                .in("id", deleteIds)

            if (error) throw error

            setItems(items.filter(item => !deleteIds.includes(item.id)))
            toast.success(`Deleted ${deleteIds.length} item${deleteIds.length > 1 ? 's' : ''}`)
        } catch (error) {
            console.error("Error deleting:", error)
            toast.error("Failed to delete")
        } finally {
            setDeleteIds([])
        }
    }

    const handleContentRefresh = async () => {
        const toastId = toast.loading("Syncing library and auditing content...")
        try {
            const response = await fetch("/api/refresh/audit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ maxPosts: 5 })
            })
            const data = await response.json()
            if (data.success) {
                toast.success(data.message, { id: toastId })
                console.log("[Refresh Results]", data.results)
                // In a real scenario, we'd update a 'refresh_results' state or table here
            } else {
                toast.error(data.message, { id: toastId })
            }
        } catch (error) {
            toast.error("Failed to connect to refresh service", { id: toastId })
        }
    }

    // Loading State
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Page Header */}
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between py-2">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight">Content Library</h1>
                    <p className="text-muted-foreground mt-1 font-medium">
                        Manage, track, and optimize your publications.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        onClick={handleContentRefresh}
                        className="h-10 border-muted-foreground/10 hover:bg-muted/50 rounded-xl px-4 font-semibold text-xs"
                    >
                        <RefreshCw className="mr-2 h-3.5 w-3.5 text-primary group-hover:animate-spin" />
                        Sync & Refresh
                    </Button>
                    <Button
                        onClick={handleNewPost}
                        className="h-10 bg-primary hover:bg-primary/90 rounded-xl px-6 font-bold text-xs shadow-lg shadow-primary/20"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Create New
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <ContentStats drafts={items.map(i => ({
                ...i,
                views: '0',
                updated_at: i.updatedAt
            }))} />

            {/* Empty State - when no content at all */}
            {items.length === 0 ? (
                <ContentEmptyState type="empty" onCreateNew={handleNewPost} />
            ) : (
                <div className="space-y-6">
                    {/* Saved Views Tabs & View Toggle Row */}
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                        <SavedViewsTabs />

                        <div className="flex items-center p-1 bg-muted/50 rounded-xl border border-muted-foreground/5">
                            {[
                                { id: 'table', label: 'Table', icon: ListIcon },
                                { id: 'grid', label: 'Grid', icon: LayoutGrid },
                            ].map((mode) => (
                                <Button
                                    key={mode.id}
                                    variant={viewMode === mode.id ? 'secondary' : 'ghost'}
                                    size="sm"
                                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                    onClick={() => setViewMode(mode.id as any)}
                                    className={`h-8 px-4 text-xs font-medium transition-all duration-200 ${viewMode === mode.id
                                        ? 'bg-background shadow-sm text-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <mode.icon className="w-3.5 h-3.5 mr-2" />
                                    {mode.label}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="w-full">
                        <ContentFilters
                            totalCount={items.length}
                            filteredCount={filteredItems.length}
                        />
                    </div>

                    {/* Content Display */}
                    {filteredItems.length === 0 ? (
                        <ContentEmptyState type="no-results" />
                    ) : viewMode === 'table' ? (
                        <ContentTable
                            items={filteredItems}
                            onDelete={handleDelete}
                            onStatusChange={handleStatusChange}
                            onMoveToWorkspace={handleMoveToWorkspace}
                            workspaces={workspaces}
                        />
                    ) : (
                        <ContentGrid
                            drafts={filteredItems.map(i => ({
                                ...i,
                                updated_at: i.updatedAt,
                                views: '0'
                            }))}
                            onDelete={handleDelete}
                        />
                    )}
                </div>
            )}

            {/* Bulk Action Bar */}
            <BulkActionBar
                onStatusChange={handleBulkStatusChange}
                onDelete={handleBulkDelete}
            />

            {/* Preview Panel */}
            <ContentPreviewPanel onStatusChange={handleStatusChange} />

            {/* Delete Confirmation */}
            <AlertDialog open={deleteIds.length > 0} onOpenChange={(open) => !open && setDeleteIds([])}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Delete {deleteIds.length} {deleteIds.length === 1 ? 'item' : 'items'}?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the selected
                            content and remove it from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={confirmDelete}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

// Helper functions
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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function calculateMockSeoScore(draft: any): number {
    // Mock SEO score based on content completeness
    let score = 30
    if (draft.title && draft.title.length > 10) score += 15
    if (draft.content && draft.content.length > 500) score += 20
    if (draft.content && draft.content.length > 1500) score += 15
    if (draft.target_keyword) score += 10
    if (draft.tags && draft.tags.length > 0) score += 10
    return Math.min(score, 100)
}

function countWords(content?: string | object | null): number {
    if (!content) return 0
    // Handle if content is an object (e.g., JSON from editor)
    if (typeof content !== 'string') return 0
    // Strip HTML tags and count words
    const text = content.replace(/<[^>]*>/g, ' ')
    return text.split(/\s+/).filter(Boolean).length
}

function extractExcerpt(content?: string | object | null): string {
    if (!content) return ''
    // Handle if content is an object (e.g., JSON from editor)
    if (typeof content !== 'string') return ''
    const text = content.replace(/<[^>]*>/g, ' ')
    return text.substring(0, 160).trim() + '...'
}
