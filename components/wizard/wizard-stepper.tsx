"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

interface WizardStepperProps {
    currentStep: number
    setStep: (step: number) => void
}

const steps = [
    { id: 1, label: "Topic" },
    { id: 2, label: "Research" },
    { id: 3, label: "Preview" },
    { id: 4, label: "Design" },
    { id: 5, label: "Publish" },
]

export function WizardStepper({ currentStep, setStep }: WizardStepperProps) {
    return (
        <div className="w-full max-w-2xl mx-auto px-4">
            <div className="relative flex justify-between items-center">
                {/* Connecting Lines */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-muted -z-10 -translate-y-1/2">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                </div>

                {steps.map((step) => {
                    const isCompleted = currentStep > step.id
                    const isActive = currentStep === step.id
                    const isFuture = currentStep < step.id

                    return (
                        <div key={step.id} className="relative flex flex-col items-center">
                            <button
                                disabled={isFuture}
                                onClick={() => isCompleted && setStep(step.id)}
                                className={`
                                    w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 z-10
                                    ${isActive
                                        ? "bg-primary border-primary text-primary-foreground scale-110 shadow-lg shadow-primary/25"
                                        : isCompleted
                                            ? "bg-primary border-primary text-primary-foreground"
                                            : "bg-background border-muted text-muted-foreground"
                                    }
                                `}
                            >
                                {isCompleted ? (
                                    <Check className="w-4 h-4" />
                                ) : (
                                    <span className="text-xs font-bold">{step.id}</span>
                                )}
                            </button>
                            <span className={`
                                absolute top-10 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-300
                                ${isActive ? "text-primary" : "text-muted-foreground/60"}
                            `}>
                                {step.label}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
