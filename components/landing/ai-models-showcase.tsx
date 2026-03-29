"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion"
import { PenTool, Image as ImageIcon, Search, ArrowRight } from "lucide-react"
import type { ElementType } from "react"

interface ModelCard {
    num: string
    name: string
    role: string
    desc: string
    icon: ElementType
    accent: string
    accentColor: string
    iconBg: string
    highlighted?: boolean
}

function TiltCard({ children, className, disabled }: { children: React.ReactNode; className?: string; disabled?: boolean }) {
    const ref = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const mx = useSpring(x, { stiffness: 400, damping: 30 })
    const my = useSpring(y, { stiffness: 400, damping: 30 })
    const rotateX = useTransform(my, [-0.5, 0.5], ["4deg", "-4deg"])
    const rotateY = useTransform(mx, [-0.5, 0.5], ["-4deg", "4deg"])

    const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current || disabled) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) / r.width)
        y.set((e.clientY - r.top - r.height / 2) / r.height)
    }, [x, y, disabled])

    const onLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ perspective: 600, transformStyle: "preserve-3d" }}
        >
            <motion.div
                style={{
                    rotateX: disabled ? 0 : rotateX,
                    rotateY: disabled ? 0 : rotateY,
                    transformStyle: "preserve-3d",
                }}
                className={className}
            >
                {children}
            </motion.div>
        </motion.div>
    )
}

function ConnectingPipeline() {
    const wrapperRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: wrapperRef,
        offset: ["start end", "end start"],
    })
    const [dashOffset, setDashOffset] = useState(1000)

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        setDashOffset(1000 - v * 1000)
    })

    return (
        <div
            ref={wrapperRef}
            className="hidden md:block absolute top-1/2 left-0 right-0 -translate-y-1/2 z-0 pointer-events-none"
        >
            <svg
                className="w-full h-[2px]"
                preserveAspectRatio="none"
                style={{ overflow: "visible" }}
            >
                <line
                    x1="33.333%"
                    y1="0"
                    x2="66.666%"
                    y2="0"
                    stroke="url(#pipeline-grad)"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                />
                <defs>
                    <linearGradient id="pipeline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="var(--violet)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.3" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    )
}

export function AIModelsShowcase() {
    const prefersReducedMotion = useReducedMotion()
    const [isDesktop, setIsDesktop] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
    )

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)")
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
        mq.addEventListener("change", handler)
        return () => mq.removeEventListener("change", handler)
    }, [])

    const tiltDisabled = !isDesktop || !!prefersReducedMotion

    const models: ModelCard[] = [
        {
            num: "01",
            name: "Claude Haiku 4.5",
            role: "AI Research",
            desc: "Lightning-fast research agent discovers sources, analyzes topics, and structures information in real time.",
            icon: Search,
            accent: "text-teal",
            accentColor: "rgba(20, 184, 166, 0.15)",
            iconBg: "bg-teal/8",
        },
        {
            num: "02",
            name: "Claude Sonnet 4.6",
            role: "Content Writing",
            desc: "Anthropic's flagship model writes engaging, SEO-optimized blog posts with natural flow and perfect structure.",
            icon: PenTool,
            accent: "text-violet",
            accentColor: "rgba(139, 92, 246, 0.15)",
            iconBg: "bg-violet/8",
            highlighted: true,
        },
        {
            num: "03",
            name: "FLUX AI",
            role: "Image Generation",
            desc: "State-of-the-art image generation creates unique, contextual visuals matched to every blog post.",
            icon: ImageIcon,
            accent: "text-gold",
            accentColor: "rgba(245, 158, 11, 0.15)",
            iconBg: "bg-gold/8",
        },
    ]

    return (
        <section className="py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-14">
                    <h2 className="font-display font-bold text-3xl md:text-[2.5rem] tracking-tight mb-3">
                        Transform Your Content With AI
                    </h2>
                    <p className="text-ink-soft text-[15px] max-w-xl mx-auto">
                        Three cutting-edge AI models chained together. Each does what it does best.
                    </p>
                </div>

                {/* Cards with connecting pipeline */}
                <div className="relative grid md:grid-cols-3 gap-5">
                    {/* Animated connecting pipeline — hidden on mobile */}
                    <ConnectingPipeline />

                    {/* Simple arrow fallbacks between cards — hidden on mobile */}
                    <div className="hidden md:flex absolute top-1/2 left-0 right-0 -translate-y-1/2 z-0 items-center justify-between px-[calc(33.333%_-_16px)] pointer-events-none">
                        <div className="flex items-center gap-1 text-ink-faint/40">
                            <div className="w-8 h-px bg-ink-faint/20" />
                            <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex items-center gap-1 text-ink-faint/40">
                            <div className="w-8 h-px bg-ink-faint/20" />
                            <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                    </div>

                    {models.map((model, i) => {
                        const Icon = model.icon
                        return (
                            <TiltCard key={i} disabled={tiltDisabled}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={prefersReducedMotion ? {} : { translateY: -4 }}
                                    className={`group relative z-10 rounded-2xl p-7 transition-all duration-200 backdrop-blur-sm ${
                                        model.highlighted
                                            ? "bg-violet/[0.06] border border-violet/15 shadow-sm"
                                            : "bg-surface-2/60 border border-transparent hover:border-black/[0.06] hover:shadow-md"
                                    }`}
                                >
                                    {/* Subtle glow on hover */}
                                    <div
                                        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                                        style={{ background: `radial-gradient(circle at 50% 0%, ${model.accentColor}, transparent 70%)` }}
                                    />

                                    <div className="relative">
                                        <div className="flex items-center gap-3 mb-5">
                                            <span className="text-xs font-bold text-ink-faint tracking-wider">{model.num}</span>
                                        </div>

                                        <div className={`mb-4 h-11 w-11 rounded-xl ${model.iconBg} flex items-center justify-center`}>
                                            <Icon className={`h-5 w-5 ${model.accent}`} />
                                        </div>

                                        <h3 className="text-base font-bold mb-1">{model.name}</h3>
                                        <p className={`text-xs font-semibold ${model.accent} mb-3 uppercase tracking-wider`}>{model.role}</p>
                                        <p className="text-sm text-ink-muted leading-relaxed">{model.desc}</p>
                                    </div>
                                </motion.div>
                            </TiltCard>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
