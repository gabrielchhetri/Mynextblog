"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Loader2, Search, FileText, BrainCircuit, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface ResearchAgentProps {
    topic: string
}

const STEPS = [
    { id: 1, label: "Analyzing research variables & depth...", icon: BrainCircuit },
    { id: 2, label: "Deep-scanning web for 10+ authoritative sources...", icon: Search },
    { id: 3, label: "Extracting high-fidelity data & metrics...", icon: FileText },
    { id: 4, label: "Cross-referencing & synthesizing report...", icon: Sparkles },
]

export function ResearchAgent({ topic }: ResearchAgentProps) {
    const [currentStep, setCurrentStep] = useState(1)

    useEffect(() => {
        // Simulate progress through steps
        // Total expected wait time ~4-5 seconds based on typical API response
        const intervals = [1000, 1500, 1500, 1000]

        let step = 1
        let timeoutId: NodeJS.Timeout

        const nextStep = () => {
            if (step >= STEPS.length) return

            timeoutId = setTimeout(() => {
                step++
                setCurrentStep(step)
                nextStep()
            }, intervals[step - 1])
        }

        nextStep()

        return () => clearTimeout(timeoutId)
    }, [])

    return (
        <div className="w-full max-w-md mx-auto py-8">
            <div className="text-center mb-8">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 relative"
                >
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                    <Sparkles className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-bold">Synapse is thinking...</h3>
                <p className="text-muted-foreground mt-1">Researching: <span className="text-foreground font-medium">&quot;{topic}&quot;</span></p>
            </div>

            <div className="space-y-4 relative">
                {/* Connecting Line */}
                <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-muted -z-10" />

                {STEPS.map((step) => {
                    const isCompleted = currentStep > step.id
                    const isCurrent = currentStep === step.id
                    const Icon = step.icon

                    return (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: isCurrent || isCompleted ? 1 : 0.5, x: 0 }}
                            className={cn(
                                "flex items-center gap-4 p-3 rounded-lg border bg-card transition-all duration-300",
                                isCurrent && "border-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.1)] scale-105",
                                isCompleted && "border-green-500/20 bg-green-500/5",
                                !isCurrent && !isCompleted && "opacity-40 grayscale"
                            )}
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors",
                                isCompleted ? "bg-green-500 border-green-500 text-white" :
                                    isCurrent ? "bg-background border-primary text-primary" :
                                        "bg-muted border-transparent text-muted-foreground"
                            )}>
                                {isCompleted ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                ) : isCurrent ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Circle className="w-5 h-5" />
                                )}
                            </div>

                            <div className="flex-1">
                                <p className={cn(
                                    "font-medium text-sm",
                                    isCompleted ? "text-green-600 dark:text-green-400" :
                                        isCurrent ? "text-primary" :
                                            "text-muted-foreground"
                                )}>
                                    {step.label}
                                </p>
                            </div>

                            {isCurrent && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-2 h-2 rounded-full bg-primary animate-pulse"
                                />
                            )}
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}
