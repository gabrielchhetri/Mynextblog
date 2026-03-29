"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { User } from "@supabase/supabase-js"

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
        <section className="px-4 sm:px-6 py-8 sm:py-12">
            <div className="max-w-4xl mx-auto rounded-[28px] bg-gradient-to-br from-[#F4F0FF] via-[#EDE8FF] to-[#F4F0FF] dark:from-[#16142A] dark:via-[#1A1830] dark:to-[#16142A] border border-violet/10 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet/[0.08] blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[300px] h-[200px] bg-indigo/[0.05] blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-violet/20" />
                <div className="absolute top-20 right-20 w-1.5 h-1.5 rounded-full bg-indigo/20" />
                <div className="absolute bottom-16 left-1/4 w-1 h-1 rounded-full bg-violet/15" />

                <div className="py-16 sm:py-20 md:py-24 px-6 sm:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-white/70 dark:bg-white/10 border border-violet/10 rounded-full px-4 py-1.5 mb-6 shadow-sm"
                    >
                        <Sparkles className="h-3.5 w-3.5 text-violet" />
                        <span className="text-xs font-semibold text-ink-soft tracking-wide">Start creating today</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold mb-4 leading-[1.15] tracking-tight text-ink"
                    >
                        Everyone deserves great content
                        <br className="hidden sm:block" />
                        — even at 2am.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-sm sm:text-base text-ink-muted max-w-lg mx-auto mb-8 leading-relaxed"
                    >
                        Research, write, and publish blog posts with Claude Sonnet, FLUX AI, and native multilingual support. One pipeline, every platform.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-3"
                    >
                        {user ? (
                            <Link href="/dashboard">
                                <Button className="h-12 px-8 rounded-full text-[15px] font-semibold bg-ink text-white hover:bg-ink/90 shadow-lg shadow-ink/15 transition-all duration-200 hover:shadow-xl hover:shadow-ink/20 active:scale-[0.97] btn-shimmer dark-btn">
                                    Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        ) : (
                            <Link href="/signup">
                                <Button className="h-12 px-8 rounded-full text-[15px] font-semibold bg-ink text-white hover:bg-ink/90 shadow-lg shadow-ink/15 transition-all duration-200 hover:shadow-xl hover:shadow-ink/20 active:scale-[0.97] btn-shimmer dark-btn">
                                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                        <button
                            onClick={() => {
                                const el = document.getElementById("how-it-works")
                                el?.scrollIntoView({ behavior: "smooth" })
                            }}
                            className="h-12 px-6 rounded-full font-semibold text-[15px] text-ink border border-ink/15 bg-white/80 hover:bg-white dark:bg-white/10 dark:hover:bg-white/15 dark:text-white dark:border-white/15 transition-all duration-200 cursor-pointer"
                        >
                            How It Works
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
