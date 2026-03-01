"use client"

import { useWizardStore } from "@/lib/store/wizard-store"
import { WizardShell } from "@/components/wizard/wizard-shell"
import { Step1Topic } from "@/components/wizard/step-1-topic"
import { Step2Research } from "@/components/wizard/step-2-research"
// import { Step2Research } from "@/components/wizard/step-2-research"
import { Step3Preview } from "@/components/wizard/step-3-preview"
import { Step4Templates } from "@/components/wizard/step-4-templates"
import { Step5Publish } from "@/components/wizard/step-5-publish"

export default function WizardClient() {
    const currentStep = useWizardStore((state) => state.currentStep)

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
        <WizardShell>
            {renderStep()}
        </WizardShell>
    )
}
