"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
    MoreHorizontal,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    Edit,
    Trash2,
    ExternalLink,
    Calendar,
    Copy,
    ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { StatusBadge } from "./status-badge"
import { SeoScoreCell } from "./seo-score-indicator"
import { useContentStore } from "@/lib/content-store"
import type { ContentItem, ContentStatus, SortField } from "@/lib/content-types"
import { formatDistanceToNow } from "date-fns"

interface ContentTableProps {
    items: ContentItem[]
    onDelete?: (id: number) => void
    onStatusChange?: (id: number, status: ContentStatus) => void
    onMoveToWorkspace?: (id: number, workspaceId: string) => void
    workspaces?: Array<{ id: string; name: string; emoji: string; color: string }>
}

// Helper Component for Sortable Headers
const SortableHeader = ({
    field,
    children,
    className,
    sortConfig,
    onSort
}: {
    field: SortField
    children: React.ReactNode
    className?: string
    sortConfig: { field: SortField; direction: 'asc' | 'desc' }
    onSort: (field: SortField) => void
}) => {
    const isActive = sortConfig.field === field

    return (
        <TableHead className={cn("cursor-pointer select-none group", className)}>
            <button
                className="flex items-center gap-1 hover:text-foreground transition-colors"
                onClick={() => onSort(field)}
            >
                {children}
                {isActive ? (
                    sortConfig.direction === 'asc' ? (
                        <ArrowUp className="w-3.5 h-3.5 text-primary" />
                    ) : (
                        <ArrowDown className="w-3.5 h-3.5 text-primary" />
                    )
                ) : (
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                )}
            </button>
        </TableHead>
    )
}

export function ContentTable({ items, onDelete, onStatusChange, onMoveToWorkspace, workspaces }: ContentTableProps) {
    const router = useRouter()
    const {
        selectedIds,
        toggleSelection,
        selectAll,
        clearSelection,
        sortConfig,
        toggleSort,
        openPreview
    } = useContentStore()

    const allSelected = items.length > 0 && items.every(item => selectedIds.has(item.id))
    const someSelected = items.some(item => selectedIds.has(item.id)) && !allSelected

    const handleSelectAll = () => {
        if (allSelected) {
            clearSelection()
        } else {
            selectAll(items.map(item => item.id))
        }
    }

    const handleRowClick = (item: ContentItem) => {
        openPreview(item.id)
    }



    if (items.length === 0) {
        return null // Let parent handle empty state
    }

    return (
        <div className="rounded-lg border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="bg-white/4 hover:bg-white/4">
                        <TableHead className="w-12">
                            <input
                                type="checkbox"
                                checked={allSelected}
                                ref={(el) => {
                                    if (el) el.indeterminate = someSelected
                                }}
                                onChange={handleSelectAll}
                                className="rounded border-muted-foreground/30 cursor-pointer"
                            />
                        </TableHead>
                        <SortableHeader field="title" className="min-w-[250px]" sortConfig={sortConfig} onSort={toggleSort}>
                            Title
                        </SortableHeader>
                        <SortableHeader field="status" className="w-32" sortConfig={sortConfig} onSort={toggleSort}>
                            Status
                        </SortableHeader>
                        <SortableHeader field="seoScore" className="w-32" sortConfig={sortConfig} onSort={toggleSort}>
                            SEO Score
                        </SortableHeader>
                        <TableHead className="w-40">Keyword</TableHead>
                        <SortableHeader field="updatedAt" className="w-36" sortConfig={sortConfig} onSort={toggleSort}>
                            Modified
                        </SortableHeader>
                        <SortableHeader field="wordCount" className="w-24" sortConfig={sortConfig} onSort={toggleSort}>
                            Words
                        </SortableHeader>
                        <TableHead className="w-16"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {items.map((item, index) => {
                        const isSelected = selectedIds.has(item.id)

                        return (
                            <motion.tr
                                key={item.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.02 }}
                                className={cn(
                                    "group cursor-pointer border-b transition-colors",
                                    "hover:bg-white/6",
                                    isSelected && "bg-primary/5"
                                )}
                                onClick={() => handleRowClick(item)}
                            >
                                <TableCell onClick={(e) => e.stopPropagation()}>
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => toggleSelection(item.id)}
                                        className="rounded border-muted-foreground/30 cursor-pointer"
                                    />
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
                                            {item.title || "Untitled Draft"}
                                        </span>
                                        {item.tags && item.tags.length > 0 && (
                                            <div className="flex gap-1">
                                                {item.tags.slice(0, 2).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                                {item.tags.length > 2 && (
                                                    <span className="text-xs text-muted-foreground">
                                                        +{item.tags.length - 2}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell onClick={(e) => e.stopPropagation()}>
                                    <StatusBadge
                                        status={item.status as ContentStatus}
                                        editable
                                        onStatusChange={(status) => onStatusChange?.(item.id, status)}
                                    />
                                </TableCell>
                                <TableCell>
                                    <SeoScoreCell score={item.seoScore} />
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-muted-foreground line-clamp-1">
                                        {item.targetKeyword || "-"}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-muted-foreground">
                                        {formatDistanceToNow(new Date(item.updatedAt), { addSuffix: true })}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-muted-foreground tabular-nums">
                                        {item.wordCount.toLocaleString()}
                                    </span>
                                </TableCell>
                                <TableCell onClick={(e) => e.stopPropagation()}>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-48">
                                            <DropdownMenuItem
                                                onClick={() => router.push(`/editor/${item.id}`)}
                                            >
                                                <Edit className="w-4 h-4 mr-2" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => {
                                                navigator.clipboard.writeText(item.title)
                                            }}>
                                                <Copy className="w-4 h-4 mr-2" />
                                                Copy Title
                                            </DropdownMenuItem>
                                            {item.status === 'published' && (
                                                <DropdownMenuItem
                                                    onClick={() => window.open(`/blog/${item.slug || item.id}`, '_blank')}
                                                >
                                                    <ExternalLink className="w-4 h-4 mr-2" />
                                                    View Live
                                                </DropdownMenuItem>
                                            )}
                                            {item.scheduledDate && (
                                                <DropdownMenuItem>
                                                    <Calendar className="w-4 h-4 mr-2" />
                                                    Reschedule
                                                </DropdownMenuItem>
                                            )}
                                            {onMoveToWorkspace && workspaces && workspaces.length > 1 && (
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                            <ArrowRight className="h-3.5 w-3.5 mr-2" />
                                                            Move to Workspace
                                                        </DropdownMenuItem>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent side="left" className="w-48">
                                                        {workspaces
                                                            .filter(w => w.id !== item.workspace_id)
                                                            .map(workspace => (
                                                                <DropdownMenuItem
                                                                    key={workspace.id}
                                                                    onClick={() => onMoveToWorkspace(item.id, workspace.id)}
                                                                    className="flex items-center gap-2"
                                                                >
                                                                    <div
                                                                        className="h-5 w-5 rounded flex items-center justify-center text-xs"
                                                                        style={{ background: workspace.color }}
                                                                    >
                                                                        {workspace.emoji}
                                                                    </div>
                                                                    <span className="text-xs">{workspace.name}</span>
                                                                </DropdownMenuItem>
                                                            ))
                                                        }
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            )}
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                className="text-red-600 focus:text-red-600"
                                                onClick={() => onDelete?.(item.id)}
                                            >
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </motion.tr>
                        )
                    })}
                </TableBody>
            </Table>
        </div>
    )
}
