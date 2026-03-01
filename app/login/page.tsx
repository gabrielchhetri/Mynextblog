"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase-client"
import { ArrowRight, Loader2, Sparkles, Check } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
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
        avatar: "/images/testimonials/alex.png",
    },
    {
        quote: "We went from 2 blog posts a month to 40, across English, Spanish, and Portuguese. Same team, zero extra headcount.",
        name: "Sara Melo",
        role: "Content Lead @ Nomad Studio",
        initials: "SM",
        avatar: "/images/testimonials/sara.png",
    },
    {
        quote: "The SEO scores speak for themselves. Every post comes out at 85+ and ranks within weeks.",
        name: "Ravi Nair",
        role: "Founder @ ContentStack",
        initials: "RN",
        avatar: "/images/testimonials/ravi.png",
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
        <div className="flex min-h-screen w-full">

            {/* ── LEFT PANEL ─────────────────────────────────────────── */}
            <div
                className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden p-12"
                style={{ backgroundColor: "#0F1219" }}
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
                    className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
                    style={{
                        background: "#E8321A",
                        opacity: 0.15,
                        filter: "blur(100px)",
                        transform: "translate(30%, -30%)",
                    }}
                />

                {/* Soft second glow: bottom left */}
                <div
                    className="absolute bottom-0 left-0 w-64 h-64 rounded-full pointer-events-none"
                    style={{
                        background: "#E8321A",
                        opacity: 0.07,
                        filter: "blur(80px)",
                        transform: "translate(-30%, 30%)",
                    }}
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative z-10 max-w-lg space-y-10"
                >
                    {/* Badge */}
                    <div
                        className="inline-flex items-center rounded-full px-3 py-1 text-sm"
                        style={{
                            border: "1px solid rgba(232,50,26,0.3)",
                            background: "rgba(232,50,26,0.1)",
                            color: "#FF8070",
                        }}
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
                                className="text-3xl font-bold leading-snug"
                                style={{ color: "#FFFFFF" }}
                            >
                                &ldquo;{testimonial.quote}&rdquo;
                            </blockquote>

                            {/* Reviewer */}
                            <div className="flex items-center gap-4">
                                {/* Avatar */}
                                <div className="relative flex-shrink-0">
                                    <Image
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        width={44}
                                        height={44}
                                        className="rounded-full object-cover object-top"
                                        style={{
                                            boxShadow: "0 0 0 2px rgba(232,50,26,0.25), 0 0 0 4px rgba(232,50,26,0.08)",
                                        }}
                                    />
                                    {/* Verified dot */}
                                    <div
                                        className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center"
                                        style={{ background: "#2AB7A0", borderColor: "#0F1219" }}
                                    >
                                        <Check className="h-2 w-2 text-white" strokeWidth={3} />
                                    </div>
                                </div>

                                {/* Name + role */}
                                <div>
                                    <div className="font-semibold text-white">{testimonial.name}</div>
                                    <div className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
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
                                className="h-1 rounded-full transition-all duration-300 cursor-pointer"
                                style={{
                                    width: i === activeTestimonial ? "24px" : "8px",
                                    background:
                                        i === activeTestimonial
                                            ? "#E8321A"
                                            : "rgba(255,255,255,0.15)",
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── RIGHT PANEL ────────────────────────────────────────── */}
            <div className="flex w-full lg:w-1/2 items-center justify-center bg-background p-8">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto w-full max-w-[380px] space-y-8"
                >
                    {/* Header */}
                    <div className="space-y-2 text-center">
                        <Logo className="justify-center mb-6" />
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                        <p className="text-muted-foreground">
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

                        <div className="text-center text-xs text-muted-foreground uppercase tracking-widest">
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
                                        className="text-xs text-primary hover:underline"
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
                                <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                                    {error}
                                </div>
                            )}

                            <Button type="submit" className="w-full h-11" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Sign In <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/signup"
                            className="font-semibold text-primary hover:underline"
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
