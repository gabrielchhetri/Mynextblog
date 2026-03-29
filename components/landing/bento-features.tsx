"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Search, PenTool, Image as ImageIcon, Globe2, BarChart3, LayoutTemplate, ArrowRight, Sparkles, Languages } from "lucide-react"

function BentoCard({
    children,
    className = "",
    delay = 0,
}: {
    children: React.ReactNode
    className?: string
    delay?: number
}) {
    const prefersReducedMotion = useReducedMotion()

    return (
        <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#1A1A2E] p-6 sm:p-7 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-violet/[0.06] hover:-translate-y-0.5 ${className}`}
        >
            {/* Subtle hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative z-10">{children}</div>
        </motion.div>
    )
}

export function BentoFeatures() {
    return (
        <section className="py-20 md:py-28 bg-[#F4F0FF] dark:bg-[#12101E] relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-violet/[0.04] rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-20 left-0 w-[300px] h-[300px] bg-indigo/[0.03] rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14 sm:mb-16"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-white/80 dark:bg-white/10 border border-violet/10 rounded-full px-4 py-1.5 mb-6 shadow-sm"
                    >
                        <Sparkles className="h-3.5 w-3.5 text-violet" />
                        <span className="text-xs font-semibold text-ink-soft tracking-wide">Features</span>
                    </motion.div>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight mb-4">
                        Why MyNextBlog?
                    </h2>
                    <p className="text-ink-muted text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed">
                        Three AI models chained together. Research, write, generate images, and publish — all from one pipeline.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">

                    {/* ── Large card: AI Pipeline ── */}
                    <BentoCard className="md:col-span-4" delay={0}>
                        <div className="flex flex-col h-full">
                            <div className="mb-6">
                                <div className="inline-flex items-center gap-1.5 bg-violet/6 rounded-full px-3 py-1 mb-4">
                                    <Sparkles className="h-3 w-3 text-violet" />
                                    <span className="text-[11px] font-bold text-violet uppercase tracking-wider">AI Pipeline</span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2">Three models, one click</h3>
                                <p className="text-sm text-ink-muted leading-relaxed max-w-md">
                                    Claude Haiku researches, Claude Sonnet writes, FLUX AI generates images — chained for maximum quality.
                                </p>
                            </div>

                            {/* Visual: Pipeline flow */}
                            <div className="flex-1 flex items-end">
                                <div className="w-full grid grid-cols-3 gap-3">
                                    {[
                                        { icon: Search, name: "Claude Haiku 4.5", role: "Research", gradient: "from-teal/10 to-teal/[0.02]", iconBg: "bg-teal/12", iconColor: "text-teal", roleColor: "text-teal" },
                                        { icon: PenTool, name: "Claude Sonnet 4.6", role: "Write", gradient: "from-violet/10 to-violet/[0.02]", iconBg: "bg-violet/12", iconColor: "text-violet", roleColor: "text-violet" },
                                        { icon: ImageIcon, name: "FLUX AI", role: "Images", gradient: "from-gold/10 to-gold/[0.02]", iconBg: "bg-gold/12", iconColor: "text-gold", roleColor: "text-gold" },
                                    ].map((model, i) => (
                                        <div key={model.name} className="relative">
                                            {i < 2 && (
                                                <div className="absolute top-1/2 -right-3 -translate-y-1/2 z-10 hidden md:block">
                                                    <ArrowRight className="w-3 h-3 text-ink-faint/40" />
                                                </div>
                                            )}
                                            <div className={`bg-gradient-to-b ${model.gradient} rounded-xl p-4 h-full border border-black/[0.03] dark:border-white/[0.06] transition-all duration-300 group-hover:border-black/[0.06]`}>
                                                <div className={`w-10 h-10 rounded-xl ${model.iconBg} flex items-center justify-center mb-3`}>
                                                    <model.icon className={`w-4.5 h-4.5 ${model.iconColor}`} />
                                                </div>
                                                <p className="text-xs font-bold text-ink mb-0.5">{model.name}</p>
                                                <p className={`text-[11px] font-semibold ${model.roleColor} uppercase tracking-wider`}>{model.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </BentoCard>

                    {/* ── Side card: SEO Optimization ── */}
                    <BentoCard className="md:col-span-2" delay={0.05}>
                        <div className="w-11 h-11 rounded-xl bg-teal/8 flex items-center justify-center mb-4">
                            <BarChart3 className="w-5 h-5 text-teal" />
                        </div>
                        <h3 className="text-lg font-bold tracking-tight mb-2">Built-in SEO Audit</h3>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                            Keyword density, readability scores, meta descriptions — optimized before you publish.
                        </p>

                        {/* Mini SEO score visual */}
                        <div className="bg-gradient-to-b from-surface-2/80 to-surface-2/40 rounded-xl p-4 border border-black/[0.03]">
                            <div className="flex items-center justify-between mb-2.5">
                                <span className="text-[11px] font-semibold text-ink-muted">SEO Score</span>
                                <span className="text-lg font-extrabold text-teal">96</span>
                            </div>
                            <div className="h-2.5 bg-surface-3 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-teal to-green rounded-full"
                                    initial={{ width: "0%" }}
                                    whileInView={{ width: "96%" }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-2 mt-3">
                                {[
                                    { label: "Keywords", value: "A+" },
                                    { label: "Readability", value: "92" },
                                    { label: "Meta", value: "Pass" },
                                ].map((item) => (
                                    <div key={item.label} className="text-center">
                                        <p className="text-xs font-bold text-ink">{item.value}</p>
                                        <p className="text-[9px] text-ink-faint">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoCard>

                    {/* ── Bottom left: 6 Native Languages ── */}
                    <BentoCard className="md:col-span-2" delay={0.1}>
                        <div className="w-11 h-11 rounded-xl bg-indigo/8 flex items-center justify-center mb-4">
                            <Languages className="w-5 h-5 text-indigo" />
                        </div>
                        <h3 className="text-lg font-bold tracking-tight mb-2">6 Native Languages</h3>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                            Not translated — written natively from the first token. AI thinks in your language.
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {[
                                { flag: "\ud83c\uddec\ud83c\udde7", name: "EN" },
                                { flag: "\ud83c\uddea\ud83c\uddf8", name: "ES" },
                                { flag: "\ud83c\uddeb\ud83c\uddf7", name: "FR" },
                                { flag: "\ud83c\udde9\ud83c\uddea", name: "DE" },
                                { flag: "\ud83c\udde7\ud83c\uddf7", name: "PT" },
                                { flag: "\ud83c\uddee\ud83c\uddf3", name: "HI" },
                            ].map((lang) => (
                                <div key={lang.name} className="flex items-center gap-1.5 bg-white dark:bg-white/[0.06] rounded-lg px-3 py-2 border border-black/[0.05] dark:border-white/[0.08] shadow-sm shadow-black/[0.02] hover:shadow-md hover:shadow-black/[0.04] transition-shadow duration-300">
                                    <span className="text-sm">{lang.flag}</span>
                                    <span className="text-[11px] font-semibold text-ink-soft">{lang.name}</span>
                                </div>
                            ))}
                        </div>
                    </BentoCard>

                    {/* ── Bottom center: 8+ Publishing Platforms ── */}
                    <BentoCard className="md:col-span-2" delay={0.15}>
                        <div className="w-11 h-11 rounded-xl bg-sky/8 flex items-center justify-center mb-4">
                            <Globe2 className="w-5 h-5 text-sky" />
                        </div>
                        <h3 className="text-lg font-bold tracking-tight mb-2">8+ CMS Platforms</h3>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                            Publish to WordPress, Ghost, Medium, Webflow, and more with one click.
                        </p>

                        <div className="grid grid-cols-4 gap-2">
                            {[
                                { letter: "W", name: "WP", color: "#21759B" },
                                { letter: "G", name: "Ghost", color: "var(--ink)" },
                                { letter: "M", name: "Medium", color: "var(--ink)" },
                                { letter: "Wf", name: "Webflow", color: "#4353FF" },
                            ].map((p) => (
                                <div key={p.name} className="flex flex-col items-center gap-1.5 bg-white dark:bg-white/[0.06] rounded-xl py-3 border border-black/[0.04] dark:border-white/[0.08] shadow-sm shadow-black/[0.02] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                                    <span className="text-sm font-bold" style={{ color: p.color }}>{p.letter}</span>
                                    <span className="text-[9px] text-ink-muted font-medium">{p.name}</span>
                                </div>
                            ))}
                        </div>
                    </BentoCard>

                    {/* ── Bottom right: 24 Templates ── */}
                    <BentoCard className="md:col-span-2" delay={0.2}>
                        <div className="w-11 h-11 rounded-xl bg-rose/8 flex items-center justify-center mb-4">
                            <LayoutTemplate className="w-5 h-5 text-rose" />
                        </div>
                        <h3 className="text-lg font-bold tracking-tight mb-2">24 Blog Templates</h3>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                            Listicles, how-tos, comparisons, tutorials — pick a format, customize the style.
                        </p>

                        <div className="grid grid-cols-3 gap-1.5">
                            {[
                                { accent: "bg-violet/15", border: "border-violet/10", widths: ["85%", "92%", "78%"] },
                                { accent: "bg-teal/15", border: "border-teal/10", widths: ["90%", "75%", "88%", "82%"] },
                                { accent: "bg-gold/15", border: "border-gold/10", widths: ["80%", "95%", "86%"] },
                                { accent: "bg-sky/15", border: "border-sky/10", widths: ["88%", "79%", "93%", "84%"] },
                                { accent: "bg-rose/15", border: "border-rose/10", widths: ["92%", "83%", "76%"] },
                                { accent: "bg-green/15", border: "border-green/10", widths: ["85%", "90%", "78%", "87%"] },
                            ].map((tmpl, i) => (
                                <div key={i} className={`bg-white dark:bg-white/[0.06] rounded-lg p-2 space-y-1 border ${tmpl.border} hover:shadow-sm transition-shadow duration-300`}>
                                    <div className={`h-4 w-full ${tmpl.accent} rounded`} />
                                    {tmpl.widths.map((w, j) => (
                                        <div key={j} className="h-1 bg-ink/5 rounded" style={{ width: w }} />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </BentoCard>
                </div>
            </div>
        </section>
    )
}
