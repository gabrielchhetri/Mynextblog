"use client"

import { useWizardStore } from "@/lib/store/wizard-store"
import { WizardStepper } from "./wizard-stepper"
import { motion, AnimatePresence } from "framer-motion"
import { useUnsavedWarning } from "@/lib/hooks/use-unsaved-warning"

interface WizardShellProps {
    children: React.ReactNode
}

export function WizardShell({ children }: WizardShellProps) {
    const { currentStep, setStep, topic, generatedContent } = useWizardStore()

    // Warn before leaving when wizard has meaningful state
    const hasProgress = currentStep > 1 || (topic.length > 0 && generatedContent !== null)
    useUnsavedWarning(hasProgress, "Your blog generation is in progress. Are you sure you want to leave?")

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0,
            scale: 0.95
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0,
            scale: 0.95
        })
    }

    return (
        <div className="min-h-screen bg-linear-to-tr from-bg via-bg to-violet/5 text-ink flex flex-col">
            <div className="max-w-7xl mx-auto w-full px-4 py-8 lg:py-12 flex-1 flex flex-col">
                <div className="mb-12">
                    <WizardStepper currentStep={currentStep} setStep={setStep} />
                </div>

                <div className="flex-1 relative">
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
                            className="w-full h-full"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
