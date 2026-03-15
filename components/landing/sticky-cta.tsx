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
            if (scrollY > 600 && !isDismissed) {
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
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/90 backdrop-blur-xl border-t border-black/[0.06] shadow-xl"
                >
                    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4">
                        <div className="text-center md:text-left">
                            <p className="font-bold text-base">Ready to 10x Your Content Output?</p>
                            <p className="text-xs text-ink-muted">$1 trial with 17 credits. Full access to Claude Sonnet + FLUX AI.</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Link href="/signup?trial=true">
                                <Button className="h-10 px-6 rounded-full font-semibold text-sm bg-ink hover:bg-ink/90 text-white shadow-sm transition-all">
                                    Start $1 Trial
                                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                            </Link>

                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleDismiss}
                                className="shrink-0 text-ink-muted hover:text-ink h-8 w-8"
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
