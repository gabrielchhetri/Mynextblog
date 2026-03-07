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
            // Show after scrolling past hero (approximately 600px)
            const scrollY = window.scrollY
            const heroHeight = 600

            if (scrollY > heroHeight && !isDismissed) {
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
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/90 backdrop-blur-xl border-t border-white/6 shadow-2xl"
                >
                    <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6 px-6 py-2">
                        {/* Message */}
                        <div className="flex flex-col text-center md:text-left">
                            <p className="font-bold text-lg">Ready to 10x Your Content Output?</p>
                            <p className="text-sm text-muted-foreground font-medium">Start your $1 trial with 17 credits. Full access to Claude Sonnet + FLUX AI + 6 languages.</p>
                        </div>

                        {/* CTAs */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <Link href="/signup?trial=true" className="flex-1 md:flex-none">
                                <Button
                                    size="lg"
                                    className="w-full h-12 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-full shadow-lg shadow-primary/20 transition-all"
                                >
                                    Start $1 Trial
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>

                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleDismiss}
                                className="shrink-0 text-muted-foreground hover:text-foreground"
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
