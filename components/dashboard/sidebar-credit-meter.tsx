"use client"

import { motion } from "framer-motion"
import { Zap, Plus } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface SidebarCreditMeterProps {
    used: number
    total: number
    onUpgradeClick?: () => void
    isCollapsed?: boolean
    planType?: "lifetime" | "monthly"
    resetDate?: string
}

export function SidebarCreditMeter({ used, total, onUpgradeClick, isCollapsed, planType = "lifetime", resetDate }: SidebarCreditMeterProps) {
    const remaining = Math.max(total - used, 0)
    const percentageRemaining = (remaining / total) * 100

    const isHealthy = percentageRemaining > 50
    const isWarning = percentageRemaining <= 50 && percentageRemaining >= 20
    const isCritical = percentageRemaining < 20

    const getBarGradient = () => {
        if (isCritical) return "from-red-500 to-red-400"
        if (isWarning) return "from-amber-500 to-amber-400"
        return "from-violet to-teal"
    }

    const getTextColor = () => {
        if (isCritical) return "text-red-400"
        if (isWarning) return "text-amber-400"
        return "text-teal"
    }

    const getStatusMessage = () => {
        if (isCritical) return "Almost out; top up to keep publishing"
        if (isWarning) return "Running low; consider topping up"
        const postsRemaining = Math.floor(remaining / 13)
        return `~${postsRemaining} posts remaining`
    }

    if (isCollapsed) {
        return (
            <TooltipProvider>
                <div className="flex flex-col items-center py-4 border-t border-border mx-2 mt-auto">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="relative cursor-help">
                                <Zap className={`h-4 w-4 ${getTextColor()}`} />
                                {isCritical && (
                                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                                    </span>
                                )}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="bg-surface-2 border-border text-ink-soft">
                            <p className="font-semibold">{remaining} Credits Remaining</p>
                            <p className="text-[10px] text-ink-faint">{getStatusMessage()}</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>
        )
    }

    return (
        <TooltipProvider>
            <div className="px-4 py-5 mt-auto border-t border-border">
                <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-ink-faint">Credits</span>
                    <span className={`text-[10px] font-bold tabular-nums ${getTextColor()}`}>
                        {remaining}
                    </span>
                </div>

                <div className="mb-1">
                    <span className="text-[10px] text-ink-faint">
                        {used.toLocaleString()} of {total.toLocaleString()} {planType}
                        {resetDate && ` · resets ${resetDate}`}
                    </span>
                </div>

                <div className="h-1 w-full bg-surface-3 rounded-full overflow-hidden mb-2">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(remaining / total) * 100}%` }}
                        className={`h-full rounded-full bg-linear-to-r ${getBarGradient()}`}
                    />
                </div>

                <p className={`text-[9px] mb-3 ${isHealthy ? "text-ink-faint" : getTextColor()}`}>
                    {getStatusMessage()}
                </p>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={onUpgradeClick}
                            className="w-full h-8 flex items-center justify-center gap-2 rounded-lg bg-violet/10 border border-violet/15 hover:bg-violet/20 transition-colors text-[10px] font-bold uppercase tracking-wider text-violet"
                        >
                            <Plus className="h-3 w-3" />
                            Buy Top-Up Pack
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-surface-2 border-border text-ink-soft">
                        <p className="text-[10px] font-medium">Add credits any time, same cost per post in all 6 languages.</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    )
}
