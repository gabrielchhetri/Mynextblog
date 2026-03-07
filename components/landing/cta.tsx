"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState, useRef, type MouseEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion"

import { User } from "@supabase/supabase-js"

function MagneticButton({ children, className, ...props }: HTMLMotionProps<"button">) {
    const ref = useRef<HTMLButtonElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
    const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

    function handleMouseMove(e: MouseEvent) {
        const { clientX, clientY } = e
        const { left, top, width, height } = ref.current!.getBoundingClientRect()
        const centerX = left + width / 2
        const centerY = top + height / 2

        x.set(clientX - centerX)
        y.set(clientY - centerY)
    }

    function handleMouseLeave() {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            className={className}
            suppressHydrationWarning
            {...props}
        >
            {children}
        </motion.button>
    )
}

function WarpBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10">
            {/* Mesh Gradients */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-50%] left-[-20%] w-250 h-250 rounded-full bg-primary/10 blur-[120px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-50%] right-[-20%] w-250 h-250 rounded-full bg-purple-500/10 blur-[120px]"
            />

            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,black_40%,transparent_100%)]" />
        </div>
    )
}

export function CTA() {
    const [user, setUser] = useState<User | null>(null)
    const [supabase] = useState(() => createClient())

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    return (
        <section className="relative bg-background border-t overflow-hidden">
            <WarpBackground />

            {/* Big CTA */}
            <div className="py-32 md:py-48 container mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter"
                >
                    Stop paying $100/month <br />
                    <span className="text-muted-foreground/30 italic">for content that sounds AI-written.</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-16 leading-relaxed"
                >
                    MyNextBlog combines Claude Haiku research, Claude Sonnet writing, and FLUX AI images into one pipeline. Research, writing, images, and SEO in a single click, in six languages, for a one-time price.
                </motion.p>

                <div className="flex flex-col items-center gap-6">
                    {user ? (
                        <Link href="/dashboard">
                            <MagneticButton className="group relative inline-flex items-center justify-center px-12 py-6 text-2xl font-bold text-white transition-all duration-200 bg-primary rounded-full focus:outline-none ring-offset-2 focus:ring-2 ring-primary shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] hover:shadow-[0_0_80px_-20px_rgba(59,130,246,0.8)]">
                                <span className="mr-2">Go to Dashboard</span>
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </MagneticButton>
                        </Link>
                    ) : (
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <Link href="/signup">
                                <MagneticButton className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white transition-all duration-200 bg-primary rounded-full focus:outline-none ring-offset-2 focus:ring-2 ring-primary shadow-lg shadow-primary/25">
                                    Lock In Founder Pricing From $49
                                    <span className="ml-2 text-sm opacity-80">(Increases After AppSumo)</span>
                                </MagneticButton>
                            </Link>
                            <Link href="/signup?trial=true">
                                <Button variant="outline" size="lg" className="rounded-full font-bold text-lg border border-white/10 text-primary hover:bg-primary hover:text-white backdrop-blur-sm bg-white/5">
                                    Start $1 trial first
                                </Button>
                            </Link>
                        </div>
                    )}
                    <p className="text-sm text-muted-foreground/70 mt-4 max-w-2xl">
                        ✓ One-time payment, lifetime access   •   ✓ All 6 languages + 17 templates   •   ✓ $1 trial (17 credits)   •   ✓ 7-day refund guarantee   •   ✓ No subscriptions ever
                    </p>
                </div>
            </div>
        </section>
    )
}
