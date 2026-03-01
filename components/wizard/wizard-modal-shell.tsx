"use client"

import { useWizardStore } from "@/lib/store/wizard-store"
import { WizardStepper } from "./wizard-stepper"
import { motion, AnimatePresence } from "framer-motion"

interface WizardModalShellProps {
    children: React.ReactNode
}

export function WizardModalShell({ children }: WizardModalShellProps) {
    const { currentStep, setStep } = useWizardStore()

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 30 : -30,
            opacity: 0,
            scale: 0.98
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 30 : -30,
            opacity: 0,
            scale: 0.98
        })
    }

    return (
        <div className="flex flex-col h-[500px]">
            <div className="mb-8 px-2">
                <WizardStepper currentStep={currentStep} setStep={setStep} />
            </div>

            <div className="flex-1 relative overflow-y-auto px-1">
                <AnimatePresence mode="wait" custom={currentStep}>
                    <motion.div
                        key={currentStep}
                        custom={currentStep}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 400, damping: 35 },
                            opacity: { duration: 0.2 },
                            scale: { duration: 0.2 }
                        }}
                        className="w-full"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
