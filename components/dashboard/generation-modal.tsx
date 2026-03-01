"use client"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useWizardStore } from "@/lib/store/wizard-store"
import { WizardModalShell } from "@/components/wizard/wizard-modal-shell"
import { Step1Topic } from "@/components/wizard/step-1-topic"
import { Step2Research } from "@/components/wizard/step-2-research"
import { Step3Preview } from "@/components/wizard/step-3-preview"
import { Step4Templates } from "@/components/wizard/step-4-templates"
import { Step5Publish } from "@/components/wizard/step-5-publish"
import { useEffect } from "react"

interface GenerationModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function GenerationModal({ open, onOpenChange }: GenerationModalProps) {
    const currentStep = useWizardStore((state) => state.currentStep)
    const reset = useWizardStore((state) => state.reset)

    // Reset wizard when modal closes
    useEffect(() => {
        if (!open) {
            // Optional: reset after a delay to avoid flicker during close animation
            const timer = setTimeout(() => reset(), 300)
            return () => clearTimeout(timer)
        }
    }, [open, reset])

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step1Topic />
            case 2: return <Step2Research />
            case 3: return <Step3Preview />
            case 4: return <Step4Templates />
            case 5: return <Step5Publish />
            default: return <Step1Topic />
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-3xl border-none shadow-2xl bg-background">
                <DialogHeader className="px-2 pt-2">
                    <DialogTitle className="text-xl font-black uppercase tracking-tightest">Create New Campaign</DialogTitle>
                    <DialogDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                        Follow the steps to generate high-quality AI content.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-hidden mt-4">
                    <WizardModalShell>
                        {renderStep()}
                    </WizardModalShell>
                </div>
            </DialogContent>
        </Dialog>
    )
}
