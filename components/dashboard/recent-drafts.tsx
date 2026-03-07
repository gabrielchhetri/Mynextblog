"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FileText, MoreHorizontal, Pencil, Trash2, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase-client"
import { type ContentItem } from "@/lib/content-types"

interface RecentDraftsProps {
    drafts: ContentItem[]
    isLoading: boolean
    onDelete?: (id: number) => void
}

export function RecentDrafts({ drafts, isLoading, onDelete }: RecentDraftsProps) {
    const router = useRouter()

    // Process drafts for display
    const displayDrafts = drafts.slice(0, 5).map(d => ({
        ...d,
        credits_used: Math.ceil((d.wordCount || 0) / 500) || 1 // Estimate: 1 credit per 500 words
    }))

    return (
        <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl overflow-hidden">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
                <h3 className="text-sm font-display font-bold text-ink">Recent Posts</h3>
                <Button variant="outline" size="sm" className="h-8 text-[11px] font-bold" onClick={() => router.push('/dashboard/content')}>
                    View All
                </Button>
            </div>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/[0.04] bg-white/[0.02]">
                                <th className="px-5 py-3 text-[10px] font-mono font-medium uppercase tracking-wider text-white/35">Title</th>
                                <th className="px-5 py-3 text-[10px] font-mono font-medium uppercase tracking-wider text-white/35">Status</th>
                                <th className="px-5 py-3 text-[10px] font-mono font-medium uppercase tracking-wider text-white/35 text-center">Credits</th>
                                <th className="px-5 py-3 text-[10px] font-mono font-medium uppercase tracking-wider text-white/35 text-right">Words</th>
                                <th className="w-10"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                [1, 2, 3].map(i => (
                                    <tr key={i} className="animate-pulse border-b border-border last:border-0">
                                        <td colSpan={5} className="px-5 py-4"><div className="h-4 bg-bg rounded w-1/2"></div></td>
                                    </tr>
                                ))
                            ) : displayDrafts.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-4">
                                            <div className="relative">
                                                <div className="h-16 w-16 rounded-2xl bg-bg border-2 border-dashed border-border flex items-center justify-center">
                                                    <FileText className="h-7 w-7 text-ink-faint" />
                                                </div>
                                                <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                                                    <span className="text-white text-xs font-black">+</span>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5">
                                                <p className="text-sm font-black text-ink">No posts in this workspace</p>
                                                <p className="text-xs text-ink-muted max-w-55 leading-relaxed">
                                                    This workspace is empty. Generate your first post to get started.
                                                </p>
                                            </div>
                                            <Button
                                                size="sm"
                                                className="h-9 px-5 text-xs font-bold shadow-lg shadow-primary/20 gap-2 bg-primary hover:bg-primary/90"
                                                onClick={() => router.push('/dashboard/new')}
                                            >
                                                <FileText className="h-3.5 w-3.5" />
                                                Generate First Post
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ) : displayDrafts.map((draft, idx) => (
                                <motion.tr
                                    key={draft.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                    className="border-b border-border last:border-0 group cursor-pointer"
                                    onClick={() => router.push(`/editor/${draft.id}`)}
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded bg-surface-2 flex items-center justify-center shrink-0 group-hover:bg-surface-3 transition-colors">
                                                <FileText className="h-4 w-4 text-ink-muted group-hover:text-primary transition-colors" />
                                            </div>
                                            <span className="text-xs font-bold text-ink truncate max-w-50">{draft.title || "Untitled draft"}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${draft.status === 'published' ? 'bg-teal/10 text-teal' : 'bg-amber-400/10 text-amber-400'
                                            }`}>
                                            {draft.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-center">
                                        <span className="text-xs font-mono font-bold text-ink-muted">{draft.credits_used}</span>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <span className="text-xs font-mono font-bold text-ink-muted">{draft.wordCount || 0}</span>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-ink-faint"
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
                                                {draft.status === 'published' && draft.publishedDate && (
                                                    <DropdownMenuItem
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            console.log('View published post')
                                                        }}
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5 mr-2" />
                                                        View Live
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuItem
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        if (confirm('Delete this draft?')) {
                                                            onDelete?.(draft.id)
                                                        }
                                                    }}
                                                    className="text-red-600"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5 mr-2" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    )
}
