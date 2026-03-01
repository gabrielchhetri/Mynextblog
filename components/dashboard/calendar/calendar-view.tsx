"use client"

import { useState, useEffect, useMemo } from "react"
import {
    addMonths,
    subMonths,
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isToday,
    isFuture
} from "date-fns"
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Plus, Loader2, List, LayoutGrid, Columns, Table2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalendarCell } from "./calendar-cell"
import { createClient } from "@/lib/supabase-client"
import { toast } from "sonner"
import { PostDetailModal } from "./post-detail-modal"
import { CalendarListView } from "./calendar-list-view"
import { CalendarKanbanView } from "./calendar-kanban-view"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuCheckboxItem
} from "@/components/ui/dropdown-menu"

type ViewMode = 'month' | 'week' | 'list' | 'kanban'
type StatusFilter = 'all' | 'draft' | 'scheduled' | 'published'

export function CalendarView() {
    const [currentDate, setCurrentDate] = useState(new Date())
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [events, setEvents] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(false)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [selectedEvent, setSelectedEvent] = useState<any>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [viewMode, setViewMode] = useState<ViewMode>('month')
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

    const supabase = createClient()

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))
    const resetToday = () => setCurrentDate(new Date())

    // Generate Calendar Grid
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart)
    const endDate = endOfWeek(monthEnd)

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate
    })

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    const fetchPosts = async () => {
        setIsLoading(true)
        try {
            // Fetch drafts created within the visible range or scheduled in range
            // We need a wider query or OR logic. 
            // For now, let's fetch based on GREATER of created_at OR scheduled_at (complex query)
            // Simpler: Fetch ALL drafts where created_at OR scheduled_at is in range.
            // Supabase OR syntax: .or(`created_at.gte.${start},scheduled_at.gte.${start}`)

            // To keep it simple and performant enough for small scale:
            // Select relevant fields
            const { data, error } = await supabase
                .from('drafts')
                .select('id, title, status, created_at, scheduled_at')
            // Ideally filtering would happen here, but for "all drafts" of a user, client side filter is fine for < 1000 items. 
            // Let's filter strict range if possible.
            // .gte('created_at', startDate.toISOString()) -- This misses scheduled posts in future if created long ago.
            // Let's just grab last 3 months + next 3 months?
            // Or just grab everything for now optimize later.

            if (error) throw error
            setEvents(data || [])
        } catch (error) {
            console.error(error)
            toast.error("Failed to load calendar events")
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [currentDate])

    // Group events by date using useMemo
    const eventsByDate = useMemo(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const grouped: Record<string, any[]> = {}
        events.forEach(event => {
            // Priority: Scheduled Date -> Created Date
            const dateObj = event.scheduled_at ? new Date(event.scheduled_at) : new Date(event.created_at)

            // Only include if within current view range (optional but good for cleanliness)
            if (dateObj < startDate || dateObj > endDate) return

            const dateKey = format(dateObj, 'yyyy-MM-dd')

            if (!grouped[dateKey]) grouped[dateKey] = []

            // Determine status color logic passed as "status" to card
            // If scheduled_at is present and in future -> 'scheduled'
            // If scheduled_at present and in past -> 'published' (mock logic)
            // Else 'draft'
            let displayStatus = event.status || 'draft'
            if (event.scheduled_at) {
                displayStatus = new Date(event.scheduled_at) > new Date() ? 'scheduled' : 'published'
            }

            grouped[dateKey].push({
                ...event,
                status: displayStatus,
                time: format(dateObj, 'h:mm a')
            })
        })
        return grouped
    }, [events, startDate, endDate])

    const handleAddEvent = (date: Date) => {
        window.location.href = '/dashboard/new'
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleEventClick = (event: any) => {
        setSelectedEvent(event)
        setIsModalOpen(true)
    }

    const handleDelete = async (id: string) => {
        try {
            const { error } = await supabase.from('drafts').delete().eq('id', id)
            if (error) throw error
            toast.success("Post deleted")
            fetchPosts() // Refresh
        } catch (error) {
            toast.error("Failed to delete post")
        }
    }

    const handleReschedule = async (id: string, date: Date) => {
        try {
            const { error } = await supabase
                .from('drafts')
                .update({ scheduled_at: date.toISOString() })
                .eq('id', id)

            if (error) throw error
            toast.success("Post rescheduled")
            fetchPosts()
        } catch (error) {
            toast.error("Failed to reschedule")
        }
    }

    return (
        <div className="flex flex-col h-full space-y-4">

            {/* Toolbar */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 py-2">
                {/* Left: Navigation */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold tracking-tight">
                            {format(currentDate, 'MMMM')}
                            <span className="text-muted-foreground ml-2 font-medium">{format(currentDate, 'yyyy')}</span>
                        </h2>
                        <div className="flex items-center gap-0.5 ml-4 p-1 bg-muted/50 rounded-lg">
                            <Button variant="ghost" size="icon" onClick={prevMonth} className="h-7 w-7 hover:bg-background shadow-none">
                                <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={nextMonth} className="h-7 w-7 hover:bg-background shadow-none">
                                <ChevronRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={resetToday} className="h-8 px-3 text-xs font-semibold rounded-lg bg-background shadow-sm border-muted-foreground/10">
                        Today
                    </Button>
                </div>

                {/* Center: View Toggle (Mac-style tabs) */}
                <div className="flex items-center p-1 bg-muted/50 rounded-xl border border-muted-foreground/5 self-center">
                    {[
                        { id: 'month', label: 'Month', icon: LayoutGrid },
                        { id: 'kanban', label: 'Pipeline', icon: Columns },
                        { id: 'list', label: 'List', icon: Table2 },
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

                {/* Right: Actions */}
                <div className="flex items-center gap-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-9 text-muted-foreground hover:text-foreground font-medium">
                                <Filter className="w-4 h-4 mr-2" />
                                Filter
                                {statusFilter !== 'all' && (
                                    <Badge className="ml-2 h-4 min-w-[1rem] px-1 bg-primary text-[10px]">{statusFilter.charAt(0).toUpperCase()}</Badge>
                                )}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 rounded-xl">
                            {/* ... filter items remain similar but with cleaner styling ... */}
                            <DropdownMenuLabel>Status Filter</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem checked={statusFilter === 'all'} onCheckedChange={() => setStatusFilter('all')}>All Posts</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={statusFilter === 'draft'} onCheckedChange={() => setStatusFilter('draft')}>Drafts</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={statusFilter === 'scheduled'} onCheckedChange={() => setStatusFilter('scheduled')}>Scheduled</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={statusFilter === 'published'} onCheckedChange={() => setStatusFilter('published')}>Published</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Button size="sm" className="h-9 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 px-5 font-semibold" onClick={() => window.location.href = '/dashboard/new'}>
                        <Plus className="w-4 h-4 mr-2" />
                        New Post
                    </Button>
                </div>
            </div>

            {/* Calendar Container */}
            <div className="flex-1 flex flex-col min-h-[700px] relative">
                {isLoading && (
                    <div className="absolute inset-0 bg-background/50 z-10 flex items-center justify-center rounded-2xl">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                )}

                {/* Month View */}
                {viewMode === 'month' && (
                    <div className="border border-muted/30 rounded-2xl overflow-hidden bg-card shadow-xl shadow-foreground/[0.02] flex-1 flex flex-col">
                        {/* Days Header */}
                        <div className="grid grid-cols-7 border-b border-muted/30 bg-muted/5">
                            {weekDays.map(day => (
                                <div key={day} className="py-4 text-center text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-7 flex-1 auto-rows-fr">
                            {calendarDays.map((date) => {
                                const dateKey = format(date, 'yyyy-MM-dd')
                                const dayEvents = (eventsByDate[dateKey] || []).filter(e =>
                                    statusFilter === 'all' || e.status === statusFilter
                                )

                                return (
                                    <CalendarCell
                                        key={date.toString()}
                                        date={date}
                                        currentMonth={currentDate}
                                        events={dayEvents.map(e => ({
                                            ...e,
                                            onClick: () => handleEventClick(e)
                                        }))}
                                        onAddEvent={handleAddEvent}
                                    />
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* List View */}
                {viewMode === 'list' && (
                    <CalendarListView
                        events={events.filter(e => statusFilter === 'all' || e.status === statusFilter)}
                        onEventClick={handleEventClick}
                        onDelete={handleDelete}
                    />
                )}

                {/* Kanban View */}
                {viewMode === 'kanban' && (
                    <CalendarKanbanView
                        events={events.filter(e => statusFilter === 'all' || e.status === statusFilter)}
                        onEventClick={handleEventClick}
                        onDelete={handleDelete}
                    />
                )}
            </div>

            <PostDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                post={selectedEvent}
                onDelete={handleDelete}
                onReschedule={handleReschedule}
            />
        </div>
    )
}
