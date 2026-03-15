"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase-client"
import { ArrowRight, Loader2, Sparkles, Check } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/brand/logo"

const TESTIMONIALS = [
    {
        quote: "Scale your content across 6 languages without hiring a single translator. MyNextBlog is our unfair advantage.",
        name: "Alex Chen",
        role: "Global SEO @ GrowthLabs",
        initials: "AC",
    },
    {
        quote: "We went from 2 blog posts a month to 40, across English, Spanish, and Portuguese. Same team, zero extra headcount.",
        name: "Sara Melo",
        role: "Content Lead @ Nomad Studio",
        initials: "SM",
    },
    {
        quote: "The SEO scores speak for themselves. Every post comes out at 85+ and ranks within weeks.",
        name: "Ravi Nair",
        role: "Founder @ ContentStack",
        initials: "RN",
    },
]

function LoginContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const redirectTo = searchParams.get("redirectTo") || "/dashboard"
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [activeTestimonial, setActiveTestimonial] = useState(0)
    const supabase = createClient()

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS.length)
        }, 4000) // rotates every 4 seconds
        return () => clearInterval(interval)
    }, [])

    const testimonial = TESTIMONIALS[activeTestimonial]

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password })
            if (error) throw error
            router.push(redirectTo)
            router.refresh() // CRITICAL: forces middleware re-evaluation
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError("Invalid email or password. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setIsLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback?next=${redirectTo}`,
                },
            })
            if (error) throw error
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError(err.message)
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen w-full bg-transparent px-4 py-4 md:px-6 md:py-6">

            {/* ── LEFT PANEL ─────────────────────────────────────────── */}
            <div
                className="page-shell relative hidden w-1/2 items-center justify-center overflow-hidden border-r-0 p-12 lg:flex"
            >
                {/* Subtle grid */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                    }}
                />

                {/* Brand red glow: top right */}
                <div
                    className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none bg-violet opacity-15 blur-[100px] translate-x-[30%] -translate-y-[30%]"
                />

                {/* Soft second glow: bottom left */}
                <div
                    className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none bg-teal opacity-7 blur-[80px] -translate-x-[30%] translate-y-[30%]"
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative z-10 max-w-lg space-y-10"
                >
                    {/* Badge */}
                    <div
                        className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-violet/30 bg-violet/10 text-violet"
                    >
                        <Sparkles className="mr-2 h-3.5 w-3.5" />
                        AI Multi-Language Engine
                    </div>

                    {/* Testimonial quote */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTestimonial}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-6"
                        >
                            <blockquote
                                className="text-3xl font-bold leading-snug text-ink"
                            >
                                &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>

                            {/* Reviewer */}
                            <div className="flex items-center gap-4">
                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet/15 text-sm font-bold text-violet ring-2 ring-violet/25">
                                        {testimonial.initials}
                                    </div>
                                    {/* Verified dot */}
                                    <div
                                        className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-surface bg-teal"
                                    >
                                        <Check className="h-2 w-2 text-white" strokeWidth={3} />
                                    </div>
                                </div>

                                {/* Name + role */}
                                <div>
                                    <div className="font-semibold text-ink">{testimonial.name}</div>
                                    <div className="text-sm text-ink-muted">
                                        {testimonial.role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Testimonial dots */}
                    <div className="flex gap-2 pt-2">
                        {TESTIMONIALS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTestimonial(i)}
                                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                                    i === activeTestimonial
                                        ? "w-6 bg-violet"
                                        : "w-2 bg-ink/10"
                                }`}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── RIGHT PANEL ────────────────────────────────────────── */}
            <div className="flex w-full items-center justify-center p-4 lg:w-1/2 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="page-shell mx-auto w-full max-w-105 space-y-8 px-8 py-10"
                >
                    {/* Header */}
                    <div className="space-y-2 text-center">
                        <Logo className="justify-center mb-6" />
                        <h1 className="text-3xl font-bold tracking-tight font-display">Welcome back</h1>
                        <p className="text-ink-muted">
                            Enter your credentials to access your workspace
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {/* Google */}
                        <Button
                            variant="outline"
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                            className="h-11"
                        >
                            {isLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <svg
                                    className="mr-2 h-4 w-4"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 488 512"
                                    aria-hidden="true"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
                                    />
                                </svg>
                            )}
                            Continue with Google
                        </Button>

                        <div className="text-center text-xs text-ink-muted uppercase tracking-widest">
                            Or with email
                        </div>

                        {/* Email form */}
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <Link
                                        href="/forgot-password"
                                        className="text-xs text-violet hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            {error && (
                                <div className="text-sm text-rose bg-rose/10 border border-rose/20 rounded-md px-3 py-2">
                                    {error}
                                </div>
                            )}

                            <Button type="submit" className="w-full h-11" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Sign In <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </div>

                    <div className="text-center text-sm text-ink-muted">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/signup"
                            className="font-semibold text-violet hover:underline"
                        >
                            Sign up
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginContent />
        </Suspense>
    )
}
