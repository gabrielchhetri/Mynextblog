"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { CheckCircle, Zap, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase-client"
import confetti from "canvas-confetti"

export default function PaymentSuccessPage() {
    const router = useRouter()
    const [credits, setCredits] = useState<number | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        // Trigger confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        })

        // Fetch updated credits
        const fetchCredits = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push('/login')
                return
            }

            const { data: profile } = await supabase
                .from('profiles')
                .select('credits_remaining')
                .eq('id', user.id)
                .single()

            if (profile) {
                setCredits(profile.credits_remaining)
            }
            setIsLoading(false)
        }

        fetchCredits()
    }, [router, supabase])

    return (
        <div className="min-h-screen bg-bg flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="max-w-md w-full"
            >
                <div className="bg-card rounded-3xl border shadow-2xl overflow-hidden">
                    {/* Success Icon */}
                    <div className="p-8 text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex h-20 w-20 rounded-full bg-teal/10 items-center justify-center mb-6"
                        >
                            <CheckCircle className="h-10 w-10 text-teal" />
                        </motion.div>

                        <h1 className="text-3xl font-black tracking-tight mb-2">
                            Payment Successful!
                        </h1>
                        <p className="text-muted-foreground font-medium mb-8">
                            Your credits have been added to your account
                        </p>

                        {/* Credits Display */}
                        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 mb-6 border border-primary/20">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                <Zap className="h-6 w-6 text-primary" />
                                <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                                    Available Credits
                                </span>
                            </div>
                            {isLoading ? (
                                <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                            ) : (
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-5xl font-black text-primary"
                                >
                                    {credits ?? 0}
                                </motion.div>
                            )}
                        </div>

                        {/* Receipt Info */}
                        <div className="text-xs text-muted-foreground space-y-1 mb-6">
                            <p>✓ Credits never expire</p>
                            <p>✓ Receipt sent to your email</p>
                            <p>✓ Start generating content immediately</p>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            <Button
                                onClick={() => router.push('/dashboard/new')}
                                className="w-full h-12 font-bold"
                                style={{ background: '#E8321A' }}
                            >
                                Generate Your First Post
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => router.push('/dashboard')}
                                className="w-full h-12 font-bold"
                            >
                                Go to Dashboard
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
