"use client"

import { Navbar } from "@/components/landing/navbar"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Sparkles, Calendar, ArrowRight } from "lucide-react"

export default function ChangelogPage() {
    const updates = [
        {
            version: "v2.0.0",
            date: "February 2026",
            title: "The Multi-Model AI Pipeline",
            desc: "Major product evolution with Claude Haiku research, Claude Sonnet 4.6 writing, and FLUX AI image generation. Moved to Lifetime Deal pricing model.",
            type: "Major",
            changes: [
                "Claude Haiku 4.5 Research Engine with real-time web access",
                "Claude Sonnet 4.6 Writing Engine for premium long-form content",
                "FLUX AI Image Generation (Schnell/Dev/Pro tiers)",
                "Native 6-Language Support (EN, ES, FR, DE, PT-BR, HI)",
                "Lifetime Deal Pricing ($49, $99, $199)",
                "$1 Trial with 17 credits",
                "17 Professional Blog Templates",
                "Hot Topics API for content ideas",
                "8 Platform Export (WordPress, Ghost, Medium, etc.)",
                "Credit-based pricing system (14 to 20 credits per post)",
                "Dodo Payments Integration",
                "Section-level regeneration (2 credits)"
            ]
        },
        {
            version: "v1.0.0",
            date: "January 2026",
            title: "Public Beta Launch",
            desc: "MyNextBlog goes live with AI-powered blog generation and multi-platform publishing.",
            type: "Major",
            changes: [
                "AI-powered blog post generation",
                "Multi-platform publishing support",
                "SEO optimization features",
                "Content scheduling",
                "Export to HTML and Markdown"
            ]
        },
        {
            version: "v0.9.0",
            date: "December 2025",
            title: "Design System Overhaul",
            desc: "Complete visual redesign with new brand identity and improved user experience.",
            type: "Visual",
            changes: [
                "New landing page design",
                "Redesigned dashboard interface",
                "Dark mode improvements",
                "Performance optimizations",
                "Mobile responsive updates"
            ]
        },
        {
            version: "v0.5.0",
            date: "November 2025",
            title: "The Beginning",
            desc: "Project kickoff after frustration with AI-generated content that made up facts. Started building a research-first approach.",
            type: "Core",
            changes: [
                "Research pipeline prototype",
                "AI model evaluation (Claude Haiku + Sonnet)",
                "Product concept validation",
                "Initial tech stack selection",
                "First working prototype"
            ]
        }
    ]

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans overflow-x-hidden selection:bg-primary/20">
            <Navbar />

            <main className="flex-1 pt-32 pb-20 relative">
                {/* Background Gradients */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-20 animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[100px] opacity-20" />
                </div>

                <div className="container mx-auto px-6 max-w-4xl relative z-10">
                    <div className="text-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6"
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>Product Updates</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                        >
                            Changelog
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-muted-foreground max-w-2xl mx-auto"
                        >
                            Follow our journey as we build the future of AI-powered content creation.
                        </motion.p>
                    </div>

                    <div className="space-y-16 relative">
                        {/* Continuous Line */}
                        <div className="absolute left-[20px] md:left-[8.5rem] top-4 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

                        {updates.map((update, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: i * 0.1 }}
                                className="relative grid md:grid-cols-[120px_1fr] gap-8 md:gap-12"
                            >
                                {/* Date Column */}
                                <div className="hidden md:flex flex-col items-end text-right pt-1">
                                    <span className="font-bold text-lg text-primary">{update.version}</span>
                                    <span className="text-sm text-muted-foreground">{update.date}</span>
                                </div>

                                {/* Content Column */}
                                <div className="relative pl-12 md:pl-0">
                                    {/* Dot */}
                                    <div className="absolute left-[16px] md:-left-[29px] top-2.5 h-2.5 w-2.5 rounded-full bg-background ring-4 ring-primary shadow-[0_0_10px_2px_rgba(var(--primary-rgb),0.5)] z-10" />

                                    {/* Card */}
                                    <div className="group relative bg-background rounded-2xl border border-muted/30 p-6 md:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                                        <div className="flex flex-wrap items-center gap-3 mb-4 md:hidden">
                                            <Badge variant="outline" className="font-mono border-primary/30 text-primary">{update.version}</Badge>
                                            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {update.date}
                                            </span>
                                        </div>

                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <h2 className="text-2xl font-bold tracking-tight">{update.title}</h2>
                                            {update.type && (
                                                <Badge variant="secondary" className="hidden sm:inline-flex opacity-70 group-hover:opacity-100 transition-opacity">
                                                    {update.type}
                                                </Badge>
                                            )}
                                        </div>

                                        <p className="text-muted-foreground mb-6 leading-relaxed">
                                            {update.desc}
                                        </p>

                                        <ul className="space-y-3">
                                            {update.changes.map((change, cI) => (
                                                <li key={cI} className="flex items-start gap-3 text-sm group/item">
                                                    <span className="text-primary mt-1.5 bg-primary/20 p-0.5 rounded-full">
                                                        <ArrowRight className="w-3 h-3 group-hover/item:translate-x-0.5 transition-transform" />
                                                    </span>
                                                    <span className="text-foreground/90">{change}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            <CTA />
            <Footer />
        </div>
    )
}
