"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle2, Loader2, LockKeyhole } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/brand/logo"
import { createClient } from "@/lib/supabase-client"

export default function ResetPasswordPage() {
    const router = useRouter()
    const supabase = createClient()
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isCheckingSession, setIsCheckingSession] = useState(true)
    const [hasRecoverySession, setHasRecoverySession] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        let isMounted = true

        const checkRecoverySession = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser()
                if (!isMounted) return
                setHasRecoverySession(Boolean(user))
            } finally {
                if (isMounted) setIsCheckingSession(false)
            }
        }

        checkRecoverySession()

        return () => {
            isMounted = false
        }
    }, [supabase])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (password.length < 8) {
            setError("Password must be at least 8 characters.")
            return
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.")
            return
        }

        setIsLoading(true)
        setError(null)

        try {
            const { error: updateError } = await supabase.auth.updateUser({ password })
            if (updateError) throw updateError

            setSuccess(true)
            setTimeout(() => {
                router.push("/dashboard/settings?tab=profile")
            }, 1500)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update password.")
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
                <div className="space-y-2 text-center">
                    <Logo className="justify-center mb-6" />
                    <h1 className="text-3xl font-bold tracking-tight font-display">
                        {success ? "Password updated" : "Set a new password"}
                    </h1>
                    <p className="text-ink-muted">
                        {success
                            ? "Redirecting you back to your account settings."
                            : "Choose a new password to complete your recovery flow."}
                    </p>
                </div>

                {isCheckingSession ? (
                    <div className="flex justify-center py-6">
                        <Loader2 className="h-8 w-8 animate-spin text-ink-muted" />
                    </div>
                ) : success ? (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center gap-4 py-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10">
                                <CheckCircle2 className="h-7 w-7 text-teal" />
                            </div>
                            <p className="max-w-xs text-center text-sm text-ink-muted">
                                Your password has been changed successfully.
                            </p>
                        </div>
                    </div>
                ) : !hasRecoverySession ? (
                    <div className="space-y-5 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose/10">
                            <LockKeyhole className="h-6 w-6 text-rose" />
                        </div>
                        <p className="text-sm text-ink-muted">
                            This recovery link is invalid or has expired. Request a new reset email to continue.
                        </p>
                        <Button asChild className="w-full h-11">
                            <Link href="/forgot-password">Request New Reset Link</Link>
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="password">New password</Label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm password</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {error && (
                            <div className="rounded-md border border-rose/20 bg-rose/10 px-3 py-2 text-sm text-rose">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full h-11" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Update Password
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
