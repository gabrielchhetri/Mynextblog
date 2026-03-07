"use client"

import { motion } from "framer-motion"
import { Target, Trophy, Flame, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
// import { useRouter } from "next/navigation"
import { useState } from "react"
import { EditGoalDialog } from "./edit-goal-dialog"

interface GoalsProgressProps {
    postsThisMonth?: number
    monthlyGoal?: number
    currentStreak?: number
}

export function GoalsProgress({
    postsThisMonth = 12,
    monthlyGoal = 20,
    currentStreak = 7
}: GoalsProgressProps) {
    // const router = useRouter() // Removed as we use dialog now
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [goal, setGoal] = useState(monthlyGoal)

    // Update local state if prop changes
    // useEffect(() => setGoal(monthlyGoal), [monthlyGoal])

    const handleSaveGoal = (newGoal: number) => {
        setGoal(newGoal)
        // Here you would typically also update Supabase or call an API
        console.log("Saving new goal:", newGoal)
    }

    const progress = Math.min((postsThisMonth / goal) * 100, 100)
    const isComplete = postsThisMonth >= goal
    const remaining = Math.max(goal - postsThisMonth, 0)

    // Calculate circle dimensions
    const size = 100
    const strokeWidth = 8
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = circumference - (progress / 100) * circumference

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
        >
            <Card className="overflow-hidden border-white/6 bg-white/3 backdrop-blur-xl">
                <CardHeader className="p-4 pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-[10px] flex items-center gap-2 font-black uppercase tracking-widest text-muted-foreground/60">
                            <Target className="w-4 h-4 text-primary" />
                            Monthly Goal
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="h-8 text-[10px] px-3 rounded-lg" onClick={() => setIsDialogOpen(true)}>
                            <Calendar className="w-3.5 h-3.5 mr-1.5" />
                            Edit Goal
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                    <div className="flex items-center gap-5">
                        {/* Circular Progress */}
                        <div className="relative">
                            <svg width={size} height={size} className="-rotate-90">
                                {/* Background circle */}
                                <circle
                                    cx={size / 2}
                                    cy={size / 2}
                                    r={radius}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={strokeWidth}
                                    className="text-muted/30"
                                />
                                {/* Progress circle */}
                                <motion.circle
                                    cx={size / 2}
                                    cy={size / 2}
                                    r={radius}
                                    fill="none"
                                    stroke="url(#progressGradient)"
                                    strokeWidth={strokeWidth}
                                    strokeLinecap="round"
                                    strokeDasharray={circumference}
                                    initial={{ strokeDashoffset: circumference }}
                                    animate={{ strokeDashoffset: offset }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                />
                                <defs>
                                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#6C5CE7" />
                                        <stop offset="100%" stopColor="#00D4FF" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            {/* Center text */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-black tracking-tightest leading-none text-foreground">{postsThisMonth}</span>
                                <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest mt-1">of {goal}</span>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex-1 space-y-2.5">
                            {/* Progress text */}
                            <div>
                                {isComplete ? (
                                    <div className="flex items-center gap-2">
                                        <Trophy className="w-4 h-4 text-amber-500" />
                                        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                                            Goal achieved! 🎉
                                        </span>
                                    </div>
                                ) : (
                                    <p className="text-[11px] text-muted-foreground font-medium">
                                        <span className="font-bold text-foreground">{remaining} more posts</span> to reach your goal
                                    </p>
                                )}
                            </div>

                            {/* Streak */}
                            <div className="flex items-center gap-3.5 p-2 rounded-xl bg-linear-to-r from-orange-500/10 to-red-500/10 border border-orange-500/10">
                                <div className="p-1.5 rounded-lg bg-linear-to-br from-orange-500 to-red-500 shadow-sm shadow-orange-500/20">
                                    <Flame className="w-3.5 h-3.5 text-white" />
                                </div>
                                <div className="leading-tight">
                                    <p className="font-black text-orange-600 dark:text-orange-400 text-xs tracking-tight">
                                        {currentStreak}-day streak!
                                    </p>
                                    <p className="text-[10px] text-muted-foreground font-medium">
                                        Keep publishing...
                                    </p>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="space-y-1.5 mt-1">
                                <div className="flex justify-between text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                                    <span>{Math.round(progress)}% complete</span>
                                    <span>{new Date().toLocaleDateString('en-US', { month: 'short' })}</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden shadow-inner-sm">
                                    <motion.div
                                        className="h-full rounded-full bg-linear-to-r from-primary to-cyan-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <EditGoalDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                currentGoal={goal}
                onSave={handleSaveGoal}
            />
        </motion.div>
    )
}
