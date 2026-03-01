
"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Search, PenLine, Sparkles, CheckCircle2, Globe, Send, BarChart2 } from "lucide-react"

// --- Visual Sub-Components ---

function DiscoveryVisual() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-sm bg-background border rounded-xl shadow-lg overflow-hidden">
                <div className="h-10 border-b flex items-center px-4 bg-muted gap-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <div className="h-4 w-32 bg-muted rounded-full animate-pulse" />
                </div>
                <div className="p-4 space-y-3">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10"
                        >
                            <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                <Sparkles className="h-4 w-4 text-blue-500" />
                            </div>
                            <div className="space-y-1">
                                <div className="h-3 w-24 bg-muted-foreground/20 rounded" />
                                <div className="h-2 w-16 bg-muted-foreground/10 rounded" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="mt-6 flex gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">Analysis Complete</span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">5 Sources Found</span>
            </div>
        </div>
    )
}

function WritingVisual() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-md bg-background border rounded-xl shadow-xl overflow-hidden flex flex-col h-[300px]">
                <div className="h-10 bg-muted border-b flex items-center px-4 gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                </div>
                <div className="p-6 font-mono text-sm leading-relaxed text-muted-foreground">
                    <p>
                        <span className="text-foreground font-semibold">The Future of AI Blogging</span>
                    </p>
                    <br />
                    <p>
                        Artificial Intelligence is not just a tool; it&apos;s a collaborator.
                        By leveraging LLMS, we can unlock creativity at scale...
                        <motion.span
                            animate={{ opacity: [1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-2 h-4 bg-primary align-middle ml-1"
                        />
                    </p>
                </div>
                <div className="mt-auto border-t p-3 flex justify-between items-center bg-muted">
                    <div className="flex gap-2">
                        <div className="h-6 w-6 rounded hover:bg-muted flex items-center justify-center"><b className="serif">B</b></div>
                        <div className="h-6 w-6 rounded hover:bg-muted flex items-center justify-center"><i className="serif">I</i></div>
                    </div>
                    <div className="text-xs text-muted-foreground">Words: 142</div>
                </div>
            </div>
        </div>
    )
}

function SEOVisual() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-muted/20"
                    />
                    <motion.circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-emerald-500"
                        strokeDasharray={2 * Math.PI * 88}
                        strokeDashoffset={2 * Math.PI * 88}
                        whileInView={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - 0.98) }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-5xl font-bold">98</span>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Score</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                {["Keyword Density", "Readability", "Meta Tags", "Links"].map((item, i) => (
                    <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        className="flex items-center gap-2 p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-sm font-medium"
                    >
                        <CheckCircle2 className="h-4 w-4" /> {item}
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

function PublishingVisual() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="w-full max-w-sm bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-3 opacity-20">
                    <Globe className="h-32 w-32 -mr-10 -mt-10" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                            <Send className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Published!</h3>
                            <p className="text-white/80 text-sm">Just now</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                            <span className="flex items-center gap-2 text-sm"><Globe className="h-4 w-4" /> Website</span>
                            <CheckCircle2 className="h-4 w-4 text-green-300" />
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
                            <span className="flex items-center gap-2 text-sm"><BarChart2 className="h-4 w-4" /> Analytics</span>
                            <span className="text-xs bg-white/20 px-2 py-0.5 rounded">Tracking</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}


const features = [
    {
        title: "Deep Discovery",
        description: "Our AI analysis engine scans thousands of sources to find trending angles and verifiable facts.",
        Visual: DiscoveryVisual
    },
    {
        title: "Expert Writing",
        description: "Draft content that sounds like you. Our editor mimics natural writing flow with smart auto-completion.",
        Visual: WritingVisual
    },
    {
        title: "SEO Mastery",
        description: "Hit 100% optimization every time. Real-time scoring ensures you rank for the keywords that matter.",
        Visual: SEOVisual
    },
    {
        title: "Instant Publishing",
        description: "One click to go live. We handle the formatting, meta tags, and distribution across your channels.",
        Visual: PublishingVisual
    }
]

const FeatureText = ({
    feature,
    index,
    total,
    scrollYProgress
}: {
    feature: typeof features[0]
    index: number
    total: number
    scrollYProgress: MotionValue<number>
}) => {
    const range = 1 / total
    const start = index * range
    const end = start + range
    const fadeTime = 0.15

    const opacity = useTransform(scrollYProgress,
        [start, start + fadeTime, end - fadeTime, end],
        [0.5, 1, 1, 0.5]
    )

    const scale = useTransform(scrollYProgress,
        [start, start + fadeTime, end - fadeTime, end],
        [0.98, 1, 1, 0.98]
    )

    return (
        <div className="h-[80vh] flex items-center">
            <motion.div style={{ opacity, scale }} className="space-y-6 max-w-lg">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
                >
                    {feature.title}
                </motion.h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    {feature.description}
                </p>
            </motion.div>
        </div>
    )
}

const FeatureVisual = ({
    feature,
    index,
    total,
    scrollYProgress
}: {
    feature: typeof features[0]
    index: number
    total: number
    scrollYProgress: MotionValue<number>
}) => {
    const range = 1 / total
    const start = index * range
    const end = start + range
    const fadeTime = 0.05

    const opacity = useTransform(scrollYProgress,
        [start, start + fadeTime, end - fadeTime, end],
        [0, 1, 1, 0]
    )

    const scale = useTransform(scrollYProgress,
        [start, start + fadeTime, end - fadeTime, end],
        [0.9, 1, 1, 1.1]
    )

    const display = useTransform(scrollYProgress, (v: number) =>
        (v >= start && v <= end) ? "block" : "none"
    )

    return (
        <motion.div
            style={{ opacity, scale, display }}
            className="absolute inset-0 p-6"
        >
            <feature.Visual />
        </motion.div>
    )
}

export function Scrollytelling() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    return (
        <section id="process" className="bg-background relative">
            <div ref={containerRef} className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Left: Text Content (Scrolls) */}
                    <div className="w-full lg:w-1/2 flex flex-col">
                        {features.map((feature, index) => (
                            <FeatureText
                                key={index}
                                feature={feature}
                                index={index}
                                total={features.length}
                                scrollYProgress={scrollYProgress}
                            />
                        ))}
                    </div>

                    {/* Right: Visual (Sticky) */}
                    <div className="hidden lg:flex lg:w-1/2 sticky top-0 h-screen items-center justify-center">
                        <div className="relative w-full max-w-[500px] aspect-square bg-muted border rounded-3xl overflow-hidden shadow-2xl">
                            {/* Decorative Window Controls */}
                            <div className="absolute top-0 left-0 right-0 h-10 bg-muted border-b flex items-center px-6 gap-2 z-20">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>

                            {/* Content Area */}
                            <div className="absolute inset-0 pt-10 bg-background">
                                {features.map((feature, index) => (
                                    <FeatureVisual
                                        key={index}
                                        feature={feature}
                                        index={index}
                                        total={features.length}
                                        scrollYProgress={scrollYProgress}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
                {/* Spacer at bottom to ensure last item clears */}
                <div className="h-[20vh]" />
            </div>
        </section>
    )
}
