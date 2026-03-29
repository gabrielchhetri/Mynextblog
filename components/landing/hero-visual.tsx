
"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef } from "react"
import { ArrowUpRight, BarChart3, Calendar, FileText, Globe, MoreHorizontal, PenLine, Search, Users } from "lucide-react"

export function HeroVisual() {
    const ref = useRef<HTMLDivElement>(null)

    // Mouse position state
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    // Smooth spring physics for tilt
    const mouseX = useSpring(x, { stiffness: 300, damping: 30 })
    const mouseY = useSpring(y, { stiffness: 300, damping: 30 })

    // Calculate rotation based on mouse position relative to center
    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"])

    // Handle mouse move to update spring values
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseXFromCenter = e.clientX - rect.left - width / 2
        const mouseYFromCenter = e.clientY - rect.top - height / 2

        // Normalize values to -0.5 to 0.5
        x.set(mouseXFromCenter / width)
        y.set(mouseYFromCenter / height)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective: 1000,
                transformStyle: "preserve-3d",
            }}
            className="w-full h-full flex items-center justify-center p-4 sm:p-8"
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="dark-container relative w-full max-w-4xl aspect-16/10 rounded-2xl bg-neutral-900 border border-white/10 shadow-2xl overflow-hidden"
            >
                {/* Dashboard Header */}
                <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-white/5">
                    <div className="flex items-center gap-2">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-6 w-48 bg-white/10 rounded-md border border-white/5 flex items-center px-2">
                            <Search className="h-3 w-3 text-neutral-500 mr-2" />
                            <div className="h-2 w-20 bg-neutral-700 rounded-sm" />
                        </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10" />
                </div>

                {/* Dashboard Body */}
                <div className="flex h-full">
                    {/* Sidebar */}
                    <div className="w-48 border-r border-white/10 p-4 space-y-6 hidden md:block bg-white/10">
                        <div className="space-y-1">
                            {[
                                { icon: BarChart3, active: true },
                                { icon: FileText, active: false },
                                { icon: Calendar, active: false },
                                { icon: Users, active: false },
                            ].map((item, i) => (
                                <div key={i} className={`h-8 rounded-md flex items-center gap-3 px-2 ${item.active ? 'bg-violet/20 text-violet' : 'text-neutral-500'}`}>
                                    <item.icon className="h-4 w-4" />
                                    <div className={`h-2 rounded-sm ${item.active ? 'w-20 bg-violet/40' : 'w-16 bg-neutral-700'}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 p-6 space-y-6 bg-neutral-950">
                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-24 rounded-xl bg-white/10 border border-white/5 p-4 space-y-2">
                                    <div className="h-2 w-12 bg-neutral-700 rounded-sm" />
                                    <div className="h-8 w-24 bg-white/10 rounded-md animate-pulse" />
                                </div>
                            ))}
                        </div>

                        {/* Recent Usage Chart Mockup */}
                        <div className="h-48 rounded-xl bg-white/10 border border-white/5 p-4 flex items-end justify-between gap-2">
                            {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 95].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: 0.5 + (i * 0.05), ease: "easeOut" }}
                                    className="w-full bg-linear-to-t from-violet/20 to-violet/60 rounded-t-sm"
                                />
                            ))}
                        </div>

                        {/* Floating "Generated" Card - Parallax Layer */}
                        <motion.div
                            style={{
                                z: 50,
                                x: useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
                                y: useTransform(mouseY, [-0.5, 0.5], [-10, 10]),
                            }}
                            className="absolute bottom-10 right-10 w-64 bg-neutral-900 border border-white/10 rounded-xl p-4 shadow-2xl z-20"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 rounded-lg bg-green-500/20 text-green-400">
                                    <Globe className="h-4 w-4" />
                                </div>
                                <div>
                                    <div className="text-xs text-neutral-400">Article Published</div>
                                    <div className="text-sm font-medium text-white">The Future of AI</div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-xs text-neutral-500">
                                <span>Just now</span>
                                <div className="flex items-center gap-1 text-green-400">
                                    <ArrowUpRight className="h-3 w-3" />
                                    View
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}
