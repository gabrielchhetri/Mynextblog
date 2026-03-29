"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Zap, Check, Sparkles, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { DODO_PAYMENTS_CONFIG, createDodoCheckout } from "@/lib/dodo-payments"
import { createClient } from "@/lib/supabase-client"
import { toast } from "sonner"

interface CreditsTopUpModalProps {
    isOpen: boolean
    onClose: () => void
    currentCredits?: number
}

const creditPacks = [
    {
        id: 'credits_30',
        credits: 30,
        price: 9,
        comparePrice: 15,
        label: 'Starter',
        desc: 'Best for 2-3 posts',
    },
    {
        id: 'credits_80',
        credits: 80,
        price: 19,
        comparePrice: 35,
        label: 'Popular',
        desc: 'Best for 6-8 posts',
        popular: true,
    },
    {
        id: 'credits_200',
        credits: 200,
        price: 39,
        comparePrice: 69,
        label: 'Pro',
        desc: 'Best for 15-20 posts',
    },
    {
        id: 'credits_500',
        credits: 500,
        price: 79,
        comparePrice: 149,
        label: 'Agency',
        desc: 'Best for 40-50 posts',
        bestValue: true,
    },
]

export function CreditsTopUpModal({
    isOpen,
    onClose,
    currentCredits = 0,
}: CreditsTopUpModalProps) {
    const [selectedPack, setSelectedPack] = useState<string | null>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const supabase = createClient()

    const handlePurchase = async () => {
        if (!selectedPack) return

        setIsProcessing(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('Not authenticated')

            const pack = creditPacks.find(p => p.id === selectedPack)
            if (!pack) throw new Error('Invalid pack')

            // Create Dodo checkout session
            const checkoutUrl = await createDodoCheckout({
                productId: DODO_PAYMENTS_CONFIG.products[selectedPack as keyof typeof DODO_PAYMENTS_CONFIG.products].id,
                userId: user.id,
                userEmail: user.email!,
                metadata: {
                    type: 'credit_topup',
                    credits: pack.credits,
                }
            })

            // Redirect to Dodo checkout
            window.location.href = checkoutUrl
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            toast.error(error.message || 'Failed to initiate purchase')
            setIsProcessing(false)
        }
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
                        className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl"
                    >
                        <div className="relative bg-white dark:bg-surface rounded-3xl border border-border shadow-2xl overflow-hidden">
                            {/* Header */}
                            <div className="p-8 pb-6 border-b border-border">
                                <button
                                    onClick={onClose}
                                    className="absolute right-6 top-6 p-2 rounded-full hover:bg-surface transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>

                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-12 w-12 rounded-2xl bg-violet/10 flex items-center justify-center">
                                        <Zap className="h-6 w-6 text-violet" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black tracking-tight">
                                            Top Up Credits
                                        </h2>
                                        <p className="text-sm text-ink-muted font-medium">
                                            You currently have <span className="font-bold text-violet">{currentCredits} credits</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Credit Packs Grid */}
                            <div className="p-8 grid grid-cols-2 gap-4">
                                {creditPacks.map((pack) => {
                                    const isSelected = selectedPack === pack.id
                                    return (
                                        <motion.button
                                            key={pack.id}
                                            onClick={() => setSelectedPack(pack.id)}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`relative p-6 rounded-2xl border-2 transition-all text-left ${isSelected
                                                    ? 'border-violet bg-violet/5 shadow-lg shadow-violet/20'
                                                    : 'border-border hover:border-border/60 bg-bg'
                                                }`}
                                        >
                                            {/* Badges */}
                                            {pack.popular && (
                                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-violet text-white shadow-lg">
                                                    Most Popular
                                                </div>
                                            )}
                                            {pack.bestValue && (
                                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-teal text-white shadow-lg">
                                                    Best Value
                                                </div>
                                            )}

                                            {/* Selection indicator */}
                                            {isSelected && (
                                                <motion.div
                                                    layoutId="selected-pack"
                                                    className="absolute top-4 right-4 h-6 w-6 rounded-full bg-violet flex items-center justify-center"
                                                >
                                                    <Check className="h-4 w-4 text-white" strokeWidth={3} />
                                                </motion.div>
                                            )}

                                            <div className="space-y-3">
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-4xl font-black text-ink">
                                                        {pack.credits}
                                                    </span>
                                                    <span className="text-sm font-bold text-ink-muted">
                                                        credits
                                                    </span>
                                                </div>

                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        {pack.comparePrice && (
                                                            <span className="text-sm text-ink-muted/40 line-through font-bold">
                                                                ${pack.comparePrice}
                                                            </span>
                                                        )}
                                                        <span className="text-2xl font-black text-violet">
                                                            ${pack.price}
                                                        </span>
                                                        {pack.comparePrice && (
                                                            <span className="text-[9px] font-black uppercase bg-teal/10 text-teal border border-teal/20 px-1.5 py-0.5 rounded-full">
                                                                -{Math.round(((pack.comparePrice - pack.price) / pack.comparePrice) * 100)}%
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-ink-muted font-medium">
                                                        {pack.desc}
                                                    </p>
                                                </div>

                                                <div className="pt-2 border-t border-border/50">
                                                    <p className="text-xs font-bold text-ink-muted">
                                                        ${(pack.price / pack.credits).toFixed(2)} per credit
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.button>
                                    )
                                })}
                            </div>

                            {/* Footer */}
                            <div className="p-8 pt-0 space-y-4">
                                <Button
                                    onClick={handlePurchase}
                                    disabled={!selectedPack || isProcessing}
                                    className="w-full h-12 font-bold text-sm bg-violet hover:bg-violet/90"
                                >
                                    {isProcessing ? (
                                        <>Processing...</>
                                    ) : selectedPack ? (
                                        <>
                                            <CreditCard className="mr-2 h-4 w-4" />
                                            Purchase {creditPacks.find(p => p.id === selectedPack)?.credits} Credits
                                        </>
                                    ) : (
                                        'Select a pack to continue'
                                    )}
                                </Button>

                                <div className="flex items-center justify-center gap-6 text-xs text-ink-muted">
                                    <div className="flex items-center gap-2">
                                        <Check className="h-3 w-3 text-teal" />
                                        <span>Instant delivery</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check className="h-3 w-3 text-teal" />
                                        <span>Secure payment</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Check className="h-3 w-3 text-teal" />
                                        <span>Never expires</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
