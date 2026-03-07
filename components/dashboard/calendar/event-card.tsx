import React from "react"
import { cn } from "@/lib/utils"

interface EventCardProps {
    title: string
    status: 'draft' | 'scheduled' | 'published'
    time?: string
    className?: string
    onClick?: () => void
}

export function EventCard({ title, status, time, className, onClick }: EventCardProps) {
    const statusStyles = {
        draft: "bg-surface-2 text-ink-muted border-border hover:bg-surface-3 hover:border-border-dk",
        scheduled: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/30",
        published: "bg-teal/10 text-teal border-teal/20 hover:bg-teal/20 hover:border-teal/30",
    }

    return (
        <div
            onClick={onClick}
            className={cn(
                "group w-full text-xs p-1.5 rounded-md border mb-1 cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md",
                statusStyles[status],
                className
            )}
        >
            <div className="font-medium truncate leading-tight">{title}</div>
            {time && <div className="text-[10px] opacity-75 mt-0.5">{time}</div>}
        </div>
    )
}
