"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState, useCallback, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { User } from "@supabase/supabase-js"

export function CTA() {
    const [user, setUser] = useState<User | null>(null)
    const [supabase] = useState(() => createClient())
    const containerRef = useRef<HTMLDivElement>(null)

    const rawX = useMotionValue(0.5)
    const rawY = useMotionValue(0.5)
    const glowX = useSpring(rawX, { stiffness: 150, damping: 20 })
    const glowY = useSpring(rawY, { stiffness: 150, damping: 20 })
    const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    // Update glow position from spring values
    useEffect(() => {
        const unsubX = glowX.on("change", (v) => setGlowPos((p) => ({ ...p, x: v * 100 })))
        const unsubY = glowY.on("change", (v) => setGlowPos((p) => ({ ...p, y: v * 100 })))
        return () => { unsubX(); unsubY() }
    }, [glowX, glowY])

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return
        const r = containerRef.current.getBoundingClientRect()
        rawX.set((e.clientX - r.left) / r.width)
        rawY.set((e.clientY - r.top) / r.height)
    }, [rawX, rawY])

    return (
        <section className="px-6 py-6">
            <div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                className="max-w-5xl mx-auto rounded-3xl bg-[#1B1B21] relative overflow-hidden"
            >
                {/* Animated dot grid background */}
                <div
                    className="absolute inset-0 opacity-[0.07] animate-dot-shimmer pointer-events-none"
                    style={{
                        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                    }}
                />

                {/* Mouse-reactive radial glow */}
                <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{
                        background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(139, 92, 246, 0.12), transparent 60%)`,
                    }}
                />

                {/* Static gradient orb */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-violet/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="py-20 md:py-24 px-8 text-center relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-display font-bold mb-5 leading-[1.1] tracking-tight text-white"
                    >
                        Grow your content with
                        <br />smart AI automation
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-sm md:text-base text-white/50 max-w-lg mx-auto mb-10 leading-relaxed"
                    >
                        Research, write, and publish blog posts with Claude Sonnet, FLUX AI, and native multilingual support.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {user ? (
                            <Link href="/dashboard">
                                <Button className="h-12 px-8 rounded-full text-sm font-semibold bg-white text-ink hover:bg-white/90 shadow-lg transition-all">
                                    Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        ) : (
                            <Link href="/signup">
                                <Button className="h-12 px-8 rounded-full text-sm font-semibold bg-white text-ink hover:bg-white/90 shadow-lg transition-all">
                                    Start $1 Trial <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
