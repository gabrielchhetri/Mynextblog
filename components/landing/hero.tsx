"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Sparkles, Globe, BarChart3, Shield } from "lucide-react"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { motion, useTransform, useReducedMotion } from "framer-motion"
import { useTilt } from "@/components/landing/use-tilt"

function FloatingCard({
    children,
    mouseX,
    mouseY,
    offsetMultiplier = 1,
    className = "",
}: {
    children: React.ReactNode
    mouseX: ReturnType<typeof useTilt>["mouseX"]
    mouseY: ReturnType<typeof useTilt>["mouseY"]
    offsetMultiplier?: number
    className?: string
}) {
    const x = useTransform(mouseX, [-0.5, 0.5], [-15 * offsetMultiplier, 15 * offsetMultiplier])
    const y = useTransform(mouseY, [-0.5, 0.5], [-10 * offsetMultiplier, 10 * offsetMultiplier])

    return (
        <motion.div
            style={{ x, y }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export function Hero() {
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()
    const supabase = createClient()
    const tilt = useTilt({ maxDeg: 5, stiffness: 200, damping: 25 })
    const prefersReducedMotion = useReducedMotion()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    const trustItems = [
        "No monthly subscription",
        "8+ CMS integrations",
        "7-day money-back guarantee",
    ]

    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
            {/* Animated gradient orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    animate={prefersReducedMotion ? {} : {
                        x: [0, 30, -20, 0],
                        y: [0, -25, 15, 0],
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-violet/[0.06] blur-[120px]"
                />
                <motion.div
                    animate={prefersReducedMotion ? {} : {
                        x: [0, -25, 20, 0],
                        y: [0, 20, -15, 0],
                    }}
                    transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal/[0.05] blur-[120px]"
                />
            </div>

            <div className="relative max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left — Copy */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Trust badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="inline-flex items-center gap-2 bg-violet/[0.08] border border-violet/15 rounded-full px-4 py-1.5 mb-6"
                        >
                            <Sparkles className="h-3.5 w-3.5 text-violet" />
                            <span className="text-xs font-semibold text-violet">Powered by Claude Sonnet 4.6</span>
                        </motion.div>

                        {/* Headline */}
                        <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] tracking-tight text-ink mb-5">
                            From keyword to{" "}
                            <span className="bg-clip-text text-transparent bg-linear-to-r from-violet to-teal">
                                publish-ready
                            </span>{" "}
                            blog in one click.
                        </h1>

                        {/* Subtitle */}
                        <p className="text-ink-soft text-[15px] md:text-base leading-relaxed mb-8 max-w-lg">
                            Claude Sonnet 4.6 writes SEO-optimized articles, FLUX AI generates unique images, and we publish to WordPress, Ghost, Medium, and 5 more platforms.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-4 mb-8">
                            <Button
                                onClick={() => router.push(user ? "/dashboard" : "/signup")}
                                className="h-12 px-8 rounded-full font-semibold text-sm bg-ink hover:bg-ink/90 text-white shadow-sm transition-all duration-200 cursor-pointer"
                            >
                                {user ? "Go to Dashboard" : "Start $1 Trial"}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <button
                                onClick={() => {
                                    const el = document.getElementById("how-it-works")
                                    el?.scrollIntoView({ behavior: "smooth" })
                                }}
                                className="text-sm font-medium text-ink-soft hover:text-ink transition-colors duration-200 cursor-pointer"
                            >
                                See How It Works
                            </button>
                        </div>

                        {/* Trust items */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            {trustItems.map((item) => (
                                <div key={item} className="flex items-center gap-1.5">
                                    <Check className="h-3.5 w-3.5 text-teal" />
                                    <span className="text-xs text-ink-muted">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — 3D Dashboard mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        {/* 3D perspective container */}
                        <div
                            ref={tilt.ref}
                            onMouseMove={tilt.onMouseMove}
                            onMouseLeave={tilt.onMouseLeave}
                            style={{ perspective: 800 }}
                            className="relative"
                        >
                            <motion.div
                                style={{
                                    rotateX: tilt.isHoverDevice ? tilt.rotateX : 0,
                                    rotateY: tilt.isHoverDevice ? tilt.rotateY : 0,
                                    transformStyle: "preserve-3d",
                                }}
                                className="rounded-2xl border border-black/[0.08] bg-white shadow-xl overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
                            >
                                {/* Browser chrome */}
                                <div className="h-10 bg-surface-2 border-b border-black/[0.06] flex items-center px-4 gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-rose/40" />
                                        <div className="w-3 h-3 rounded-full bg-gold/40" />
                                        <div className="w-3 h-3 rounded-full bg-green/40" />
                                    </div>
                                    <div className="flex-1 flex justify-center">
                                        <div className="h-5 w-48 bg-surface-3 rounded-md flex items-center justify-center">
                                            <span className="text-[10px] text-ink-faint">mynextblog.com/dashboard</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Dashboard body */}
                                <div className="p-4 flex gap-3">
                                    {/* Mini sidebar */}
                                    <div className="w-28 space-y-2 shrink-0">
                                        <div className="h-7 bg-violet/10 rounded-lg flex items-center px-2 gap-1.5">
                                            <div className="w-3 h-3 rounded bg-violet/30" />
                                            <div className="h-2 w-12 bg-violet/20 rounded" />
                                        </div>
                                        <div className="h-6 bg-surface-2 rounded-lg" />
                                        <div className="h-6 bg-surface-2 rounded-lg" />
                                        <div className="h-6 bg-surface-2 rounded-lg" />
                                        <div className="h-6 bg-surface-2 rounded-lg" />
                                        <div className="mt-4 h-16 bg-teal/[0.06] rounded-xl border border-teal/10 p-2">
                                            <div className="h-2 w-10 bg-teal/20 rounded mb-1.5" />
                                            <div className="h-3 bg-teal/15 rounded-full" />
                                        </div>
                                    </div>

                                    {/* Main content */}
                                    <div className="flex-1 space-y-3">
                                        {/* Stat cards */}
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="bg-surface-2/70 rounded-xl p-2.5">
                                                <div className="h-1.5 w-8 bg-ink-faint/30 rounded mb-2" />
                                                <div className="h-4 w-10 bg-ink/20 rounded mb-1" />
                                                <div className="flex gap-0.5 mt-1.5">
                                                    {[60, 40, 75, 50, 80].map((h, i) => (
                                                        <div key={i} className="flex-1 bg-violet/20 rounded-sm" style={{ height: `${h * 0.2}px` }} />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-surface-2/70 rounded-xl p-2.5">
                                                <div className="h-1.5 w-10 bg-ink-faint/30 rounded mb-2" />
                                                <div className="h-4 w-8 bg-ink/20 rounded mb-1" />
                                                <div className="flex gap-0.5 mt-1.5">
                                                    {[30, 55, 45, 70, 60].map((h, i) => (
                                                        <div key={i} className="flex-1 bg-teal/20 rounded-sm" style={{ height: `${h * 0.2}px` }} />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="bg-surface-2/70 rounded-xl p-2.5">
                                                <div className="h-1.5 w-7 bg-ink-faint/30 rounded mb-2" />
                                                <div className="h-4 w-12 bg-ink/20 rounded mb-1" />
                                                <div className="flex gap-0.5 mt-1.5">
                                                    {[50, 65, 35, 80, 55].map((h, i) => (
                                                        <div key={i} className="flex-1 bg-gold/20 rounded-sm" style={{ height: `${h * 0.2}px` }} />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Draft rows */}
                                        <div className="space-y-1.5">
                                            {[
                                                { color: "bg-green/20", w: "w-2/3" },
                                                { color: "bg-violet/20", w: "w-3/4" },
                                                { color: "bg-gold/20", w: "w-1/2" },
                                            ].map((row, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-surface-2/50 rounded-lg px-3 py-2">
                                                    <div className={`w-2 h-2 rounded-full ${row.color}`} />
                                                    <div className={`h-2 ${row.w} bg-ink/10 rounded`} />
                                                    <div className="ml-auto h-2 w-12 bg-surface-3 rounded" />
                                                </div>
                                            ))}
                                        </div>

                                        {/* AI generation bar */}
                                        <div className="bg-violet/[0.06] rounded-xl border border-violet/10 p-3 flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-lg bg-violet/15 flex items-center justify-center shrink-0">
                                                <Sparkles className="w-3 h-3 text-violet" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="h-2 w-32 bg-violet/15 rounded mb-1" />
                                                <div className="h-1.5 w-full bg-violet/10 rounded-full">
                                                    <div className="h-1.5 w-3/4 bg-violet/30 rounded-full" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating parallax cards — only on hover devices */}
                            {tilt.isHoverDevice && (
                                <>
                                    {/* Published notification */}
                                    <FloatingCard
                                        mouseX={tilt.mouseX}
                                        mouseY={tilt.mouseY}
                                        offsetMultiplier={1.8}
                                        className="absolute -bottom-4 -left-8 z-20"
                                    >
                                        <div className="bg-white rounded-xl border border-black/[0.06] shadow-lg px-4 py-3 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-green/10 flex items-center justify-center shrink-0">
                                                <Globe className="w-4 h-4 text-green" />
                                            </div>
                                            <div>
                                                <p className="text-[11px] text-ink-muted">Published to WordPress</p>
                                                <p className="text-xs font-semibold text-ink">The Future of AI</p>
                                            </div>
                                        </div>
                                    </FloatingCard>

                                    {/* SEO Score badge */}
                                    <FloatingCard
                                        mouseX={tilt.mouseX}
                                        mouseY={tilt.mouseY}
                                        offsetMultiplier={2.2}
                                        className="absolute -top-3 -right-6 z-20"
                                    >
                                        <div className="bg-white rounded-xl border border-black/[0.06] shadow-lg px-4 py-3 flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                                                <BarChart3 className="w-4 h-4 text-teal" />
                                            </div>
                                            <div>
                                                <p className="text-[11px] text-ink-muted">SEO Score</p>
                                                <p className="text-sm font-bold text-teal">98/100</p>
                                            </div>
                                        </div>
                                    </FloatingCard>

                                    {/* Languages badge */}
                                    <FloatingCard
                                        mouseX={tilt.mouseX}
                                        mouseY={tilt.mouseY}
                                        offsetMultiplier={1.4}
                                        className="absolute top-1/2 -left-10 z-20"
                                    >
                                        <div className="bg-white rounded-xl border border-black/[0.06] shadow-lg px-3 py-2.5 flex items-center gap-2">
                                            <div className="w-7 h-7 rounded-lg bg-violet/10 flex items-center justify-center shrink-0">
                                                <Shield className="w-3.5 h-3.5 text-violet" />
                                            </div>
                                            <p className="text-[11px] font-semibold text-ink">6 Languages</p>
                                        </div>
                                    </FloatingCard>
                                </>
                            )}
                        </div>

                        {/* Floating accent shadow */}
                        <div className="absolute -bottom-4 left-8 right-8 h-8 bg-violet/[0.08] blur-2xl rounded-full" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
