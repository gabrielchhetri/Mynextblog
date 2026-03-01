"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Trash2, Tag, Download, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useContentStore } from "@/lib/content-store"
import { STATUS_CONFIG, type ContentStatus, type ContentItem } from "@/lib/content-types"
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
import { useState } from "react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface BulkActionBarProps {
    onStatusChange?: (ids: number[], status: ContentStatus) => void
    onDelete?: (ids: number[]) => void
    forceSelectedCount?: number
    forceSelectedItems?: ContentItem[]
    onClearSelection?: () => void
}

export function BulkActionBar({
    onStatusChange,
    onDelete,
    forceSelectedCount,
    forceSelectedItems,
    onClearSelection
}: BulkActionBarProps) {
    const { selectedIds: internalSelectedIds, clearSelection: internalClearSelection, getSelectedItems: internalGetSelectedItems } = useContentStore()
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const selectedCount = forceSelectedCount !== undefined ? forceSelectedCount : internalSelectedIds.size
    const selectedItems = forceSelectedItems !== undefined ? forceSelectedItems : internalGetSelectedItems()
    const clearSelection = onClearSelection || internalClearSelection

    if (selectedCount === 0) {
        return null
    }

    const handleStatusChange = (status: ContentStatus) => {
        const ids = forceSelectedItems ? forceSelectedItems.map(i => i.id) : Array.from(internalSelectedIds)
        onStatusChange?.(ids, status)
        toast.success(`Updated ${ids.length} items to ${STATUS_CONFIG[status].label}`)
        clearSelection()
    }

    const handleDelete = () => {
        const ids = forceSelectedItems ? forceSelectedItems.map(i => i.id) : Array.from(internalSelectedIds)
        onDelete?.(ids)
        setShowDeleteConfirm(false)
        clearSelection()
    }

    const handleExport = () => {
        const csv = [
            ['Title', 'Status', 'SEO Score', 'Keyword', 'Word Count', 'Updated'].join(','),
            ...selectedItems.map((item: ContentItem) => [
                `"${item.title}"`,
                item.status,
                item.seoScore,
                `"${item.targetKeyword || ''}"`,
                item.wordCount,
                item.updatedAt
            ].join(','))
        ].join('\n')

        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `content-export-${new Date().toISOString().split('T')[0]}.csv`
        a.click()
        URL.revokeObjectURL(url)

        toast.success(`Exported ${selectedItems.length} items`)
    }

    return (
        <>
            <AnimatePresence>
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    whileHover={{ scale: 1.02, rotateX: 2 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
                    style={{ perspective: 1000 }}
                >
                    <div className="bg-card border border-white/[0.05] rounded-3xl p-1.5 shadow-2xl flex items-center gap-1">
                        {/* Selection count */}
                        <div className="bg-primary px-6 h-16 rounded-2xl flex items-center justify-between shadow-2xl">
                            <span className="font-semibold text-primary">{selectedCount}</span>
                            <span className="text-sm text-muted-foreground">selected</span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            {/* Change Status */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="bg-transparent border-white/10 text-white hover:bg-white/10 rounded-xl h-10 font-bold px-4">
                                        <RefreshCw className="w-4 h-4 mr-2" />
                                        Update Status
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="rounded-xl border-white/10 bg-background">
                                    {(Object.keys(STATUS_CONFIG) as ContentStatus[]).map(status => (
                                        <DropdownMenuItem
                                            key={status}
                                            onClick={() => handleStatusChange(status)}
                                            className="font-bold flex items-center gap-2"
                                        >
                                            <span
                                                className={cn(
                                                    "w-2 h-2 rounded-full",
                                                    STATUS_CONFIG[status].bgColor.replace('-100', '-500')
                                                )}
                                            />
                                            {STATUS_CONFIG[status].label}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <Button variant="outline" size="sm" className="bg-transparent border-white/10 text-white hover:bg-white/10 rounded-xl h-10 font-bold px-4">
                                <Tag className="w-4 h-4 mr-2" />
                                Tag Selected
                            </Button>

                            <Button variant="outline" size="sm" className="bg-transparent border-white/10 text-white hover:bg-white/10 rounded-xl h-10 font-bold px-4" onClick={handleExport}>
                                <Download className="w-4 h-4 mr-2" />
                                Export CSV
                            </Button>

                            <Button
                                variant="outline"
                                size="sm"
                                className="bg-transparent border-red-500/30 text-red-500 hover:bg-red-500/10 rounded-xl h-10 font-bold px-4"
                                onClick={() => setShowDeleteConfirm(true)}
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Trash
                            </Button>
                        </div>

                        <button
                            className="ml-4 p-2 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
                            onClick={clearSelection}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Delete confirmation */}
            <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete {selectedCount} items?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the selected
                            {selectedCount === 1 ? ' post' : ' posts'} and remove them from our servers.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
                        >
                            Delete {selectedCount} {selectedCount === 1 ? 'item' : 'items'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}
