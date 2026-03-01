"use client"

import * as React from "react"
import { createClient } from "@/lib/supabase-client"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowRight, Check } from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

interface OnboardingData {
    contentType: string
    otherContentType?: string
    publishFrequency: string
    primaryChallenge: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONTENT_TYPES = [
    { id: "personal", label: "Personal Blog" },
    { id: "business", label: "Business / Corporate" },
    { id: "tech", label: "Tech / SaaS" },
    { id: "ecommerce", label: "E-commerce / Product" },
    { id: "media", label: "News / Media" },
    { id: "health", label: "Health / Wellness" },
    { id: "education", label: "Education / Learning" },
    { id: "other", label: "Other" },
]

const FREQUENCIES = [
    { id: "daily", label: "Daily" },
    { id: "2-3x", label: "2–3× / week" },
    { id: "weekly", label: "Weekly" },
    { id: "monthly", label: "Monthly" },
]

const CHALLENGES = [
    { id: "time", label: "Time-consuming writing process" },
    { id: "ideas", label: "Finding topic ideas" },
    { id: "seo", label: "SEO optimisation" },
    { id: "consistency", label: "Maintaining consistency" },
    { id: "quality", label: "Content quality" },
]

const TOTAL_STEPS = 3 // 0 = welcome, 1 = content type, 2 = freq + challenge

// ─── Component ────────────────────────────────────────────────────────────────

export function OnboardingModal({
    isOpen,
    onClose,
}: {
    isOpen: boolean
    onClose: () => void
}) {
    const [step, setStep] = React.useState(0)
    const [isSaving, setIsSaving] = React.useState(false)
    const [data, setData] = React.useState<OnboardingData>({
        contentType: "",
        publishFrequency: "",
        primaryChallenge: "",
    })

    const canAdvance =
        step === 0 ||
        (step === 1 && !!data.contentType) ||
        (step === 2 && !!data.publishFrequency && !!data.primaryChallenge)

    const handleNext = () => {
        if (step < TOTAL_STEPS - 1) {
            setStep(step + 1)
        } else {
            handleComplete()
        }
    }

    const handleComplete = async () => {
        setIsSaving(true)
        const supabase = createClient()
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (user) {
            const { error } = await supabase
                .from("profiles")
                .update({ onboarding_completed: true, usage_metadata: data })
                .eq("id", user.id)

            if (error) {
                console.error("Onboarding save failed:", error.message)
            }
        }
        setIsSaving(false)
        onClose()
    }

    // ── Step content ────────────────────────────────────────────────────────────

    const stepContent = {
        // Step 0: Welcome
        0: (
            <div className="flex flex-col items-center text-center space-y-6 py-4">
                {/* Icon */}
                <div
                    className="h-16 w-16 rounded-2xl flex items-center justify-center"
                    style={{ background: "rgba(232,50,26,0.12)", border: "1px solid rgba(232,50,26,0.2)" }}
                >
                    <Sparkles className="h-8 w-8" style={{ color: "#E8321A" }} />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl font-black tracking-tight text-ink">
                        Welcome to MyNextBlog
                    </h2>
                    <p className="text-sm text-ink-muted max-w-xs mx-auto leading-relaxed">
                        Let&apos;s personalise your experience in about 30 seconds so we can
                        tailor content to your workflow.
                    </p>
                </div>

                {/* Credit reminder */}
                <div
                    className="w-full rounded-xl px-4 py-3 flex items-center gap-3 text-left"
                    style={{
                        background: "rgba(42,183,160,0.08)",
                        border: "1px solid rgba(42,183,160,0.2)",
                    }}
                >
                    <div
                        className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "rgba(42,183,160,0.15)" }}
                    >
                        <Check className="h-4 w-4" style={{ color: "#2AB7A0" }} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-ink">17 credits ready to use</p>
                        <p className="text-[11px] text-ink-muted">
                            Enough for your first full post with images
                        </p>
                    </div>
                </div>

                <div className="flex gap-3 w-full pt-2">
                    <Button variant="outline" className="flex-1" onClick={onClose}>
                        Skip for now
                    </Button>
                    <Button
                        className="flex-1 gap-2 font-bold"
                        style={{ background: "#E8321A" }}
                        onClick={() => setStep(1)}
                    >
                        Let&apos;s start <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        ),

