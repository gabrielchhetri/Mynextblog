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
        draft: "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200 hover:border-gray-300",
        scheduled: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:border-blue-300",
        published: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:border-green-300",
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
