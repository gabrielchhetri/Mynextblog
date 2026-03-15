"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { motion } from "framer-motion"
import { useTilt } from "@/components/landing/use-tilt"

export function Features() {
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()
    const supabase = createClient()
    const tilt = useTilt({ maxDeg: 4, stiffness: 350, damping: 28 })

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    return (
        <section className="py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    {/* Left - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="font-display font-bold text-3xl md:text-[2.75rem] leading-[1.15] tracking-tight text-ink mb-5">
                            Get the Most From
                            <br />Every Blog Post
                        </h2>
                        <p className="text-ink-soft text-[15px] leading-relaxed mb-8 max-w-md">
                            Research deeper, write better, and grow your audience with AI-powered
                            blog automation for WordPress, Ghost, Medium, and 5 more platforms.
                        </p>

                        <div className="flex items-center gap-4">
                            <Button
                                onClick={() => router.push(user ? "/dashboard" : "/signup")}
                                className="h-11 px-7 rounded-full font-semibold text-sm bg-ink hover:bg-ink/90 text-white shadow-sm transition-all duration-200"
                            >
                                Get Started
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <button
                                onClick={() => {
                                    const el = document.getElementById("how-it-works")
                                    el?.scrollIntoView({ behavior: "smooth" })
                                }}
                                className="text-sm font-medium text-ink-soft hover:text-ink transition-colors duration-200 cursor-pointer"
                            >
                                See How It Works
                            </button>
                        </div>
                    </motion.div>

                    {/* Right - 3D Chat/Dashboard mockup card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="relative"
                    >
                        <div
                            ref={tilt.ref}
                            onMouseMove={tilt.onMouseMove}
                            onMouseLeave={tilt.onMouseLeave}
                            style={{ perspective: 600 }}
                        >
                            <motion.div
                                style={{
                                    rotateX: tilt.isHoverDevice ? tilt.rotateX : 0,
                                    rotateY: tilt.isHoverDevice ? tilt.rotateY : 0,
                                    transformStyle: "preserve-3d",
                                }}
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="bg-white rounded-2xl border border-black/[0.06] shadow-lg p-5 max-w-sm ml-auto"
                            >
                                {/* Chat header */}
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-8 h-8 rounded-full bg-violet/10 flex items-center justify-center">
                                        <MessageSquare className="w-4 h-4 text-violet" />
                                    </div>
                                    <span className="font-semibold text-sm text-ink">AI Blog Writer</span>
                                    <div className="ml-auto flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
                                        <span className="text-[10px] text-ink-muted">Online</span>
                                    </div>
                                </div>

                                {/* Chat messages */}
                                <div className="space-y-3 mb-4">
                                    <div className="bg-surface-2 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%]">
                                        <p className="text-[13px] text-ink-soft">Write a blog post about sustainable farming practices</p>
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0, x: 10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.4 }}
                                        className="bg-violet/8 rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%] ml-auto"
                                    >
                                        <p className="text-[13px] text-violet flex items-center gap-1.5">
                                            <Search className="w-3 h-3" />
                                            Researching topic with Claude Haiku...
                                        </p>
                                    </motion.div>
                                    <motion.div
                                        initial={{ opacity: 0, x: 10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.6 }}
                                        className="bg-violet/8 rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%] ml-auto"
                                    >
                                        <p className="text-[13px] text-violet flex items-center gap-1.5">
                                            <Sparkles className="w-3 h-3" />
                                            Writing 1,500-word article with Claude Sonnet...
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Input */}
                                <div className="flex items-center gap-2 bg-surface-2 rounded-full px-4 py-2.5">
                                    <span className="text-[13px] text-ink-faint flex-1">Type your topic...</span>
                                    <div className="w-7 h-7 rounded-full bg-ink flex items-center justify-center">
                                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

function Search(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </svg>
    )
}
