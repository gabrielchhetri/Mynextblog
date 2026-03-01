"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { X, ExternalLink, Edit, Calendar, Clock, FileText, Target, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "./status-badge"
import { SeoScoreIndicator } from "./seo-score-indicator"
import { useContentStore } from "@/lib/content-store"
import type { ContentStatus } from "@/lib/content-types"
import { format } from "date-fns"

interface ContentPreviewPanelProps {
    onStatusChange?: (id: number, status: ContentStatus) => void
}

export function ContentPreviewPanel({ onStatusChange }: ContentPreviewPanelProps) {
    const router = useRouter()
    const { previewItemId, closePreview, items } = useContentStore()

    const item = items.find(i => i.id === previewItemId)

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closePreview()
            }
        }

        if (previewItemId) {
            document.addEventListener('keydown', handleEscape)
            return () => document.removeEventListener('keydown', handleEscape)
        }
    }, [previewItemId, closePreview])

    return (
        <AnimatePresence>
            {item && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/20 dark:bg-black/40 z-40"
                        onClick={closePreview}
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-background border-l shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b">
                            <h2 className="font-semibold">Content Preview</h2>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.push(`/editor/${item.id}`)}
                                >
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={closePreview}
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Content */}
                        <ScrollArea className="flex-1">
                            <div className="p-6 space-y-6">
                                {/* Title and Status */}
                                <div className="space-y-3">
                                    <h1 className="text-2xl font-bold leading-tight">
                                        {item.title || "Untitled Draft"}
                                    </h1>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge
                                            status={item.status as ContentStatus}
                                            editable
                                            onStatusChange={(status) => onStatusChange?.(item.id, status)}
                                        />
                                        <SeoScoreIndicator score={item.seoScore} showLabel size="md" />
                                    </div>
                                </div>

                                <Separator />

                                {/* Metadata Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <MetadataItem
                                        icon={Target}
                                        label="Target Keyword"
                                        value={item.targetKeyword || "Not set"}
                                    />
                                    <MetadataItem
                                        icon={FileText}
                                        label="Word Count"
                                        value={item.wordCount.toLocaleString()}
                                    />
                                    <MetadataItem
                                        icon={Clock}
                                        label="Last Modified"
                                        value={format(new Date(item.updatedAt), 'MMM d, yyyy h:mm a')}
                                    />
                                    {item.scheduledDate && (
                                        <MetadataItem
                                            icon={Calendar}
                                            label="Scheduled For"
                                            value={format(new Date(item.scheduledDate), 'MMM d, yyyy h:mm a')}
                                        />
                                    )}
                                </div>

                                {/* Tags */}
                                {item.tags && item.tags.length > 0 && (
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Tag className="w-4 h-4" />
                                            <span>Tags</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map(tag => (
                                                <span
                                                    key={tag}
                                                    className="px-2.5 py-1 text-sm bg-muted rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <Separator />

                                {/* Excerpt */}
                                {item.excerpt && (
                                    <div className="space-y-2">
                                        <h3 className="text-sm font-medium text-muted-foreground">Excerpt</h3>
                                        <p className="text-sm leading-relaxed">{item.excerpt}</p>
                                    </div>
                                )}

                                {/* Content Preview */}
                                {item.content && typeof item.content === 'string' && (
                                    <div className="space-y-2">
                                        <h3 className="text-sm font-medium text-muted-foreground">Content Preview</h3>
                                        <div
                                            className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground"
                                            dangerouslySetInnerHTML={{
                                                __html: item.content.substring(0, 500) + '...'
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        </ScrollArea>

                        {/* Footer Actions */}
                        <div className="border-t p-4 flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                                Created {format(new Date(item.createdAt), 'MMM d, yyyy')}
                            </span>
                            {item.status === 'published' && item.slug && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => window.open(`/blog/${item.slug}`, '_blank')}
                                >
                                    <ExternalLink className="w-4 h-4 mr-2" />
                                    View Live
                                </Button>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

function MetadataItem({
    icon: Icon,
    label,
    value
}: {
    icon: React.ElementType
    label: string
    value: string
}) {
    return (
        <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Icon className="w-3.5 h-3.5" />
                {label}
            </div>
            <p className="text-sm font-medium">{value}</p>
        </div>
    )
}