        // Step 1: Content type
        1: (
            <div className="space-y-5">
                <div className="space-y-1">
                    <h3 className="text-lg font-black tracking-tight text-ink">
                        What type of content do you create?
                    </h3>
                    <p className="text-sm text-ink-muted">
                        Select the category that best fits your needs.
                    </p>
                </div>

                <RadioGroup
                    value={data.contentType}
                    onValueChange={(v) => setData({ ...data, contentType: v })}
                    className="grid grid-cols-2 gap-2.5"
                >
                    {CONTENT_TYPES.map((type) => {
                        const isSelected = data.contentType === type.id
                        return (
                            <div key={type.id}>
                                <RadioGroupItem value={type.id} id={type.id} className="peer sr-only" />
                                <Label
                                    htmlFor={type.id}
                                    className="flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all text-sm font-medium"
                                    style={{
                                        border: isSelected
                                            ? "1.5px solid #E8321A"
                                            : "1.5px solid var(--border)",
                                        background: isSelected
                                            ? "rgba(232,50,26,0.06)"
                                            : "transparent",
                                        color: isSelected ? "#E8321A" : "var(--ink)",
                                    }}
                                >
                                    {type.label}
                                    {isSelected && (
                                        <div
                                            className="h-4 w-4 rounded-full flex items-center justify-center shrink-0"
                                            style={{ background: "#E8321A" }}
                                        >
                                            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                                        </div>
                                    )}
                                </Label>
                            </div>
                        )
                    })}
                </RadioGroup>

                {data.contentType === "other" && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <Input
                            placeholder="Please describe your content type…"
                            value={data.otherContentType || ""}
                            onChange={(e) =>
                                setData({ ...data, otherContentType: e.target.value })
                            }
                            className="mt-1"
                            autoFocus
                        />
                    </motion.div>
                )}
            </div>
        ),

        // Step 2: Frequency + Challenge
        2: (
            <div className="space-y-7">
                {/* Frequency */}
                <div className="space-y-3">
                    <div>
                        <h3 className="text-lg font-black tracking-tight text-ink">
                            How often do you publish?
                        </h3>
                        <p className="text-sm text-ink-muted">
                            We&apos;ll help you hit your cadence.
                        </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {FREQUENCIES.map((freq) => {
                            const isSelected = data.publishFrequency === freq.id
                            return (
                                <button
                                    key={freq.id}
                                    type="button"
                                    onClick={() => setData({ ...data, publishFrequency: freq.id })}
                                    className="text-center py-2.5 px-1 rounded-xl text-xs font-bold transition-all"
                                    style={{
                                        border: isSelected
                                            ? "1.5px solid #E8321A"
                                            : "1.5px solid var(--border)",
                                        background: isSelected
                                            ? "rgba(232,50,26,0.06)"
                                            : "transparent",
                                        color: isSelected ? "#E8321A" : "var(--ink-muted)",
                                    }}
                                >
                                    {freq.label}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Challenge */}
                <div className="space-y-3">
                    <div>
                        <h3 className="text-lg font-black tracking-tight text-ink">
                            What&apos;s your biggest challenge?
                        </h3>
                        <p className="text-sm text-ink-muted">
                            We&apos;ll surface the right tools first.
                        </p>
                    </div>
                    <div className="space-y-2">
                        {CHALLENGES.map((chal) => {
                            const isSelected = data.primaryChallenge === chal.id
                            return (
                                <button
                                    key={chal.id}
                                    type="button"
                                    onClick={() =>
                                        setData({ ...data, primaryChallenge: chal.id })
                                    }
                                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                                    style={{
                                        border: isSelected
                                            ? "1.5px solid #E8321A"
                                            : "1.5px solid var(--border)",
                                        background: isSelected
                                            ? "rgba(232,50,26,0.06)"
                                            : "transparent",
                                    }}
                                >
                                    <div
                                        className="h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-all"
                                        style={{
                                            borderColor: isSelected ? "#E8321A" : "var(--border)",
                                            background: isSelected ? "#E8321A" : "transparent",
                                        }}
                                    >
                                        {isSelected && (
                                            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                                        )}
                                    </div>
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: isSelected ? "#E8321A" : "var(--ink)" }}
                                    >
                                        {chal.label}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
        ),
    }

    // ── Render ──────────────────────────────────────────────────────────────────

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-lg overflow-hidden p-0 gap-0">
                {/* Screen-reader title */}
                <DialogHeader className="sr-only">
                    <DialogTitle>Set up your MyNextBlog account</DialogTitle>
                    <DialogDescription>
                        Personalise your MyNextBlog experience in 3 quick steps.
                    </DialogDescription>
                </DialogHeader>

                {/* Progress bar */}
                <div className="h-1 w-full bg-border">
                    <motion.div
                        className="h-full rounded-full"
                        style={{ background: "#E8321A" }}
                        initial={{ width: "0%" }}
                        animate={{ width: `${(step / (TOTAL_STEPS - 1)) * 100}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                </div>

                {/* Step counter */}
                {step > 0 && (
                    <div className="px-8 pt-5 flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ink-muted">
                            Step {step} of {TOTAL_STEPS - 1}
                        </span>
                        {/* Dot indicators */}
                        <div className="flex gap-1.5">
                            {Array.from({ length: TOTAL_STEPS - 1 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="h-1.5 rounded-full transition-all duration-300"
                                    style={{
                                        width: i + 1 === step ? "20px" : "6px",
                                        background:
                                            i + 1 <= step
                                                ? "#E8321A"
                                                : "var(--border)",
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="px-8 py-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -16 }}
                            transition={{ duration: 0.18 }}
                        >
                            {stepContent[step as keyof typeof stepContent]}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer: only on steps 1 and 2 */}
                {step > 0 && (
                    <div
                        className="px-8 py-5 flex items-center justify-between"
                        style={{ borderTop: "1px solid var(--border)" }}
                    >
                        <Button
                            variant="ghost"
                            className="text-ink-muted"
                            onClick={() => setStep(step - 1)}
                            disabled={isSaving}
                        >
                            ← Back
                        </Button>

                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-9 text-xs"
                                onClick={onClose}
                                disabled={isSaving}
                            >
                                Skip
                            </Button>
                            <Button
                                size="sm"
                                className="h-9 font-bold gap-1.5 px-5"
                                style={{ background: "#E8321A" }}
                                onClick={handleNext}
                                disabled={!canAdvance || isSaving}
                            >
                                {isSaving ? (
                                    "Saving…"
                                ) : step === TOTAL_STEPS - 1 ? (
                                    <>
                                        Complete setup{" "}
                                        <Check className="h-3.5 w-3.5" />
                                    </>
                                ) : (
                                    <>
                                        Continue{" "}
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}
