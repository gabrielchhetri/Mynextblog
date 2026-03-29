"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Sparkles, Zap } from "lucide-react"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { motion, useReducedMotion, AnimatePresence, useMotionValue, useSpring } from "framer-motion"

const rotatingWords = ["publish-ready", "SEO-optimized", "research-backed", "beautifully written"]

function RotatingWord() {
    const [index, setIndex] = useState(0)
    const prefersReducedMotion = useReducedMotion()

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % rotatingWords.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    if (prefersReducedMotion) {
        return <span className="italic text-violet">{rotatingWords[0]}</span>
    }

    return (
        <span className="inline-block relative h-[1.1em] overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
                <motion.span
                    key={rotatingWords[index]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block italic text-violet"
                >
                    {rotatingWords[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    )
}

export function Hero() {
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()
    const supabase = createClient()
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - rect.left)
        mouseY.set(e.clientY - rect.top)
    }, [mouseX, mouseY])

    return (
        <section
            className="relative pt-28 sm:pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-[#F4F0FF] dark:bg-[#12101E]"
            onMouseMove={handleMouseMove}
        >
            {/* Mouse-following glow */}
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full bg-violet/[0.06] blur-[120px] pointer-events-none hidden lg:block"
                style={{ left: springX, top: springY, x: "-50%", y: "-50%" }}
            />
            {/* Subtle radial glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-violet/[0.06] to-transparent rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 bg-white dark:bg-white/10 border border-violet/10 rounded-full px-4 py-1.5 mb-7 shadow-sm"
                >
                    <Sparkles className="h-3.5 w-3.5 text-violet" />
                    <span className="text-xs font-semibold text-ink-soft tracking-wide">Powered by Claude Sonnet 4.6 + FLUX AI</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.08] tracking-tight text-ink mb-6"
                >
                    From keyword to
                    <br className="hidden sm:block" />{" "}
                    <RotatingWord />
                    <br className="hidden sm:block" />{" "}
                    blog in one click.
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-ink-muted text-base sm:text-lg leading-relaxed mb-9 max-w-2xl mx-auto"
                >
                    Your personal AI content engine — always here to research, write, and publish beautiful blog posts across 8+ platforms.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12"
                >
                    <Button
                        onClick={() => router.push(user ? "/dashboard" : "/signup")}
                        className="h-12 px-8 rounded-full font-semibold text-[15px] bg-ink text-white hover:bg-ink/90 shadow-md shadow-ink/10 transition-all duration-200 active:scale-[0.97] btn-shimmer dark-btn cursor-pointer"
                    >
                        {user ? "Go to Dashboard" : "Get Started"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <button
                        onClick={() => {
                            const el = document.getElementById("how-it-works")
                            el?.scrollIntoView({ behavior: "smooth" })
                        }}
                        className="h-12 px-6 rounded-full font-semibold text-[15px] text-ink border border-ink/15 bg-white hover:bg-surface-2/60 dark:border-white/15 transition-all duration-200 cursor-pointer"
                    >
                        How It Works
                    </button>
                </motion.div>

                {/* Hero visual — Real dashboard screenshot */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative mx-auto max-w-4xl"
                >
                    {/* Browser chrome */}
                    <div className="relative rounded-2xl sm:rounded-[20px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1A1A2E] shadow-xl shadow-black/[0.06] overflow-hidden">
                        {/* Title bar */}
                        <div className="h-10 sm:h-11 bg-surface-2/60 border-b border-black/[0.04] dark:border-white/[0.06] flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-black/[0.08]" />
                                <div className="w-3 h-3 rounded-full bg-black/[0.08]" />
                                <div className="w-3 h-3 rounded-full bg-black/[0.08]" />
                            </div>
                            <div className="flex-1 flex justify-center">
                                <div className="h-[26px] w-52 bg-surface-3/50 rounded-lg flex items-center justify-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-green/40" />
                                    <span className="text-[10px] text-ink-faint font-medium">mynextblog.com/dashboard</span>
                                </div>
                            </div>
                            <div className="w-[54px]" />
                        </div>

                        {/* Dashboard screenshot */}
                        <Image
                            src="/dashboard-hero-v2.png"
                            alt="MyNextBlog Dashboard — AI content creation platform with analytics, drafts, and publishing"
                            width={1440}
                            height={900}
                            className="w-full h-auto"
                            priority
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAKCAYAAAC9vt6cAAAACXBIWXMAABJ0AAASdAHeZh94AAABQ0lEQVR4nGWQy27bMBBF9f/fll27CII2DVI3bh1HtCW+Z4anIGXFiywOQInguXNnWlNmDZEYEzkXRHSgHf1KKRUfM85Fzu+Ryc0F5wLX6zoIPhFDpSRFqmJqmN3p8pQLx+OZx8cXJneqXOfEugaWxeO7wBdK3gRqNrDWNsyoIryfZ34+vzJdTsLiMiFEvO9VMjFkapatSk/dJWa01obAXa78Prwx5ajkJNQqVFGsGaqCqWy9e6Iqcju3ZuO8f09jpFoppVBqHSn94eh+698T+10P2e/3iaZNIGO7XbQtq3fd6YvrE26C/fFebQj6z1GhKLUYJTVybPiLEX1nuy8dUbIqSZWosglEjBSUZVbcSfl4M84H4/iszH+NxenYw/2xEETwchP01NUZp1fl8KS8fFd+fVOeHoQ/P5T5XxfYZ2qUO/8BJl5wfNbnSMkAAAAASUVORK5CYII="
                        />
                    </div>

                    {/* Bottom shadow */}
                    <div className="absolute -bottom-4 left-12 right-12 h-8 bg-violet/[0.04] blur-2xl rounded-full pointer-events-none" />
                </motion.div>

                {/* Social proof row — below mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-10"
                >
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5 text-violet" />
                        <span className="text-sm font-semibold text-ink">Claude Sonnet 4.6</span>
                        <span className="text-sm text-ink-muted">powered</span>
                    </div>

                    <div className="w-px h-5 bg-black/[0.08] hidden sm:block" />

                    <div className="flex items-center gap-1.5">
                        <Zap className="h-3.5 w-3.5 text-teal" />
                        <span className="text-sm font-semibold text-ink">6</span>
                        <span className="text-sm text-ink-muted">languages</span>
                    </div>

                    <div className="w-px h-5 bg-black/[0.08] hidden sm:block" />

                    <div className="flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 text-gold fill-gold" />
                        <span className="text-sm font-semibold text-ink">8+</span>
                        <span className="text-sm text-ink-muted">publishing platforms</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
