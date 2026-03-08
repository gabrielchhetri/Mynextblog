"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Check, Search, PenTool, Image as ImageIcon, Send } from "lucide-react"
import { motion } from "framer-motion"

import { User } from "@supabase/supabase-js"

export function Hero() {
    const [user, setUser] = useState<User | null>(null)
    const [supabase] = useState(() => createClient())
    const [email, setEmail] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    const handleInlineSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return
        setIsSubmitting(true)
        router.push(`/signup?email=${encodeURIComponent(email)}`)
    }

    return (
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden px-6">
            {/* Aurora Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.15),transparent)]" />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[15%] top-[20%] h-125 w-125 rounded-full bg-violet/8 blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.15, 0.3, 0.15],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                    className="absolute right-[10%] bottom-[10%] h-125 w-125 rounded-full bg-teal/8 blur-[120px]"
                />
            </div>

            <div className="container mx-auto max-w-5xl relative z-10 flex flex-col items-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold border-violet/20 bg-violet/10 text-violet mb-8 backdrop-blur-sm"
                >
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                    Founder Pricing — Limited Time Before AppSumo Launch
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-[1.02] text-center max-w-5xl mb-7 font-display"
                >
                    From keyword to{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-violet via-violet to-teal">publish-ready blog</span>{" "}
                    in one click.
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="text-lg md:text-xl text-ink-soft mb-10 max-w-2xl mx-auto leading-relaxed text-center"
                >
                    Claude Sonnet writes SEO-optimized articles, FLUX AI generates images, and we publish to WordPress, Ghost, Medium & 5 more platforms. Save 5–10 hours per week.
                </motion.p>

                {/* Pipeline pills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12"
                >
                    {[
                        { icon: Search, label: "Research", color: "text-sky bg-sky/10 border-sky/15" },
                        { icon: PenTool, label: "Write", color: "text-violet bg-violet/10 border-violet/15" },
                        { icon: ImageIcon, label: "Illustrate", color: "text-gold bg-gold/10 border-gold/15" },
                        { icon: Send, label: "Publish", color: "text-teal bg-teal/10 border-teal/15" },
                    ].map((step, idx) => {
                        const Icon = step.icon
                        return (
                            <div key={idx} className="flex items-center gap-2 md:gap-3">
                                <div className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-semibold ${step.color}`}>
                                    <Icon className="h-4 w-4" />
                                    <span>{step.label}</span>
                                </div>
                                {idx < 3 && <ArrowRight className="h-3.5 w-3.5 text-ink-faint hidden sm:block" />}
                            </div>
                        )
                    })}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="w-full max-w-lg mb-5"
                >
                    {user ? (
                        <Link href="/dashboard" className="block">
                            <Button size="lg" className="w-full h-13 text-base rounded-xl bg-violet hover:bg-violet/90 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.45)] transition-all font-bold">
                                Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    ) : (
                        <form onSubmit={handleInlineSignup} className="flex flex-col sm:flex-row gap-2.5">
                            <div className="relative flex-1">
                                <Input
                                    id="hero-email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-13 px-5 text-base rounded-xl border border-white/8 bg-white/3 backdrop-blur-sm focus:border-violet/40 focus:ring-1 focus:ring-violet/20 placeholder:text-ink-faint"
                                    required
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                disabled={isSubmitting}
                                className="h-13 px-7 text-base rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.45)] transition-all whitespace-nowrap bg-violet hover:bg-violet/90 font-bold"
                            >
                                {isSubmitting ? "..." : "Get Founder Access — $49"}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    )}
                </motion.div>

                {/* Sub-note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                    className="text-xs text-ink-muted mb-10"
                >
                    $1 trial available · Lifetime access from $49 · No monthly fees · 7-day refund guarantee
                </motion.p>

                {/* Trust Indicators */}
                {!user && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                        className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink-soft border-t border-white/6 pt-8"
                    >
                        {[
                            "Claude Sonnet 4.6 + FLUX AI",
                            "8 Publishing Platforms",
                            "Lifetime Deal Pricing",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                                <Check className="h-3.5 w-3.5 text-teal" />
                                <span className="font-medium">{item}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    )
}
