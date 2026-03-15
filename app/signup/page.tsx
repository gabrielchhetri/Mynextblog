"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase-client"
import { PRICING_TIERS } from "@/lib/pricing"
import { ArrowRight, Loader2, Sparkles, Check, Globe, Mail } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { motion } from "framer-motion"
import { Logo } from "@/components/brand/logo"

function SignupForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const plan = searchParams.get('plan') // 'trial', 'starter', 'pro', 'agency'
    const prefilledEmail = searchParams.get('email') || ""
    const selectedPlan = plan === 'trial' ? PRICING_TIERS.trial : PRICING_TIERS.starter

    const [step, setStep] = useState<'form' | 'verify'>('form')
    const [email, setEmail] = useState(prefilledEmail)
    const [password, setPassword] = useState("")
    const [fullName, setFullName] = useState("")
    const [source, setSource] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const supabase = createClient()

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                    data: { full_name: fullName, signup_source: source },
                },
            })
            if (error) {
                setError(
                    error.message.includes('already registered')
                        ? 'Account already exists. Sign in instead.'
                        : error.message
                )
                return
            }
            setStep('verify')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    const handleGoogleSignup = async () => {
        setIsLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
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
            {/* Left Panel: Visual/Benefits */}
            <div className="page-shell relative hidden w-1/2 items-center justify-center overflow-hidden border-r-0 p-12 lg:flex">

                {/* Subtle grid */}
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)',
                        backgroundSize: '28px 28px'
                    }}
                />

                {/* Brand red glow, bottom left */}
                <div className="absolute bottom-0 left-0 w-125 h-125 rounded-full blur-[120px] opacity-20 pointer-events-none bg-violet -translate-x-[30%] translate-y-[30%]"
                />

                {/* Subtle second glow: top right */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-10 pointer-events-none bg-teal translate-x-[30%] -translate-y-[30%]"
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative z-10 max-w-lg space-y-8"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-violet/30 bg-violet/10 text-violet">
                        <Sparkles className="mr-2 h-3.5 w-3.5" />
                        $1 Pro Trial (Limited LTD Access)
                    </div>

                    {/* Headline */}
                    <h2 className="font-black tracking-tighter leading-none text-ink"
                        style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
                        Autonomous Blogging in{' '}
                        <span className="text-violet">6 Native</span>{' '}
                        Languages.
                    </h2>

                    {/* Feature list */}
                    <ul className="space-y-4 pt-2">
                        {[
                            "Native Research (6 Languages)",
                            "Deep-Dive AI (Gemini 2.5)",
                            "LTD Lifetime Access Available",
                            "One-Click WP / Ghost Export"
                        ].map((item, i) => (
                            <motion.li
                                key={item}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-3 text-ink-soft"
                            >
                                <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 bg-violet/15 border border-violet/30">
                                    <Check className="h-3 w-3 text-violet" />
                                </div>
                                <span className="text-sm font-medium">{item}</span>
                            </motion.li>
                        ))}
                    </ul>

                    {/* Bottom credit note */}
                    <p className="text-xs pt-4 text-ink-muted">
                        Join 500+ bloggers already publishing with MyNextBlog
                    </p>
                </motion.div>
            </div>

            {/* Right Panel: Form */}
            <div className="flex w-full items-center justify-center p-4 lg:w-1/2 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="page-shell mx-auto w-full max-w-105 space-y-8 px-8 py-10"
                >
                    <div className="space-y-2 text-center">
                        <Logo className="justify-center mb-6" />
                        <h1 className="text-3xl font-bold tracking-tight font-display">Create an account</h1>
                        <p className="text-ink-muted">Start your 7-day $1 Pro Trial</p>
                    </div>

                    <div className="grid gap-4">
                        <Button variant="outline" onClick={handleGoogleSignup} disabled={isLoading} className="h-11 relative">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (
                                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                                    <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                                </svg>
                            )}
                            Sign up with Google
                        </Button>

                        <div className="text-center text-xs text-ink-muted uppercase tracking-widest">Or with email</div>

                        {step === 'verify' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-6 rounded-2xl bg-violet/10 border border-violet/20 text-center space-y-4"
                            >
                                <div className="h-12 w-12 rounded-full bg-violet/20 flex items-center justify-center mx-auto text-violet">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Check your email</h3>
                                    <p className="text-ink-muted text-sm mt-2">
                                        We&apos;ve sent a confirmation link to <span className="font-semibold text-ink">{email}</span>.
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => supabase.auth.resend({ type: 'signup', email })}
                                >
                                    Resend Email
                                </Button>
                                <Button variant="ghost" className="w-full text-xs" onClick={() => setStep('form')}>
                                    Edit Email
                                </Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSignup} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName">Full Name</Label>
                                    <Input id="fullName" placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} required disabled={isLoading} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="source">How did you hear about us?</Label>
                                    <Select value={source} onValueChange={setSource}>
                                        <SelectTrigger id="source" className="w-full h-11">
                                            <SelectValue placeholder="Select a source" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="chatgpt">ChatGPT</SelectItem>
                                            <SelectItem value="gemini">Google Gemini</SelectItem>
                                            <SelectItem value="perplexity">Perplexity AI</SelectItem>
                                            <SelectItem value="claude">Claude AI</SelectItem>
                                            <SelectItem value="google">Google Search</SelectItem>
                                            <SelectItem value="bing">Bing Search</SelectItem>
                                            <SelectItem value="reddit">Reddit</SelectItem>
                                            <SelectItem value="g2">G2 / Review site</SelectItem>
                                            <SelectItem value="linkedin">LinkedIn</SelectItem>
                                            <SelectItem value="twitter">Twitter / X</SelectItem>
                                            <SelectItem value="friend">Friend / Colleague</SelectItem>
                                            <SelectItem value="youtube">YouTube</SelectItem>
                                            <SelectItem value="blog">Blog / Article</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {error && <div className="text-sm text-rose bg-rose/10 border border-rose/20 rounded-md px-3 py-2">{error}</div>}
                                <Button type="submit" className="w-full h-11" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Create Account <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </form>
                        )}
                    </div>

                    <div className="text-center text-sm text-ink-muted">
                        Already have an account? <Link href="/login" className="font-semibold text-violet hover:underline">Sign in</Link>
                    </div>
                </motion.div>
            </div >
        </div >
    )
}

export default function SignupPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-ink-muted" /></div>}>
            <SignupForm />
        </Suspense>
    )
}
