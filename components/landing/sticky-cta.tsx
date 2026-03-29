"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function StickyCTA() {
    const [isVisible, setIsVisible] = useState(false)
    const [isDismissed, setIsDismissed] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            if (scrollY > 800 && !isDismissed) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [isDismissed])

    const handleDismiss = () => {
        setIsDismissed(true)
        setIsVisible(false)
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4"
                >
                    <div className="max-w-3xl mx-auto bg-white/95 dark:bg-[#1A1A2E]/95 backdrop-blur-xl rounded-2xl border border-black/[0.06] dark:border-white/[0.08] shadow-xl shadow-black/[0.06] px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="text-center sm:text-left">
                            <p className="font-bold text-sm sm:text-base tracking-tight">Ready to 10x your content?</p>
                            <p className="text-[11px] sm:text-xs text-ink-muted">$1 trial with 17 credits. Full access to Claude Sonnet + FLUX AI.</p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                            <Link href="/signup?trial=true">
                                <Button className="h-9 sm:h-10 px-5 sm:px-6 rounded-full font-semibold text-sm bg-ink text-white shadow-sm transition-all active:scale-[0.97] btn-shimmer dark-btn">
                                    Start $1 Trial
                                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                            </Link>

                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleDismiss}
                                className="shrink-0 text-ink-muted hover:text-ink h-8 w-8 rounded-lg"
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
