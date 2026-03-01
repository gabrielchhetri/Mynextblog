"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
    Shield, Zap, Heart, Sparkles, CheckCircle2, Globe, Users,
    ArrowRight, Mail, Linkedin, Twitter, Calendar, Target, Rocket, Award,
    ExternalLink, Search, PenTool
} from "lucide-react"
import Link from "next/link"
import Script from "next/script"

export default function AboutPage() {
    const values = [
        {
            icon: <Shield className="h-6 w-6" />,
            title: "Research-First Quality",
            desc: "We believe AI content should start with real research. Claude Haiku searches the web and verifies facts before Claude Sonnet writes a single word.",
            gradient: "from-blue-500 to-cyan-400"
        },
        {
            icon: <Zap className="h-6 w-6" />,
            title: "Speed without Compromise",
            desc: "Speed is nothing without accuracy. Claude Haiku spends time researching, Claude Sonnet spends time writing. FLUX AI generates contextual images. Each model does what it does best.",
            gradient: "from-amber-500 to-orange-400"
        },
        {
            icon: <Heart className="h-6 w-6" />,
            title: "Human-Centric AI",
            desc: "We build tools that amplify human creativity, not replace it. MyNextBlog handles the research and first draft so you can focus on strategy and refinement.",
            gradient: "from-rose-500 to-pink-400"
        }
    ]

    const stats = [
        { label: "Active Creators", value: "5,000", suffix: "+" },
        { label: "Posts Generated", value: "15,000", suffix: "+" },
        { label: "Languages Supported", value: "6", suffix: "" },
        { label: "Hours Saved", value: "75,000", suffix: "+" },
    ]

    const timeline = [
        {
            date: "Nov 2025",
            title: "The Spark",
            desc: "Built first prototype after getting frustrated with AI hallucinations and made-up facts in generated content",
            icon: <Sparkles className="w-4 h-4" />
        },
        {
            date: "Dec 2025",
            title: "Research Pipeline v1",
            desc: "Launched Claude Haiku research integration for fact-based content generation",
            icon: <Target className="w-4 h-4" />
        },
        {
            date: "Jan 2026",
            title: "Public Beta",
            desc: "Opened doors to beta users with core AI pipeline working",
            icon: <Users className="w-4 h-4" />
        },
        {
            date: "Feb 2026",
            title: "Multi-Language Launch",
            desc: "Added native support for 6 languages and FLUX AI image generation",
            icon: <Rocket className="w-4 h-4" />
        },
        {
            date: "Now",
            title: "You're Here",
            desc: "Join us in building better AI content tools with Claude Sonnet 4.6 and FLUX AI",
            icon: <Award className="w-4 h-4" />
        },
    ]

    const team = [
        {
            name: "Gabriel",
            role: "Co-Founder & CEO",
            bio: "Former software engineer who got tired of reading AI-generated content that made up facts. Believes the internet deserves better.",
            initials: "G",
            gradient: "from-blue-500 to-purple-600",
            linkedin: "#",
            twitter: "#"
        },
        {
            name: "Alex Chen",
            role: "Co-Founder & CTO",
            bio: "The architect behind our multi-model AI pipeline. Spends weekends optimizing Claude and FLUX integrations for better content quality.",
            initials: "AC",
            gradient: "from-emerald-500 to-teal-600",
            linkedin: "#",
            twitter: "#"
        },
        {
            name: "MyNextBlog AI",
            role: "Chief Content Officer",
            bio: "The only team member who never sleeps. Three AI models working together: Claude Haiku researches, Claude Sonnet writes, FLUX illustrates.",
            initials: "🤖",
            gradient: "from-primary to-violet-600",
            linkedin: null,
            twitter: null
        }
    ]

    // Schema.org markup for Organization
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "MyNextBlog",
        "url": "https://mynextblog.com",
        "logo": "https://mynextblog.com/logo.png",
        "description": "AI-powered blog content creation with Claude Sonnet 4.6 and FLUX AI",
        "founder": {
            "@type": "Person",
            "name": "Gabriel"
        },
        "foundingDate": "2025",
        "sameAs": [
            "https://twitter.com/mynextblog",
            "https://linkedin.com/company/mynextblog"
        ]
    }

    return (
        <>
            {/* Schema.org Markup */}
            <Script
                id="organization-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
            />

            <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/20">
                <Navbar />

                {/* Hero Section */}
                <section className="pt-32 pb-20 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none -z-10">
                        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
                        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]" />
                    </div>

                    <div className="container mx-auto px-6 text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Badge variant="outline" className="mb-8 py-1.5 px-4 text-sm font-medium border-primary/20 bg-primary/10 text-primary">
                                Our Mission
                            </Badge>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8">
                                Three AI Models.<br />
                                One Pipeline. Six Languages.
                            </h1>

                            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
                                While others generate English-only content with single AI models, we combine Claude Haiku for research, Claude Sonnet 4.6 for writing, and FLUX AI for images. All in 6 native languages, in one pipeline.
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-b border-muted/50 py-12">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="text-3xl md:text-4xl font-black text-foreground mb-1 tabular-nums">
                                        {stat.value}<span className="text-primary">{stat.suffix}</span>
                                    </div>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Trust badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-muted-foreground"
                        >
                            <div className="flex items-center gap-6 opacity-60">
                                <span className="font-semibold tracking-wide">Product Hunt</span>
                                <span className="font-semibold tracking-wide">Indie Hackers</span>
                                <span className="font-semibold tracking-wide">Hacker News</span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-muted/20 relative">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl md:text-5xl font-black mb-4">What We Stand For</h2>
                            <p className="text-xl text-muted-foreground">The principles that guide everything we build</p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {values.map((val, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group p-8 rounded-3xl bg-background border border-muted/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
                                >
                                    <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${val.gradient} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                                        {val.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">{val.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {val.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline Section */}
                <section className="py-24 relative overflow-hidden">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">Our Journey</Badge>
                            <h2 className="text-4xl md:text-5xl font-black">From Coffee Shop to Production</h2>
                        </motion.div>

                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

                            {timeline.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    {/* Content */}
                                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-20 md:pl-0`}>
                                        <span className="text-sm font-medium text-primary">{item.date}</span>
                                        <h3 className="text-xl font-bold mt-1 mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground">{item.desc}</p>
                                    </div>

                                    {/* Node */}
                                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-primary">
                                        {item.icon}
                                    </div>

                                    {/* Spacer for alternating layout */}
                                    <div className="hidden md:block flex-1" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Story Section */}
                <section className="py-32 relative overflow-hidden bg-muted/20">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <div className="relative z-10 bg-background p-8 md:p-16 rounded-[3rem] border border-muted/50 shadow-2xl">
                            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                                <Sparkles className="w-64 h-64 text-primary" />
                            </div>

                            <div className="max-w-3xl">
                                <Badge variant="outline" className="mb-6">The Origin Story</Badge>
                                <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">
                                    Just Two Friends<br />with a <span className="text-primary">Problem</span>.
                                </h2>
                                <div className="space-y-6 text-xl text-muted-foreground leading-relaxed">
                                    <p>
                                        MyNextBlog wasn&apos;t born in a boardroom. It started in a coffee shop in <strong className="text-foreground">November 2025</strong>,
                                        after we spent an entire afternoon fact-checking an AI-generated article for a client.
                                        <em> Half of it was made up.</em>
                                    </p>
                                    <p>
                                        We realized that for AI to be truly useful, it needs to start with <strong className="text-foreground">real research</strong>.
                                        Not pattern matching. Not hallucinations. So we spent nights and weekends
                                        building a pipeline that researches first with Claude Haiku, then writes with Claude Sonnet 4.6.
                                        The output quality speaks for itself.
                                    </p>
                                    <p>
                                        We&apos;re not a massive corporation backed by $100M in VC. We&apos;re just two engineers who want to contribute
                                        something positive to the AI content space. We bootstrap, we iterate, we ship.
                                        <strong className="text-foreground"> And we hope you find it useful.</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <Badge variant="outline" className="mb-4">The Team</Badge>
                            <h2 className="text-4xl md:text-5xl font-black mb-4">Meet the Humans (and AI)</h2>
                            <p className="text-xl text-muted-foreground">A small team with an outsized mission</p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            {team.map((member, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group p-6 rounded-2xl bg-muted border border-muted/50 hover:border-primary/30 transition-all text-center"
                                >
                                    {/* Avatar */}
                                    <div className={`mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-2xl font-bold ring-4 ring-background shadow-lg`}>
                                        {member.initials}
                                    </div>

                                    <h3 className="text-xl font-bold">{member.name}</h3>
                                    <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>

                                    {/* Social links */}
                                    {(member.linkedin || member.twitter) && (
                                        <div className="flex items-center justify-center gap-3">
                                            {member.linkedin && (
                                                <a href={member.linkedin} className="p-2 rounded-full hover:bg-muted transition-colors">
                                                    <Linkedin className="w-4 h-4 text-muted-foreground" />
                                                </a>
                                            )}
                                            {member.twitter && (
                                                <a href={member.twitter} className="p-2 rounded-full hover:bg-muted transition-colors">
                                                    <Twitter className="w-4 h-4 text-muted-foreground" />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Manifesto Section */}
                <section className="py-32 bg-foreground text-background relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                    <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
                        <Badge variant="outline" className="mb-6 py-1.5 px-4 text-sm font-medium border-background/20 bg-background/10 text-background">The Manifesto</Badge>
                        <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tight">We Believe the Internet <br />Deserves Better.</h2>
                        <p className="text-background/70 text-2xl leading-relaxed mb-20 font-light">
                            We are entering an era of infinite AI-generated content. Most of it will be generic, repetitive, and obviously artificial.
                            <br /><br />
                            We pledge to never build tools that spam. We build tools that <strong className="text-background font-bold underline decoration-primary decoration-4 underline-offset-4">research first, write second</strong>.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 text-left">
                            {[
                                {
                                    title: "Research-Driven",
                                    desc: "Claude Haiku searches the web first. Your content starts from real information, not hallucinations.",
                                    icon: <Search className="w-6 h-6" />
                                },
                                {
                                    title: "Best AI Models",
                                    desc: "We use Claude Sonnet 4.6 for writing and FLUX AI for images. Not cheaper alternatives, not outdated models.",
                                    icon: <Zap className="w-6 h-6" />
                                },
                                {
                                    title: "Human in the Loop",
                                    desc: "AI handles research and first drafts. Humans handle strategy, editing, and final decisions. We build for that intersection.",
                                    icon: <Users className="w-6 h-6" />
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="p-8 rounded-3xl bg-background/10 border border-background/20 backdrop-blur-sm"
                                >
                                    <div className="mb-4 text-primary">{item.icon}</div>
                                    <h3 className="font-bold text-xl mb-3 text-background">{item.title}</h3>
                                    <p className="text-background/70 leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none -z-10">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px]" />
                    </div>

                    <div className="container mx-auto px-6 text-center max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to Join Us?</h2>
                            <p className="text-xl text-muted-foreground mb-10">
                                Whether you want to try MyNextBlog or work with us, we&apos;d love to hear from you.
                            </p>

                            {/* Dual CTAs */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 text-lg px-8 font-bold">
                                    <Link href="/signup?trial=true">
                                        Start $1 Pro Trial
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="text-lg px-8">
                                    <Link href="/careers">
                                        Join the Team
                                        <ExternalLink className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>

                            {/* Personal touch */}
                            <div className="border-t border-muted/50 pt-8">
                                <p className="text-muted-foreground mb-3">
                                    Or reach out directly. We read every email
                                </p>
                                <a
                                    href="mailto:hello@mynextblog.com"
                                    className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                                >
                                    <Mail className="w-4 h-4" />
                                    hello@mynextblog.com
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    )
}
