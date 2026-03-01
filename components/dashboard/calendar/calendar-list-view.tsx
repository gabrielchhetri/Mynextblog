"use client"

import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { FileText, Edit, ExternalLink, MoreHorizontal, Trash2 } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface CalendarEvent {
    id: string
    title: string
    status: 'draft' | 'scheduled' | 'published' | 'failed'
    created_at: string
    scheduled_at?: string
}

interface CalendarListViewProps {
    events: CalendarEvent[]
    onEventClick: (event: CalendarEvent) => void
    onDelete: (id: string) => void
}

const statusStyles: Record<string, string> = {
    draft: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    scheduled: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    published: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    failed: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
}

export function CalendarListView({ events, onEventClick, onDelete }: CalendarListViewProps) {
    if (events.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[400px]">
                <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="w-20 h-20 mx-auto rounded-3xl bg-muted/20 flex items-center justify-center border border-muted/10 shadow-inner-sm">
                        <FileText className="w-10 h-10 text-muted-foreground/30" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-lg font-bold tracking-tight">No posts found</p>
                        <p className="text-sm text-muted-foreground">Your content library is empty. Start creating today.</p>
                    </div>
                    <Button variant="outline" className="rounded-xl font-bold text-xs h-10 px-6 border-muted/30 hover:bg-muted/50 transition-all duration-300">
                        Create First Post
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 overflow-auto rounded-2xl border border-muted/20 bg-card shadow-xl">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-muted/10">
                        <TableHead className="w-[40px] px-6">
                            <Checkbox className="rounded-md border-muted/40 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                        </TableHead>
                        <TableHead className="min-w-[300px] font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-5">Title & Content</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-5">Status</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-5">Date</TableHead>
                        <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-5">Type</TableHead>
                        <TableHead className="w-[80px] text-right py-5 px-6"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {events.map((event, index) => {
                        const dateObj = event.scheduled_at ? new Date(event.scheduled_at) : new Date(event.created_at)
                        const status = event.status || 'draft'

                        return (
                            <TableRow
                                key={event.id}
                                className="group cursor-pointer hover:bg-primary/[0.02] border-muted/10 transition-all duration-300"
                                onClick={() => onEventClick(event)}
                            >
                                <TableCell className="px-6" onClick={(e) => e.stopPropagation()}>
                                    <Checkbox className="rounded-md border-muted/40 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                                </TableCell>
                                <TableCell className="py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:scale-110 transition-transform duration-500">
                                            <FileText className="w-5 h-5 text-primary/60" />
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="font-bold tracking-tight text-sm group-hover:text-primary transition-colors">{event.title || 'Untitled Post'}</p>
                                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">ID: {event.id.split('-')[0]}...</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className={`rounded-lg px-2 py-0.5 text-[9px] font-black tracking-widest border shadow-sm transition-all duration-500 ${statusStyles[status]}`}>
                                        {status.toUpperCase()}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold tracking-tight">{format(dateObj, 'MMM d, yyyy')}</span>
                                        <span className="text-[10px] text-muted-foreground font-medium">{format(dateObj, 'h:mm a')}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="rounded-lg border-muted/30 text-[9px] font-bold text-muted-foreground uppercase tracking-widest bg-muted/5">
                                        BLOG POST
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right px-6" onClick={(e) => e.stopPropagation()}>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                                                <MoreHorizontal className="w-5 h-5" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-48 rounded-2xl border-muted/20 bg-card p-2 shadow-2xl">
                                            <DropdownMenuItem onClick={() => window.location.href = `/editor/${event.id}`} className="rounded-xl h-10 font-bold text-xs gap-3">
                                                <Edit className="w-4 h-4 text-blue-500" />
                                                Edit Content
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => window.open(`/blog/${event.id}`, '_blank')} className="rounded-xl h-10 font-bold text-xs gap-3">
                                                <ExternalLink className="w-4 h-4 text-emerald-500" />
                                                Preview Post
                                            </DropdownMenuItem>
                                            <div className="my-1 border-t border-muted/10" />
                                            <DropdownMenuItem onClick={() => onDelete(event.id)} className="rounded-xl h-10 font-bold text-xs gap-3 text-rose-500 focus:text-rose-500 focus:bg-rose-500/10">
                                                <Trash2 className="w-4 h-4" />
                                                Delete Permanent
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </div>
    )
}
