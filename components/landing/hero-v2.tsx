"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { User } from "@supabase/supabase-js"

export function HeroV2() {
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
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 -z-10">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[10%] top-[20%] h-125 w-125 rounded-full bg-violet/10 blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, -100, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute right-[10%] bottom-[20%] h-125 w-125 rounded-full bg-teal-500/10 blur-[120px]"
                />
            </div>

            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text Content */}
                    <div className="flex flex-col items-start">
                        {/* Trust Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/10 px-4 py-1.5 text-sm font-semibold text-violet mb-8"
                        >
                            <Sparkles className="h-3 w-3" />
                            Trusted by 1,200+ Content Leads
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
                        >
                            From keyword to{" "}
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-violet to-red-600 italic">
                                publish-ready
                            </span>{" "}
                            blog post in one click.
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl text-ink-soft mb-8 leading-relaxed max-w-xl"
                        >
                            Claude Sonnet 4.6 writes SEO-optimized articles, FLUX AI generates unique images, and we export clean HTML to WordPress, Ghost, Medium, and 5 more platforms.
                        </motion.p>

                        {/* Inline Signup / Dashboard CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="w-full max-w-lg mb-6"
                        >
                            {user ? (
                                <Link href="/dashboard" className="block">
                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <Button size="lg" className="w-full h-14 text-lg rounded-full font-bold shadow-lg shadow-violet/25 hover:shadow-violet/40 transition-all">
                                            Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                                        </Button>
                                    </motion.div>
                                </Link>
                            ) : (
                                <form onSubmit={handleInlineSignup} className="flex flex-col sm:flex-row gap-3">
                                    <div className="relative flex-1">
                                        <Input
                                            id="hero-email"
                                            name="email"
                                            type="email"
                                            placeholder="Enter your work email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="h-14 px-6 text-lg rounded-full border-2 border-ink-muted/20 bg-bg focus:border-violet"
                                            required
                                        />
                                    </div>
                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                        <Button
                                            type="submit"
                                            size="lg"
                                            disabled={isSubmitting}
                                            className="h-14 px-8 text-lg rounded-full font-bold shadow-lg shadow-violet/25 hover:shadow-violet/40 transition-all whitespace-nowrap bg-violet hover:bg-violet/90"
                                        >
                                            {isSubmitting ? "..." : "Start Free Trial"}
                                            <ArrowRight className="ml-2 h-5 w-5" />
                                        </Button>
                                    </motion.div>
                                </form>
                            )}
                        </motion.div>

                        {/* Trust Indicators */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap items-center gap-6 text-sm text-ink-soft"
                        >
                            <div className="flex items-center gap-1.5">
                                <Check className="h-4 w-4 text-teal-500" />
                                <span className="font-semibold">No subscription</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="h-4 w-4 text-teal-500" />
                                <span className="font-semibold">8+ CMS integrations</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="h-4 w-4 text-teal-500" />
                                <span className="font-semibold">7-day money-back</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Hero Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="relative hidden lg:block"
                    >
                        <div className="aspect-square max-w-lg mx-auto rounded-3xl bg-white/2 border border-white/6 flex items-center justify-center">
                            <div className="text-center p-12">
                                <div className="text-6xl mb-4">✨</div>
                                <p className="text-lg font-bold text-ink-soft">AI-Powered Pipeline</p>
                                <p className="text-sm text-ink-muted mt-2">Research → Write → Illustrate → Publish</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
