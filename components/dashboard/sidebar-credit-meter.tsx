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

    // Thresholds based on Remaining credits
    const isHealthy = percentageRemaining > 50
    const isWarning = percentageRemaining <= 50 && percentageRemaining >= 20
    const isCritical = percentageRemaining < 20

    const getStatusColor = () => {
        if (isCritical) return "bg-red-500"
        if (isWarning) return "bg-gold"
        return "bg-teal-500"
    }

    const getTextColor = () => {
        if (isCritical) return "text-red-500"
        if (isWarning) return "text-gold"
        return "text-teal-500"
    }

    const getStatusMessage = () => {
        if (isCritical) return "Almost out; top up to keep publishing"
        if (isWarning) return "Running low; consider topping up"
        const postsRemaining = Math.floor(remaining / 13) // ~13 credits per post as per doc
        return `~${postsRemaining} posts remaining at current pace`
    }

    if (isCollapsed) {
        return (
            <TooltipProvider>
                <div className="flex flex-col items-center py-4 border-t border-muted/20 mx-2 mt-auto">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="relative cursor-help">
                                <Zap className={`h-5 w-5 ${getTextColor()}`} />
                                {isCritical && (
                                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                    </span>
                                )}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                            <p className="font-bold">{remaining} Credits Remaining</p>
                            <p className="text-[10px] text-muted-foreground">{getStatusMessage()}</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>
        )
    }

    return (
        <TooltipProvider>
            <div className="px-4 py-6 mt-auto border-t border-muted/20">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Credits Remaining</span>
                    <span className={`text-[10px] font-black tabular-nums ${getTextColor()}`}>
                        {remaining}
                    </span>
                </div>

                <div className="mb-1">
                    <span className="text-[10px] font-bold text-muted-foreground/40">
                        {used.toLocaleString()} of {total.toLocaleString()} {planType}
                        {resetDate && ` · resets ${resetDate}`}
                    </span>
                </div>

                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mb-2">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(remaining / total) * 100}%` }}
                        className={`h-full rounded-full ${getStatusColor()}`}
                    />
                </div>

                <p className={`text-[9px] font-bold mb-4 ${isHealthy ? "text-muted-foreground/40" : getTextColor()}`}>
                    {getStatusMessage()}
                </p>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                            onClick={onUpgradeClick}
                            className="w-full h-9 flex items-center justify-center gap-2 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors text-[10px] font-black uppercase tracking-widest text-primary"
                        >
                            <Plus className="h-3 w-3" />
                            + Buy Top-Up Pack
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                        <p className="text-[10px] font-medium">Add credits any time, same cost per post in all 6 languages.</p>
                    </TooltipContent>
                </Tooltip>
            </div>
        </TooltipProvider>
    )
}
