import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'
import {
    Sparkles, Zap, Globe, Calendar, Users, BarChart,
    Image as ImageIcon, FileText, CheckCircle, Settings,
    Workflow, Lock, CloudUpload, MessageSquare, Cpu, Palette
} from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Features - AI-Powered Blog Automation | MyNextBlog',
    description: 'Discover MyNextBlog features: Claude Sonnet 4.6 content generation, FLUX AI images, multi-platform publishing, scheduling, team collaboration, and SEO optimization.',
    alternates: {
        canonical: 'https://mynextblog.com/features',
    },
}

export default function FeaturesPage() {
    const features = [
        {
            icon: Sparkles,
            category: "AI Generation",
            title: "Claude Sonnet 4.6 Powered",
            description: "Generate high-quality blog posts with Anthropic's latest Claude Sonnet 4.6. State-of-the-art AI that researches topics, creates outlines, and writes complete articles in minutes.",
            highlights: [
                "1000-1500 word articles",
                "SEO-optimized content",
                "Natural, engaging writing",
                "Multiple tone & style options"
            ]
        },
        {
            icon: Palette,
            category: "Smart Images",
            title: "Intelligent AI Image Generation",
            description: "FLUX AI-powered images that automatically adapt to your content. Smart detection adds text when needed (Top 10 lists, quotes, stats) or creates pure visuals for standard posts.",
            highlights: [
                "FLUX Schnell/Dev/Pro models",
                "Auto text detection (Ideogram v2)",
                "16:9 blog-optimized format",
                "Unique, relevant images"
            ]
        },
        {
            icon: Globe,
            category: "Multi-Platform",
            title: "8 Platform Integrations",
            description: "Publish to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn from one dashboard.",
            highlights: [
                "Native integrations",
                "One-click publishing",
                "Auto-formatting",
                "Simultaneous posting"
            ]
        },
        {
            icon: Calendar,
            category: "Scheduling",
            title: "Content Calendar",
            description: "Plan and schedule posts weeks in advance. Visualize your content pipeline and maintain consistent publishing.",
            highlights: [
                "Drag-and-drop scheduling",
                "Auto-publish timing",
                "Editorial calendar view",
                "Recurring posts"
            ]
        },
        {
            icon: Cpu,
            category: "Smart Research",
            title: "AI-Powered Research",
            description: "Claude Haiku 4.5 analyzes trending topics, competitor content, and generates comprehensive outlines before writing begins.",
            highlights: [
                "Topic trend analysis",
                "Keyword research",
                "Competitor analysis",
                "SEO recommendations"
            ]
        },
        {
            icon: Users,
            category: "Collaboration",
            title: "Team Workspaces",
            description: "Collaborate with your team. Assign roles, manage permissions, and streamline content approval workflows.",
            highlights: [
                "Unlimited team members",
                "Role-based access",
                "Approval workflows",
                "Activity tracking"
            ]
        },
        {
            icon: BarChart,
            category: "Analytics",
            title: "Performance Tracking",
            description: "Monitor your content performance across platforms. Track published posts, engagement, and publishing history.",
            highlights: [
                "Publishing stats",
                "Platform analytics",
                "Content insights",
                "Export reports"
            ]
        },
        {
            icon: FileText,
            category: "Editor",
            title: "Rich Block Editor",
            description: "Intuitive editor with formatting tools, image upload, and real-time preview. Edit AI-generated content with precision.",
            highlights: [
                "WYSIWYG editing",
                "Markdown support",
                "Code blocks",
                "Table support"
            ]
        },
        {
            icon: Zap,
            category: "SEO",
            title: "AI SEO Optimization",
            description: "Claude Haiku 4.5 generates optimized meta tags, descriptions, and suggests keywords to help you rank higher.",
            highlights: [
                "Auto meta descriptions",
                "Keyword suggestions",
                "Readability scoring",
                "Internal linking hints"
            ]
        },
        {
            icon: Workflow,
            category: "Automation",
            title: "Complete Workflow Automation",
            description: "From research to publishing, everything runs on autopilot. AI handles topic research, content generation, image creation, SEO optimization, and multi-platform distribution.",
            highlights: [
                "Topic research (Claude Haiku)",
                "Content generation (Claude Sonnet)",
                "Image creation (FLUX AI)",
                "Auto-publishing"
            ]
        },
        {
            icon: MessageSquare,
            category: "Languages",
            title: "6-Language Support",
            description: "Create content in English, Spanish, Portuguese, French, German, and Hindi with native-quality AI writing.",
            highlights: [
                "Native language AI",
                "Localized content",
                "Per-post language selection",
                "Multilingual blogs"
            ]
        },
        {
            icon: Lock,
            category: "Security",
            title: "Enterprise Security",
            description: "Your content is safe with encrypted storage, secure API connections, and compliance with data protection standards.",
            highlights: [
                "End-to-end encryption",
                "Secure API connections",
                "Regular backups",
                "GDPR compliant"
            ]
        }
    ]

    return (
        <>
            {/* ItemList Schema for Features */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "ItemList",
                "name": "MyNextBlog Features",
                "description": "Comprehensive list of features offered by MyNextBlog",
                "itemListElement": features.map((feature, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": feature.title,
                    "description": feature.description
                }))
            }} />

            {/* Breadcrumbs */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://mynextblog.com"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Features",
                        "item": "https://mynextblog.com/features"
                    }
                ]
            }} />

            <div className="min-h-screen flex flex-col bg-background">
                <Navbar />

                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="relative bg-linear-to-br from-sidebar via-sidebar/95 to-sidebar/90 text-white py-32 overflow-hidden">
                        {/* Decorative background */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
                            <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl"></div>
                        </div>

                        <div className="max-w-7xl mx-auto px-6 relative z-10">
                            <div className="text-center">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                                    <Cpu className="h-4 w-4" />
                                    <span className="text-sm font-bold">Powered by Claude 4.6 & FLUX AI</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                                    Powerful Features for<br />Modern Bloggers
                                </h1>

                                <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                                    From Claude Sonnet 4.6 content generation to FLUX AI images,
                                    MyNextBlog has everything you need to automate your blogging workflow.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* AI Models Highlight Section */}
                    <section className="py-16 bg-linear-to-br from-primary/5 to-teal/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-black mb-4">
                                    Built on the Latest AI Technology
                                </h2>
                                <p className="text-muted-foreground">
                                    We use the most advanced AI models for every step of content creation
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-6">
                                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                        <Sparkles className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-black mb-2">Claude Sonnet 4.6</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Content Generation</p>
                                    <p className="text-sm leading-relaxed">
                                        Anthropic&apos;s latest model writes engaging, SEO-optimized blog posts with natural flow and perfect structure.
                                    </p>
                                </div>

                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-6">
                                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                        <Palette className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-black mb-2">FLUX AI Models</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Image Generation</p>
                                    <p className="text-sm leading-relaxed">
                                        Tier-based image quality: FLUX Schnell (Starter), FLUX Dev (Pro), FLUX Pro (Agency). Auto-switches to Ideogram v2 for text.
                                    </p>
                                </div>

                                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-6">
                                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                        <Cpu className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-black mb-2">Claude Haiku 4.5</h3>
                                    <p className="text-sm text-muted-foreground mb-3">Research & SEO</p>
                                    <p className="text-sm leading-relaxed">
                                        Fast, efficient model handles topic research, image prompt generation, and SEO meta tag optimization.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features Grid */}
                    <section className="py-24 bg-background">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group"
                                    >
                                        {/* Icon */}
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                            <feature.icon className="h-6 w-6 text-primary" />
                                        </div>

                                        {/* Category Badge */}
                                        <div className="text-xs font-bold uppercase tracking-wider text-primary mb-3">
                                            {feature.category}
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors">
                                            {feature.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-muted-foreground mb-6 leading-relaxed">
                                            {feature.description}
                                        </p>

                                        {/* Highlights */}
                                        <ul className="space-y-2">
                                            {feature.highlights.map((highlight, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle className="h-4 w-4 text-teal shrink-0 mt-0.5" />
                                                    <span>{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Platform Integrations Section */}
                    <section className="py-24 bg-white/2">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl md:text-5xl font-black mb-4">
                                    Publish Everywhere, Instantly
                                </h2>
                                <p className="text-xl text-muted-foreground">
                                    Native integrations with all major blogging platforms
                                </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {[
                                    { name: "WordPress", color: "bg-[#21759b]" },
                                    { name: "Ghost", color: "bg-[#15171a]" },
                                    { name: "Medium", color: "bg-[#000000]" },
                                    { name: "Webflow", color: "bg-[#4353ff]" },
                                    { name: "Hashnode", color: "bg-[#2962FF]" },
                                    { name: "Substack", color: "bg-[#FF6719]" },
                                    { name: "Dev.to", color: "bg-[#0a0a0a]" },
                                    { name: "LinkedIn", color: "bg-[#0077b5]" }
                                ].map((platform) => (
                                    <div
                                        key={platform.name}
                                        className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8 flex flex-col items-center justify-center hover:border-primary/30 transition-all group"
                                    >
                                        <div className={`h-16 w-16 rounded-2xl ${platform.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                            <span className="text-white font-black text-2xl">
                                                {platform.name.charAt(0)}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-center">{platform.name}</h3>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-24 bg-linear-to-br from-primary/5 to-teal/5">
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">
                                Ready to Experience All Features?
                            </h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Start your 7-day free trial and explore every feature risk-free.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center justify-center h-14 px-8 font-bold rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors"
                                >
                                    Start Free Trial →
                                </Link>
                                <Link
                                    href="/pricing"
                                    className="inline-flex items-center justify-center h-14 px-8 font-bold rounded-xl border-2 border-border hover:border-primary transition-colors"
                                >
                                    View Pricing
                                </Link>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">
                                No credit card required • Full access to all features • Cancel anytime
                            </p>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    )
}
