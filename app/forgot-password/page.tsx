"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase-client"
import { ArrowLeft, ArrowRight, Loader2, Mail } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { Logo } from "@/components/brand/logo"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [sent, setSent] = useState(false)
    const supabase = createClient()

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/auth/callback?next=/dashboard/settings`,
            })
            if (error) throw error
            setSent(true)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-transparent px-4 py-4 md:px-6 md:py-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="page-shell mx-auto w-full max-w-105 space-y-8 px-8 py-10"
            >
                {/* Header */}
                <div className="space-y-2 text-center">
                    <Logo className="justify-center mb-6" />
                    <h1 className="text-3xl font-bold tracking-tight font-display">
                        {sent ? "Check your email" : "Reset your password"}
                    </h1>
                    <p className="text-ink-muted">
                        {sent
                            ? "We sent a password reset link to your email address."
                            : "Enter your email and we'll send you a reset link."}
                    </p>
                </div>

                {sent ? (
                    <div className="space-y-6">
                        {/* Success state */}
                        <div className="flex flex-col items-center gap-4 py-4">
                            <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center">
                                <Mail className="w-6 h-6 text-teal" />
                            </div>
                            <p className="text-sm text-ink-muted text-center max-w-xs">
                                If an account exists for <span className="font-semibold text-ink">{email}</span>, you&apos;ll receive a reset link shortly.
                            </p>
                        </div>

                        <Button
                            onClick={() => { setSent(false); setEmail("") }}
                            variant="outline"
                            className="w-full h-11"
                        >
                            Try another email
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleReset} className="space-y-4">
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

                        {error && (
                            <div className="text-sm text-rose bg-rose/10 border border-rose/20 rounded-md px-3 py-2">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full h-11" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Send Reset Link <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>
                )}

                <div className="text-center">
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:underline"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Sign In
                    </Link>
                </div>
            </motion.div>
        </div>
    )
}
