"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap } from "lucide-react"

interface CreditMeterProps {
    used: number
    total: number
    onUpgradeClick?: () => void
}

export function CreditMeter({ used, total, onUpgradeClick }: CreditMeterProps) {
    const percentage = Math.min((used / total) * 100, 100)
    const remaining = total - used

    const getColor = () => {
        if (percentage < 50) return { gradient: "from-violet to-teal", text: "text-teal" }
        if (percentage < 80) return { gradient: "from-amber-500 to-amber-400", text: "text-amber-400" }
        return { gradient: "from-red-500 to-red-400", text: "text-red-400" }
    }

    const color = getColor()

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] relative overflow-hidden group"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-violet/5 via-transparent to-teal/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-violet/10">
                        <Zap className={`h-4 w-4 ${color.text}`} />
                    </div>
                    <span className="text-xs font-medium tracking-wider uppercase text-white/40">Credits</span>
                </div>
                <div className="text-right">
                    <span className={`text-sm font-bold ${color.text} tabular-nums`}>
                        {remaining.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-white/30 ml-1 uppercase font-medium">left</span>
                </div>
            </div>

            <div className="relative h-1 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${color.gradient} rounded-full`}
                />
            </div>

            <div className="flex items-center justify-between relative z-10">
                <span className="text-[10px] text-white/30 font-medium">
                    {used.toLocaleString()} used this period
                </span>
                {onUpgradeClick && (
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={onUpgradeClick}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet/10 text-violet border border-violet/15 hover:bg-violet/20 transition-all text-[10px] font-bold uppercase tracking-wider"
                    >
                        <Sparkles className="h-3 w-3" />
                        Refill
                    </motion.button>
                )}
            </div>

            <div className="mt-3 pt-3 border-t border-dashed border-white/[0.04]">
                <div className="flex justify-between items-center text-[9px] font-medium text-white/20 uppercase tracking-wider">
                    <span>Research: 2</span>
                    <span>Post: 14</span>
                </div>
            </div>
        </motion.div>
    )
}
