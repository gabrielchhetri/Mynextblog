"use client"

import { cn } from "@/lib/utils"
import type { ContentStatus } from "@/lib/content-types"
import { STATUS_CONFIG } from "@/lib/content-types"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Check } from "lucide-react"

interface StatusBadgeProps {
    status: ContentStatus
    editable?: boolean
    onStatusChange?: (status: ContentStatus) => void
    className?: string
}

export function StatusBadge({
    status,
    editable = false,
    onStatusChange,
    className
}: StatusBadgeProps) {
    const config = STATUS_CONFIG[status]

    const badge = (
        <span
            className={cn(
                "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors",
                config.bgColor,
                config.textColor,
                config.darkBgColor,
                config.darkTextColor,
                editable && "cursor-pointer hover:opacity-80",
                className
            )}
        >
            {config.label}
            {editable && <ChevronDown className="w-3 h-3" />}
        </span>
    )

    if (!editable) {
        return badge
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                {badge}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
                {(Object.keys(STATUS_CONFIG) as ContentStatus[]).map((statusOption) => {
                    const optionConfig = STATUS_CONFIG[statusOption]
                    return (
                        <DropdownMenuItem
                            key={statusOption}
                            onClick={(e) => {
                                e.stopPropagation()
                                onStatusChange?.(statusOption)
                            }}
                            className="flex items-center justify-between"
                        >
                            <span className="flex items-center gap-2">
                                <span
                                    className={cn(
                                        "w-2 h-2 rounded-full",
                                        optionConfig.bgColor.replace('bg-', 'bg-').replace('-100', '-500')
                                    )}
                                />
                                {optionConfig.label}
                            </span>
                            {status === statusOption && (
                                <Check className="w-4 h-4 text-primary" />
                            )}
                        </DropdownMenuItem>
                    )
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
