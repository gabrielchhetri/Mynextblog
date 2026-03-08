"use client"

import { cn } from "@/lib/utils"

interface SeoScoreIndicatorProps {
    score: number
    showLabel?: boolean
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

function getScoreColor(score: number): { text: string; bg: string; ring: string } {
    if (score >= 70) {
        return {
            text: 'text-teal dark:text-teal-light',
            bg: 'bg-teal-light dark:bg-teal-dim',
            ring: 'ring-teal/20'
        }
    }
    if (score >= 40) {
        return {
            text: 'text-gold dark:text-gold-light',
            bg: 'bg-gold-light dark:bg-gold-dim',
            ring: 'ring-gold/20'
        }
    }
    return {
        text: 'text-red dark:text-red-light',
        bg: 'bg-red-light dark:bg-red-dim',
        ring: 'ring-red/20'
    }
}

function getScoreLabel(score: number): string {
    if (score >= 80) return 'Excellent'
    if (score >= 70) return 'Good'
    if (score >= 50) return 'Fair'
    if (score >= 40) return 'Needs Work'
    return 'Poor'
}

const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-sm px-2 py-0.5',
    lg: 'text-base px-2.5 py-1',
}

export function SeoScoreIndicator({
    score,
    showLabel = false,
    size = 'sm',
    className
}: SeoScoreIndicatorProps) {
    const colors = getScoreColor(score)
    const label = getScoreLabel(score)

    return (
        <div className={cn("inline-flex items-center gap-1.5", className)}>
            <span
                className={cn(
                    "inline-flex items-center justify-center rounded-md font-semibold tabular-nums ring-1",
                    colors.text,
                    colors.bg,
                    colors.ring,
                    sizeClasses[size]
                )}
            >
                {score}
            </span>
            {showLabel && (
                <span className={cn("text-xs", colors.text)}>
                    {label}
                </span>
            )}
        </div>
    )
}

// Compact version for table cells
export function SeoScoreCell({ score }: { score: number }) {
    const colors = getScoreColor(score)

    return (
        <div className="flex items-center gap-2">
            {/* Progress bar */}
            <div className="w-16 h-1.5 rounded-full bg-surface overflow-hidden">
                <div
                    className={cn(
                        "h-full rounded-full transition-all duration-300",
                        score >= 70 ? 'bg-teal' : score >= 40 ? 'bg-gold' : 'bg-red'
                    )}
                    style={{ width: `${score}%` }}
                />
            </div>
            <span className={cn("text-sm font-medium tabular-nums min-w-[2rem]", colors.text)}>
                {score}
            </span>
        </div>
    )
}
