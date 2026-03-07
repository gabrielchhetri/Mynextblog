"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface CreditMeterProps {
    used: number
    total: number
    onUpgradeClick?: () => void
}

export function CreditMeter({ used, total, onUpgradeClick }: CreditMeterProps) {
    const percentage = Math.min((used / total) * 100, 100)

    // Color transitions: green < 50%, amber 50-80%, red > 80%
    const getColor = () => {
        if (percentage < 50) return { bg: "bg-teal", text: "text-teal" }
        if (percentage < 80) return { bg: "bg-gold", text: "text-gold" }
        return { bg: "bg-red", text: "text-red" }
    }

    const color = getColor()
    const remaining = total - used

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-white/3 backdrop-blur-xl border border-white/6 shadow-xl relative overflow-hidden group"
        >
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${color.bg.replace('bg-', 'bg-')}/10`}>
                        <Zap className={`h-4 w-4 ${color.text}`} />
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground/80">Usage Engine</span>
                </div>
                <div className="text-right">
                    <span className={`text-sm font-black ${color.text} tracking-tighter`}>
                        {remaining.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-muted-foreground ml-1 uppercase font-bold">Credits</span>
                </div>
            </div>

            <div className="relative h-1.5 bg-muted rounded-full overflow-hidden mb-3">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                    className={`absolute inset-y-0 left-0 ${color.bg} rounded-full`}
                />
            </div>

            <div className="flex items-center justify-between relative z-10">
                <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">
                        {used.toLocaleString()} used this period
                    </span>
                </div>
                {onUpgradeClick && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onUpgradeClick}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-300 text-[10px] font-bold uppercase tracking-wider"
                    >
                        <Sparkles className="h-3 w-3" />
                        Refill
                    </motion.button>
                )}
            </div>

            {/* Quick Pricing Info Tooltip style hint */}
            <div className="mt-4 pt-3 border-t border-dashed border-muted/30">
                <div className="flex justify-between items-center text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                    <span>Research: 3</span>
                    <span>Post: 10</span>
                </div>
            </div>
        </motion.div>
    )
}
