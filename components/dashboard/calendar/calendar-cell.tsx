import React from "react"
import { format, isSameMonth, isToday } from "date-fns"
import { cn } from "@/lib/utils"
import { Plus } from "lucide-react"
import { EventCard } from "./event-card"

interface CalendarCellProps {
    date: Date
    currentMonth: Date
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    events?: any[]
    onAddEvent?: (date: Date) => void
}

export function CalendarCell({ date, currentMonth, events = [], onAddEvent }: CalendarCellProps) {
    const isCurrentMonth = isSameMonth(date, currentMonth)
    const isTodayDate = isToday(date)

    return (
        <div
            className={cn(
                "min-h-[120px] p-3 border-r border-b border-muted/30 relative group transition-all duration-300",
                !isCurrentMonth ? "bg-muted/5 opacity-40" : "bg-background",
                isTodayDate && "bg-primary/[0.02]"
            )}
        >
            {/* Header of the cell (Date + Add Button) */}
            <div className="flex justify-between items-center mb-3">
                <span className={cn(
                    "text-[11px] font-bold tracking-tighter w-6 h-6 flex items-center justify-center rounded-lg transition-all duration-300",
                    isTodayDate
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-110"
                        : "text-muted-foreground group-hover:text-foreground"
                )}>
                    {format(date, 'd')}
                </span>

                <button
                    onClick={(e) => { e.stopPropagation(); onAddEvent?.(date); }}
                    className="opacity-0 group-hover:opacity-100 bg-muted/50 hover:bg-primary/10 hover:text-primary p-1.5 rounded-lg transition-all duration-200"
                >
                    <Plus className="w-3 h-3" />
                </button>
            </div>

            {/* Events List */}
            <div className="space-y-1.5">
                {events.map((event) => (
                    <EventCard
                        key={event.id}
                        title={event.title}
                        status={event.status}
                        time={event.time}
                        onClick={event.onClick}
                    />
                ))}
            </div>
        </div>
    )
}
