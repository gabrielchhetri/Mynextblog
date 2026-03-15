"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Sparkles, Check, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface UpgradePromptProps {
    isOpen: boolean
    onClose: () => void
    feature?: string
    currentPlan?: string
    requiredPlan?: string
}

const benefits = [
    "More lifetime credits for AI generation",
    "Higher quality FLUX AI images",
    "Brand Voice profiles for consistent tone",
    "Bulk generation (up to 5 posts at once)",
    "Team collaboration & multiple workspaces",
    "Advanced analytics & content calendar",
]

export function UpgradePrompt({
    isOpen,
    onClose,
    feature = "this feature",
    currentPlan = "No Plan",
    requiredPlan = "Pro"
}: UpgradePromptProps) {
    const router = useRouter()

    const handleUpgrade = () => {
        router.push("/dashboard/settings?tab=billing")
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
                    >
                        <div className="relative bg-white rounded-2xl border border-border shadow-2xl overflow-hidden">
                            {/* Gradient header */}
                            <div className="bg-linear-to-r from-[#6C5CE7] to-[#00D4FF] p-6 text-white">
                                <button
                                    onClick={onClose}
                                    className="absolute right-4 top-4 p-1 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>

                                <div className="flex items-center gap-2 mb-3">
                                    <Sparkles className="h-6 w-6" />
                                    <span className="text-sm font-medium bg-white/20 px-2 py-0.5 rounded-full">
                                        {requiredPlan} Plan Required
                                    </span>
                                </div>

                                <h2 className="text-2xl font-bold mb-2">
                                    Unlock {feature}
                                </h2>
                                <p className="text-white/80 text-sm">
                                    You&apos;re on the {currentPlan} plan. Upgrade to access premium features and supercharge your content creation.
                                </p>
                            </div>

                            {/* Benefits */}
                            <div className="p-6 space-y-4">
                                <p className="text-sm font-medium text-ink-muted">
                                    What you&apos;ll get with {requiredPlan}:
                                </p>
                                <ul className="space-y-2">
                                    {benefits.map((benefit, index) => (
                                        <motion.li
                                            key={benefit}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + index * 0.05 }}
                                            className="flex items-center gap-2 text-sm"
                                        >
                                            <div className="w-5 h-5 rounded-full bg-violet/10 flex items-center justify-center">
                                                <Check className="h-3 w-3 text-violet" />
                                            </div>
                                            {benefit}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="p-6 pt-0 space-y-3">
                                <Button
                                    onClick={handleUpgrade}
                                    className="w-full h-12 bg-linear-to-r from-[#6C5CE7] to-[#00D4FF] hover:opacity-90 text-white font-semibold"
                                >
                                    Upgrade to {requiredPlan}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>

                                <Button
                                    variant="ghost"
                                    onClick={onClose}
                                    className="w-full"
                                >
                                    Maybe Later
                                </Button>

                                {/* Trust badge */}
                                <div className="flex items-center justify-center gap-2 text-xs text-ink-muted">
                                    <Shield className="h-3 w-3" />
                                    <span>7-day money-back guarantee</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
