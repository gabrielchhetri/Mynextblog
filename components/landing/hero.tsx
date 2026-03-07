"use client"

import { createClient } from "@/lib/supabase-client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Check, Search, PenTool, Image as ImageIcon, Send } from "lucide-react"
import { motion } from "framer-motion"

import { User } from "@supabase/supabase-js"

export function Hero() {
    const [user, setUser] = useState<User | null>(null)
    const [supabase] = useState(() => createClient())
    const [email, setEmail] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [currentFrame, setCurrentFrame] = useState(1)
    const router = useRouter()

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFrame((prev) => (prev % 10) + 1)
        }, 150)
        return () => clearInterval(interval)
    }, [])

    const handleInlineSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return
        setIsSubmitting(true)
        router.push(`/signup?email=${encodeURIComponent(email)}`)
    }

    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, 100, 0],
                        y: [0, 50, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-red-500/10 blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, -100, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute right-[10%] bottom-[20%] h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[120px]"
                />
            </div>

            <div className="container mx-auto max-w-6xl relative z-10 flex flex-col items-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold border-primary/20 bg-primary/10 text-primary mb-8"
                >
                    <span className="mr-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    Founder Pricing: Limited Time Before AppSumo Launch
                </motion.div>

                {/* Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] text-center max-w-5xl mb-8 font-display">
                    From keyword to <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 italic">publish-ready blog post</span> <br className="hidden md:block" />
                    in one click.
                </h1>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed text-center"
                >
                    Automate your entire blog workflow from research to publishing. Claude Sonnet 4.6 writes SEO-optimized articles, FLUX AI generates unique images, and we export clean HTML/Markdown to WordPress, Ghost, Medium, and 5 more platforms. Save 5 to 10 hours per week.
                </motion.p>

                {/* Pipeline Visualization */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16"
                >
                    {[
                        { icon: Search, label: "Claude Researches", color: "bg-blue-500/10 border-blue-500/20", iconColor: "text-blue-500" },
                        { icon: PenTool, label: "Claude Writes", color: "bg-purple-500/10 border-purple-500/20", iconColor: "text-purple-500" },
                        { icon: ImageIcon, label: "FLUX Illustrates", color: "bg-orange-500/10 border-orange-500/20", iconColor: "text-orange-500" },
                        { icon: Send, label: "You Publish", color: "bg-green-500/10 border-green-500/20", iconColor: "text-green-500" }
                    ].map((step, idx) => {
                        const Icon = step.icon
                        return (
                            <div key={idx} className="flex items-center gap-2 md:gap-4">
                                <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl border ${step.color} shadow-lg shadow-black/5`}>
                                    <Icon className={`h-5 w-5 ${step.iconColor}`} />
                                    <span className="font-bold text-sm md:text-base whitespace-nowrap">{step.label}</span>
                                </div>
                                {idx < 3 && <ArrowRight className="h-5 w-5 text-muted-foreground/30 hidden sm:block" />}
                            </div>
                        )
                    })}
                </motion.div>

                {/* Inline Signup Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="w-full max-w-xl mb-6"
                >
                    {user ? (
                        <Link href="/dashboard" className="block">
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button size="lg" className="w-full h-14 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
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
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="h-14 px-6 text-lg rounded-full border-2 border-muted-foreground/20 bg-background focus:border-primary shadow-sm"
                                    required
                                />
                            </div>
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={isSubmitting}
                                    className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all whitespace-nowrap bg-primary hover:opacity-90 font-bold"
                                >
                                    {isSubmitting ? "..." : "Get Founder Access From $49"}
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </motion.div>
                        </form>
                    )}
                </motion.div>

                {/* Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-sm text-muted-foreground/60 mb-8"
                >
                    $1 trial available • Lifetime access from $49 • No monthly fees • 7-day money-back guarantee
                </motion.p>

                {/* Trust Indicators */}
                {!user && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground mb-16 border-t border-muted/20 pt-8"
                    >
                        <div className="flex items-center gap-1.5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                            <Check className="h-4 w-4 text-[#00E396]" />
                            <span className="font-semibold">Claude 4.6 + FLUX AI</span>
                        </div>
                        <div className="flex items-center gap-1.5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                            <Check className="h-4 w-4 text-[#00E396]" />
                            <span className="font-semibold">8 Publishing Platforms</span>
                        </div>
                        <div className="flex items-center gap-1.5 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                            <Check className="h-4 w-4 text-[#00E396]" />
                            <span className="font-semibold">Lifetime Deal Pricing</span>
                        </div>
                    </motion.div>
                )}

                {/* 3D Showcase Area */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="relative w-full max-w-5xl aspect-video mb-12 flex items-center justify-center"
                >
                    {/* Outline Text behind everything */}
                    <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none select-none">
                        <span className="text-[120px] md:text-[200px] font-black outline-text opacity-30 tracking-tighter transform -rotate-3">
                            MyNextBlog
                        </span>
                    </div>

                    {/* Left Glass Card */}
                    <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-0 top-1/4 hidden lg:block glass-card p-6 rounded-3xl z-20"
                    >
                        <div className="text-3xl font-black text-foreground">5,000+</div>
                        <div className="text-xs font-bold text-muted-foreground tracking-widest uppercase">Active Creators</div>
                    </motion.div>

                    {/* Right Glass Card */}
                    <motion.div 
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute right-0 bottom-1/4 hidden lg:block glass-card p-6 rounded-3xl z-20"
                    >
                        <div className="text-3xl font-black text-foreground">15,000+</div>
                        <div className="text-xs font-bold text-muted-foreground tracking-widest uppercase">Posts Generated</div>
                    </motion.div>

                    {/* Main Animated 3D Graphic */}
                    <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-black shadow-2xl border-4 border-white/10 group">
                        {/* Frame Animation */}
                        <img 
                            src={`/3D elements/hero-${currentFrame}.png`} 
                            alt="AI Blog Pipeline Animation"
                            className="w-full h-full object-cover transition-opacity duration-150"
                        />
                        
                        {/* Glow Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-red-500/10 to-transparent pointer-events-none" />
                        
                        {/* Dynamic Rays */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(229,62,62,0.1)_0%,transparent_70%)] blur-3xl pointer-events-none group-hover:opacity-100 opacity-50 transition-opacity duration-1000" />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
