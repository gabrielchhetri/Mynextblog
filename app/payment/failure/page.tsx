"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { XCircle, RefreshCw, ArrowLeft, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Suspense } from "react"

function PaymentFailureContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const errorMessage = searchParams.get('error') || 'Payment was not completed'

    return (
        <div className="min-h-screen bg-bg flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="max-w-md w-full"
            >
                <div className="bg-card rounded-3xl border shadow-2xl overflow-hidden">
                    <div className="p-8 text-center">
                        {/* Error Icon */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex h-20 w-20 rounded-full bg-red-500/10 items-center justify-center mb-6"
                        >
                            <XCircle className="h-10 w-10 text-red-500" />
                        </motion.div>

                        <h1 className="text-3xl font-black tracking-tight mb-2">
                            Payment Failed
                        </h1>
                        <p className="text-muted-foreground font-medium mb-6">
                            {errorMessage}
                        </p>

                        {/* Common Issues */}
                        <div className="bg-muted/30 rounded-2xl p-6 mb-6 text-left">
                            <h3 className="text-sm font-bold mb-3 text-ink">
                                Common issues:
                            </h3>
                            <ul className="space-y-2 text-xs text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-0.5">•</span>
                                    <span>Insufficient funds in your account</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-0.5">•</span>
                                    <span>Card declined by your bank</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-0.5">•</span>
                                    <span>Incorrect card details entered</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-0.5">•</span>
                                    <span>Payment window timed out</span>
                                </li>
                            </ul>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            <Button
                                onClick={() => router.push('/dashboard')}
                                className="w-full h-12 font-bold"
                                style={{ background: '#E8321A' }}
                            >
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Try Again
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => router.push('/dashboard')}
                                className="w-full h-12 font-bold"
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Dashboard
                            </Button>
                        </div>

                        {/* Support */}
                        <div className="mt-6 pt-6 border-t border-border">
                            <p className="text-xs text-muted-foreground mb-3">
                                Still having issues?
                            </p>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs font-bold"
                                onClick={() => window.location.href = 'mailto:support@mynextblog.com'}
                            >
                                <Mail className="mr-2 h-3 w-3" />
                                Contact Support
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default function PaymentFailurePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PaymentFailureContent />
        </Suspense>
    )
}
