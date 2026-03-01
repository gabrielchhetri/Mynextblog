"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Plus, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface CalendarKanbanViewProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    events: any[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onEventClick: (event: any) => void
    onDelete: (id: string) => void
    onStatusChange?: (id: string, newStatus: string) => void
}

const columns = [
    { id: 'idea', label: 'Inspiration', color: 'bg-muted/10' },
    { id: 'draft', label: 'Drafts', color: 'bg-amber-500/[0.03]' },
    { id: 'review', label: 'Review', color: 'bg-purple-500/[0.03]' },
    { id: 'scheduled', label: 'Scheduled', color: 'bg-blue-500/[0.03]' },
    { id: 'published', label: 'Published', color: 'bg-emerald-500/[0.03]' },
]

export function CalendarKanbanView({ events, onEventClick, onDelete }: CalendarKanbanViewProps) {
    // Group events by status
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const eventsByStatus: Record<string, any[]> = {
        idea: [],
        draft: [],
        review: [],
        scheduled: [],
        published: [],
    }

    events.forEach(event => {
        const status = event.status || 'draft'
        if (eventsByStatus[status]) {
            eventsByStatus[status].push(event)
        } else {
            eventsByStatus.draft.push(event)
        }
    })

    return (
        <div className="flex-1 overflow-x-auto custom-scrollbar">
            <div className="flex gap-6 p-1 min-w-max h-full">
                {columns.map((column) => (
                    <div
                        key={column.id}
                        className={cn(
                            "w-80 shrink-0 flex flex-col rounded-2xl border border-muted/30 overflow-hidden",
                            column.color
                        )}
                    >
                        {/* Column Header */}
                        <div className="p-4 border-b border-muted/20 flex items-center justify-between bg-background">
                            <div className="flex items-center gap-3">
                                <h3 className="font-bold text-xs uppercase tracking-widest text-muted-foreground">{column.label}</h3>
                                <div className="px-2 py-0.5 rounded-full bg-muted/50 text-[10px] font-bold">
                                    {eventsByStatus[column.id].length}
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-background">
                                <Plus className="w-4 h-4" />
                            </Button>
                        </div>

                        {/* Column Cards */}
                        <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[600px] custom-scrollbar">
                            {eventsByStatus[column.id].length === 0 ? (
                                <div className="h-32 border-2 border-dashed border-muted/50 rounded-xl flex items-center justify-center text-muted-foreground/40 text-xs font-medium italic">
                                    No items here
                                </div>
                            ) : (
                                eventsByStatus[column.id].map((event) => {
                                    const dateObj = event.scheduled_at ? new Date(event.scheduled_at) : new Date(event.created_at)

                                    return (
                                        <Card
                                            key={event.id}
                                            className="group cursor-pointer hover:shadow-xl hover:shadow-foreground/[0.05] hover:-translate-y-0.5 transition-all duration-300 bg-background border-muted/40 overflow-hidden rounded-xl"
                                            onClick={() => onEventClick(event)}
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-start gap-3">
                                                    <div className="flex-1 min-w-0 space-y-2">
                                                        <div className="flex items-center gap-2">
                                                            <div className={cn(
                                                                "w-1.5 h-1.5 rounded-full",
                                                                column.id === 'draft' ? 'bg-amber-400' :
                                                                    column.id === 'review' ? 'bg-purple-400' :
                                                                        column.id === 'scheduled' ? 'bg-blue-400' :
                                                                            column.id === 'published' ? 'bg-emerald-400' : 'bg-muted-foreground/30'
                                                            )} />
                                                            <p className="font-bold text-sm tracking-tight truncate leading-tight">
                                                                {event.title || 'Untitled Post'}
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tighter">
                                                            <FileText className="w-3 h-3" />
                                                            {format(dateObj, 'MMM d, yyyy')}
                                                        </div>
                                                    </div>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                                            <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <MoreHorizontal className="w-4 h-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="rounded-xl">
                                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); window.location.href = `/editor/${event.id}` }}>
                                                                <Edit className="w-4 h-4 mr-2" />
                                                                Edit Post
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(event.id) }} className="text-red-500 font-medium">
                                                                <Trash2 className="w-4 h-4 mr-2" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    )
                                })
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
