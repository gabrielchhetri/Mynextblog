"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    ArrowRight, MapPin, DollarSign, Briefcase,
    Globe, Coffee, BookOpen, Heart, Zap, Shield,
    Users, Clock, CheckCircle, Send, Laptop, Calendar,
    MessageSquare, Video, Sparkles, Target
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import Script from "next/script"

export default function CareersPage() {
    const positions = [
        {
            title: "Senior Full Stack Engineer",
            dept: "Engineering",
            loc: "Remote (US/EU)",
            type: "Full-time",
            salary: "$160k - $220k",
            equity: true,
            description: "Build the core engines that power our AI research agents. You'll work with Next.js, Supabase, and LangChain to orchestrate complex workflows.",
            tags: ["React", "Node.js", "Postgres"],
            posted: "2024-02-01"
        },
        {
            title: "AI Research Scientist (Falsification)",
            dept: "AI Research",
            loc: "San Francisco, CA / Remote",
            type: "Full-time",
            salary: "$200k - $280k",
            equity: true,
            description: "Lead our 'Truth' initiative. You will design evaluation frameworks to detect and prevent AI hallucinations in generated content.",
            tags: ["Python", "PyTorch", "NLP"],
            posted: "2024-02-01"
        },
        {
            title: "Head of Growth",
            dept: "Marketing",
            loc: "New York, NY / Remote",
            type: "Full-time",
            salary: "$140k - $190k",
            equity: true,
            description: "Scale MyNextBlog from 1,000 to 100,000 users. You'll own the entire funnel, from acquisition to retention.",
            tags: ["B2B SaaS", "SEO", "Analytics"],
            posted: "2024-02-01"
        },
        {
            title: "DevOps Engineer",
            dept: "Infrastructure",
            loc: "Remote",
            type: "Full-time",
            salary: "$150k - $200k",
            equity: true,
            description: "Ensure our agent swarms run smoothly at scale. You'll manage our Kubernetes clusters and optimize GPU inference costs.",
            tags: ["AWS", "Kubernetes", "Terraform"],
            posted: "2024-02-01"
        }
    ]

    const values = [
        {
            icon: <Zap className="h-5 w-5" />,
            title: "Ship Fast, Fix Faster",
            desc: "We release early, learn from users, and iterate quickly. Perfection is the enemy of progress.",
            gradient: "from-amber-500 to-orange-500"
        },
        {
            icon: <Shield className="h-5 w-5" />,
            title: "Default to Transparency",
            desc: "Share context, not just conclusions. If it's not confidential, it's public by default.",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            icon: <CheckCircle className="h-5 w-5" />,
            title: "Verify Everything",
            desc: "We don't guess. Every claim in our product comes with a citation. Apply that rigor internally.",
            gradient: "from-green-500 to-emerald-500"
        },
        {
            icon: <Sparkles className="h-5 w-5" />,
            title: "Stay Curious",
            desc: "The AI landscape changes weekly. Read papers, experiment, share learnings. Curiosity is a job requirement.",
            gradient: "from-purple-500 to-violet-500"
        },
        {
            icon: <Target className="h-5 w-5" />,
            title: "Managers of One",
            desc: "We hire people who don't need to be managed. Set your own goals, own your outcomes.",
            gradient: "from-rose-500 to-pink-500"
        }
    ]

    const benefits = [
        { icon: <Globe className="h-5 w-5" />, title: "Work from Anywhere", desc: "Fully remote, async-first. Work where you're happiest." },
        { icon: <DollarSign className="h-5 w-5" />, title: "$1,500/year Learning", desc: "Books, courses, conferences; invest in yourself." },
        { icon: <Calendar className="h-5 w-5" />, title: "20+ Days PTO", desc: "Plus flexible sick days. We trust you to rest." },
        { icon: <Heart className="h-5 w-5" />, title: "Health Stipend", desc: "$300/month for health insurance or wellness." },
        { icon: <Laptop className="h-5 w-5" />, title: "Equipment Provided", desc: "MacBook Pro, monitor, whatever you need to ship." },
        { icon: <Coffee className="h-5 w-5" />, title: "No-Meeting Wednesdays", desc: "Deep work time is sacred. Protect your focus." }
    ]

    const hiringSteps = [
        { step: 1, title: "Application", time: "5 min", desc: "Simple form, resume optional, just tell us what you've built." },
        { step: 2, title: "Initial Chat", time: "30 min", desc: "Casual video call with a founder. Culture fit and mutual interest." },
        { step: 3, title: "Skills Assessment", time: "1-3 hrs", desc: "Take-home or live coding, your choice. We pay for your time." },
        { step: 4, title: "Team Meet", time: "45 min", desc: "Meet 2-3 team members. Ask us anything." },
        { step: 5, title: "Offer", time: "48 hrs", desc: "Decision within 48 hours. No ghosting, ever." }
    ]

    const testimonials = [
        {
            name: "Gabriel",
            role: "Co-Founder",
            quote: "We built MyNextBlog because we were tired of AI tools that lied. If you want to work on hard problems with people who care about truth, this is the place.",
            initials: "G",
            gradient: "from-blue-500 to-purple-600"
        },
        {
            name: "Future You",
            role: "Your Role Here",
            quote: "This could be your testimonial. We're looking for people who ship, learn, and care about leaving the internet better than they found it.",
            initials: "?",
            gradient: "from-primary to-violet-600"
        }
    ]

    // Generate JobPosting schema for each position
    const jobPostingSchemas = positions.map(job => ({
        "@context": "https://schema.org",
        "@type": "JobPosting",
        "title": job.title,
        "description": job.description,
        "datePosted": job.posted,
        "validThrough": "2025-12-31",
        "employmentType": "FULL_TIME",
        "hiringOrganization": {
            "@type": "Organization",
            "name": "MyNextBlog",
            "sameAs": "https://mynextblog.com"
        },
        "jobLocation": {
            "@type": "Place",
            "address": job.loc.includes("Remote") ? "Remote" : job.loc
        },
        "jobLocationType": "TELECOMMUTE",
        "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": "USD",
            "value": {
                "@type": "QuantitativeValue",
                "minValue": parseInt(job.salary.replace(/[^0-9-]/g, '').split('-')[0]) * 1000,
                "maxValue": parseInt(job.salary.replace(/[^0-9-]/g, '').split('-')[1]) * 1000,
                "unitText": "YEAR"
            }
        }
    }))

    return (
        <>
            {/* Schema.org JobPosting Markup */}
            <Script
                id="job-posting-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchemas) }}
            />

            <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
                <Navbar />

                {/* Hero Section - Mission-first */}
                <section className="pt-40 pb-20 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none -z-10">
                        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
                        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />
                    </div>

                    <div className="container mx-auto px-6 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Badge variant="outline" className="mb-6 py-1.5 px-4 text-sm font-medium border-yellow-500/20 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400">
                                Not Actively Hiring
                            </Badge>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
                                Build the <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Trust Layer</span> for the Global Web
                            </h1>
                            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                                We&apos;re a small team building AI that doesn&apos;t lie, now in 6 native languages. If you believe content should be verified, not hallucinated, helps us dominate global markets.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                                    <Globe className="h-4 w-4 text-primary" /> Remote-first
                                </span>
                                <span className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                                    <Users className="h-4 w-4 text-primary" /> 5 person team
                                </span>
                                <span className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                                    <Zap className="h-4 w-4 text-primary" /> Bootstrapped
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Why MyNextBlog - EVP */}
                <section className="py-20 bg-muted/20">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl md:text-5xl font-black mb-6">Why MyNextBlog?</h2>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                We&apos;re not building another AI slop generator. We&apos;re building the <strong className="text-foreground">antidote</strong>.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="p-8 rounded-2xl bg-background border border-muted/50"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-2xl">🚀</span> Ship code, not slides
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    We don&apos;t have managers of managers. No stakeholder alignment meetings.
                                    You&apos;ll push to production in your first week.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="p-8 rounded-2xl bg-background border border-muted/50"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-2xl">⏰</span> 40-hour weeks. Really.
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Great work happens in focused sprints, not burnout marathons.
                                    We&apos;re building for the long term.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="p-8 rounded-2xl bg-background border border-muted/50"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-2xl">🎯</span> Solve hard problems
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    How do you verify an AI&apos;s claims? How do you build trust at scale?
                                    These are the problems we wake up to solve.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="p-8 rounded-2xl bg-background border border-muted/50"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <span className="text-2xl">💰</span> Bootstrapped & profitable
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    No VC runway clock. No growth-at-all-costs pressure.
                                    We answer to customers, not investors.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">Our Values</Badge>
                            <h2 className="text-4xl md:text-5xl font-black">What We Believe</h2>
                        </motion.div>

                        <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
                            {values.map((value, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center p-6"
                                >
                                    <div className={`mx-auto mb-4 h-12 w-12 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center text-white`}>
                                        {value.icon}
                                    </div>
                                    <h3 className="font-bold mb-2">{value.title}</h3>
                                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-20 bg-muted/20">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">Benefits</Badge>
                            <h2 className="text-4xl md:text-5xl font-black mb-4">Perks That Matter</h2>
                            <p className="text-xl text-muted-foreground">No ping-pong tables. Just things that actually improve your life.</p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            {benefits.map((benefit, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-start gap-4 p-6 rounded-2xl bg-background border border-muted/50"
                                >
                                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        {benefit.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold mb-1">{benefit.title}</h3>
                                        <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Hiring Process */}
                <section className="py-20">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">Hiring Process</Badge>
                            <h2 className="text-4xl md:text-5xl font-black mb-4">What to Expect</h2>
                            <p className="text-xl text-muted-foreground">No mystery. No 8-round interviews. Here&apos;s exactly how it works.</p>
                        </motion.div>

                        <div className="relative">
                            {/* Vertical line */}
                            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" />

                            <div className="space-y-6">
                                {hiringSteps.map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-start gap-6"
                                    >
                                        <div className="hidden md:flex h-12 w-12 rounded-full bg-primary/10 border-2 border-primary items-center justify-center text-primary font-bold shrink-0 z-10">
                                            {step.step}
                                        </div>
                                        <div className="group p-6 rounded-2xl bg-muted border border-muted/50 hover:border-primary/30 transition-all text-center">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="md:hidden h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                                    {step.step}
                                                </span>
                                                <h3 className="font-bold text-lg">{step.title}</h3>
                                                <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                                                    {step.time}
                                                </span>
                                            </div>
                                            <p className="text-muted-foreground">{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="mt-12 text-center p-6 rounded-2xl bg-green-500/20 border border-green-500/30"
                        >
                            <p className="text-green-600 dark:text-green-400 font-medium">
                                ✨ Total time: ~2 weeks from application to offer. We respect your time.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 bg-muted/20">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">From the Team</Badge>
                            <h2 className="text-4xl md:text-5xl font-black">What It&apos;s Like Here</h2>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {testimonials.map((t, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-8 rounded-2xl bg-background border border-muted/50"
                                >
                                    <p className="text-lg mb-6 leading-relaxed italic text-muted-foreground">
                                        &quot;{t.quote}&quot;
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold`}>
                                            {t.initials}
                                        </div>
                                        <div>
                                            <div className="font-bold">{t.name}</div>
                                            <div className="text-sm text-muted-foreground">{t.role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Open Positions */}
                <section className="py-20" id="positions">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <Badge variant="outline" className="mb-4">Future Roles</Badge>
                            <h2 className="text-4xl md:text-5xl font-black">Where We&apos;re Headed</h2>
                            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                                We&apos;re not actively hiring right now — but we&apos;re growing fast. These are the roles we anticipate opening in the near future. If one excites you, reach out early.
                            </p>
                        </motion.div>

                        {/* No active hiring notice */}
                        <div className="mb-10 flex items-start gap-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 px-6 py-4 text-sm text-yellow-700 dark:text-yellow-400">
                            <span className="mt-0.5 shrink-0 text-base">⚠️</span>
                            <p>
                                <strong>No open positions at this time.</strong> The listings below represent anticipated future roles. Applications submitted now will be kept on file and reviewed when positions open.
                            </p>
                        </div>

                        <div className="grid gap-6 opacity-80">
                            {positions.map((job, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className="group relative overflow-hidden rounded-[2rem] bg-background border border-muted/50 p-8 md:p-10 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5">
                                        <div className="flex flex-col md:flex-row gap-8 md:items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Badge variant="secondary" className="bg-secondary">{job.dept}</Badge>
                                                    <span className="text-sm text-muted-foreground">•</span>
                                                    <span className="text-sm text-muted-foreground font-medium">{job.type}</span>
                                                </div>
                                                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{job.title}</h3>
                                                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                                                    {job.description}
                                                </p>

                                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                                                    <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full border border-muted/20">
                                                        <MapPin className="h-4 w-4 text-primary" />
                                                        {job.loc}
                                                    </div>
                                                    <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full border border-muted/20">
                                                        <DollarSign className="h-4 w-4 text-primary" />
                                                        {job.salary} {job.equity && "+ Equity"}
                                                    </div>
                                                </div>

                                                <div className="flex gap-2">
                                                    {job.tags.map(tag => (
                                                        <span key={tag} className="text-xs font-mono px-2 py-1 rounded bg-primary/5 text-primary border border-primary/10">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex md:flex-col items-center justify-end md:justify-start gap-4 shrink-0">
                                                <Button size="lg" variant="outline" className="rounded-full w-full md:w-auto min-w-[140px] group-hover:scale-105 transition-transform" asChild>
                                                    <Link href="mailto:careers@mynextblog.com">
                                                        Express Interest <ArrowRight className="ml-2 h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* No position callout */}
                        <div className="mt-20 text-center p-12 rounded-[2rem] bg-muted border border-dashed border-muted">
                            <h3 className="text-xl font-bold mb-4">Don&apos;t see your role?</h3>
                            <p className="text-muted-foreground mb-8 text-lg max-w-2xl mx-auto">
                                We&apos;re always looking for exceptional people. If you&apos;re passionate about truthful AI, send us a note; we&apos;d love to chat.
                            </p>
                            <Button variant="outline" size="lg" className="rounded-full" asChild>
                                <Link href="mailto:careers@mynextblog.com">
                                    <Send className="mr-2 h-4 w-4" />
                                    careers@mynextblog.com
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    )
}
