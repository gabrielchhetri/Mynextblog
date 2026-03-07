"use client"

import { Navbar } from "@/components/landing/navbar"
import { CTA } from "@/components/landing/cta"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Book, FileText, Code, Check, Search, Menu as MenuIcon, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"

// Content Data
const docsContent: Record<string, { title: string, subtitle: string, content: React.ReactNode }> = {
    "Introduction": {
        title: "Introduction to MyNextBlog",
        subtitle: "Getting Started",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                    <strong>MyNextBlog</strong> is the world&apos;s most advanced <strong>AI writing assistant</strong> designed for SEO professionals, agencies, and content marketers. Unlike standard LLMs that generate generic text, MyNextBlog utilizes a multi-agent system to research, verify, and write high-ranking content.
                </p>

                <div className="p-6 bg-primary/5 border border-primary/10 rounded-2xl my-6">
                    <h4 className="text-foreground font-bold mb-2">The Problem with Generic AI</h4>
                    <p className="text-sm">
                        Standard AI tools rely on frozen training data. They cannot cite recent events, often hallucinate statistics, and produce &quot;fluff&quot; that Google&apos;s algorithm penalizes.
                    </p>
                </div>

                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">The MyNextBlog Advantage</h3>
                <p>
                    Our proprietary <strong>Deep Research Engine</strong> acts like a human journalist. It browses the live internet, analyzes top-ranking pages (SERP analysis), and synthesizes unique insights before writing a single word.
                </p>

                <div className="grid md:grid-cols-2 gap-4 my-8 not-prose">
                    <div className="p-4 rounded-xl bg-background border">
                        <h4 className="font-bold text-foreground mb-2">Standard LLMs</h4>
                        <ul className="text-sm space-y-1 list-disc pl-4">
                            <li>Outdated Knowledge</li>
                            <li>No Citations</li>
                            <li>Repetitive Phrasing</li>
                        </ul>
                    </div>
                    <div className="p-4 rounded-xl bg-background border ring-1 ring-primary">
                        <h4 className="font-bold text-foreground mb-2">MyNextBlog</h4>
                        <ul className="text-sm space-y-1 list-disc pl-4">
                            <li>Real-time Web Access</li>
                            <li><strong className="text-primary">Source Links & Citations</strong></li>
                            <li>SEO-Optimized Structure</li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    "Quickstart Guide": {
        title: "Quickstart Guide",
        subtitle: "Getting Started",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>Follow this guide to generate your first SEO-optimized article in under 2 minutes.</p>

                <div className="space-y-8 mt-8">
                    <div className="relative pl-8 border-l-2 border-primary/20">
                        <span className="absolute -left-2 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">1</span>
                        <h4 className="text-foreground font-bold text-lg mb-2">Create an Account</h4>
                        <p>Sign up using Google or Email. <span className="text-primary font-medium">Tip:</span> You&apos;ll strictly need a <strong>Basic plan</strong> or higher to access advanced image generation features.</p>
                    </div>

                    <div className="relative pl-8 border-l-2 border-primary/20">
                        <span className="absolute -left-2 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">2</span>
                        <h4 className="text-foreground font-bold text-lg mb-2">Start a New Draft</h4>
                        <p>Navigate to your Dashboard and click <strong>&quot;New Post&quot;</strong>. Enter your target keyword (e.g., <em>&quot;Best AI Marketing Tools 2026&quot;</em>).</p>
                    </div>

                    <div className="relative pl-8 border-l-2 border-primary/20">
                        <span className="absolute -left-2 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">3</span>
                        <h4 className="text-foreground font-bold text-lg mb-2">Configure Agents</h4>
                        <p>Select <strong>&quot;Deep Research&quot;</strong> mode. This instructs the Researcher Agent to spend ~30-60 seconds analyzing the top 10 Google results for your keyword.</p>
                    </div>

                    <div className="relative pl-8 border-l-2 border-primary/20">
                        <span className="absolute -left-2 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">4</span>
                        <h4 className="text-foreground font-bold text-lg mb-2">Review & Export</h4>
                        <p>Watch the Writer Agent stream the content. Once complete, use the Editor to make final tweaks, then export as <strong>Markdown</strong>, <strong>HTML</strong>, or publish directly to your CMS.</p>
                    </div>
                </div>
            </div>
        )
    },
    "Core Concepts": {
        title: "Core Concepts",
        subtitle: "Getting Started",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <h3 className="text-xl font-bold text-foreground">Agentic Workflow</h3>
                <p>
                    MyNextBlog is built on a multi-agent architecture. Instead of a single prompt (&quot;Write a blog post&quot;), we orchestrate a team of specialized AI agents:
                </p>
                <ul className="grid gap-4 md:grid-cols-2 mt-4">
                    <li className="p-4 border rounded-xl bg-card">
                        <strong className="block text-foreground mb-1">Synapse (Deep Researcher)</strong>
                        Browses the web, reads pages, and extracts key facts.
                    </li>
                    <li className="p-4 border rounded-xl bg-card">
                        <strong className="block text-foreground mb-1">Lumina-Pro (Writer)</strong>
                        Synthesizes research into a cohesive, engaging narrative.
                    </li>
                    <li className="p-4 border rounded-xl bg-card">
                        <strong className="block text-foreground mb-1">SEO Analyst</strong>
                        Optimizes headings, keywords, and meta tags.
                    </li>
                    <li className="p-4 border rounded-xl bg-card">
                        <strong className="block text-foreground mb-1">Chroma-XL (Artist)</strong>
                        Generates context-aware feature images.
                    </li>
                </ul>

                <h3 className="text-xl font-bold text-foreground mt-8">Credits System</h3>
                <p>
                    Usage is measured in Credits to account for the variable compute costs of different models. A standard 1,000-word article with Deep Research typically consumes <strong>1 credit</strong>. Image generation costs <strong>0.2 credits</strong> per image.
                </p>
            </div>
        )
    },
    "Deep Web Search": {
        title: "Deep Web Search",
        subtitle: "Research Engine",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                    The core differentiator of MyNextBlog is its ability to access the <strong>real-time web</strong>. This ensures your content is always fresh, factual, and relevant.
                </p>
                <h3 className="text-xl font-bold text-foreground mt-4">The Research Pipeline</h3>
                <div className="pl-4 border-l-2 border-muted space-y-4">
                    <div>
                        <strong className="text-foreground block">1. Intent Analysis</strong>
                        The AI analyzes your keyword to understand searcher intent (Informational vs. Commercial).
                    </div>
                    <div>
                        <strong className="text-foreground block">2. Multi-Query Generation</strong>
                        We generate 3-5 disparate search queries to cover different angles of the topic.
                    </div>
                    <div>
                        <strong className="text-foreground block">3. Autonomous Browsing</strong>
                        Our headless browsers visit the top 10 search results, bypassing ads and cookie banners to read the raw text.
                    </div>
                    <div>
                        <strong className="text-foreground block">4. Fact Extraction</strong>
                        Key statistics, quotes, and arguments are extracted and stored in a vector database for the Writer Agent.
                    </div>
                </div>
            </div>
        )
    },
    "Source Citation": {
        title: "Source Citations",
        subtitle: "Research Engine",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                    In the age of AI, verifiable truth is the ultimate currency. MyNextBlog automatically cites its sources, adding <strong>trust signals</strong> that readers and search engines love.
                </p>

                <div className="p-4 bg-muted/20 rounded-lg border my-4 font-serif italic text-foreground/80">
                    &quot;According to a 2024 study by TechCrunch <span className="text-primary cursor-pointer">[1]</span>, AI adoption has increased by 40% year-over-year...&quot;
                </div>

                <h3 className="text-lg font-bold text-foreground mt-6">SEO Benefits</h3>
                <p>
                    These footnotes are automatically linked to the original URL. Outbound links to authoritative sites are a known positive ranking factor for Google, indicating that your content is well-researched.
                </p>
            </div>
        )
    },
    "Trust Score": {
        title: "Trust Score Algorithm",
        subtitle: "Research Engine",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                    Not all websites are created equal. Our proprietary <strong>Cosmic Trust™</strong> algorithm evaluates every source before we use it in your article.
                </p>

                <div className="grid gap-4 mt-4">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                        <Check className="h-5 w-5 text-green-500 mt-0.5" />
                        <div>
                            <strong className="block text-foreground text-sm">High Authority (Accepted)</strong>
                            <span className="text-sm">Major news outlets (NYT, BBC), Academic journals (.edu), Government sites (.gov), Industry leaders.</span>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                        <div className="h-5 w-5 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 text-red-600 font-bold text-xs mt-0.5">✕</div>
                        <div>
                            <strong className="block text-foreground text-sm">Low Quality (Rejected)</strong>
                            <span className="text-sm">Anonymous forums, social media comment sections, known clickbait farms, unsecure sites.</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    "Authentication": {
        title: "Authentication",
        subtitle: "API Reference",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>The MyNextBlog API uses <strong>Bearer Token</strong> authentication. All requests must be made over HTTPS.</p>

                <div className="bg-zinc-950 text-zinc-100 p-4 rounded-xl font-mono text-sm border border-zinc-800 overflow-x-auto">
                    <div className="text-zinc-500 mb-2"># Header Format</div>
                    Authorization: Bearer <span className="text-green-400">YOUR_API_KEY</span>
                </div>

                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-sm">
                    <strong className="text-yellow-600 block mb-1">Security Warning</strong>
                    Never expose your API keys in client-side code (browsers). Always route requests through your own backend server.
                </div>
            </div>
        )
    },
    "Endpoints": {
        title: "Endpoints",
        subtitle: "API Reference",
        content: (
            <div className="space-y-10 text-muted-foreground leading-relaxed">
                {/* Research Endpoint */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-2 py-1 bg-blue-500/10 text-blue-500 text-xs font-bold rounded uppercase">POST</span>
                        <h3 className="text-lg font-bold text-foreground font-mono">/v1/research</h3>
                    </div>
                    <p className="mb-4">Performs a deep web search on a topic and returns structured research notes with citations.</p>

                    <div className="bg-zinc-950 text-zinc-100 p-4 rounded-xl font-mono text-xs border border-zinc-800 overflow-x-auto">
                        <pre>{`curl -X POST https://api.mynextblog.com/v1/research \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -d '{
    "topic": "Future of LLMs",
    "depth": "deep"
  }'`}</pre>
                    </div>
                </div>

                {/* Write Endpoint */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-2 py-1 bg-blue-500/10 text-blue-500 text-xs font-bold rounded uppercase">POST</span>
                        <h3 className="text-lg font-bold text-foreground font-mono">/v1/write</h3>
                    </div>
                    <p className="mb-4">Generates a full blog post. Can optionally accept a \`research_id\` from a previous research step.</p>
                    <div className="bg-zinc-950 text-zinc-100 p-4 rounded-xl font-mono text-xs border border-zinc-800 overflow-x-auto">
                        <pre>{`curl -X POST https://api.mynextblog.com/v1/write \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -d '{
    "research_id": "res_123xyz",
    "tone": "professional"
  }'`}</pre>
                    </div>
                </div>
            </div>
        )
    },
    "Rate Limits": {
        title: "Rate Limits",
        subtitle: "API Reference",
        content: (
            <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>We enforce rate limits to ensure stability for all users. Limits are applied based on your subscription tier.</p>
                <div className="overflow-hidden rounded-xl border bg-card">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-white/4 text-foreground font-medium">
                            <tr>
                                <th className="p-4">Tier</th>
                                <th className="p-4">Requests / min</th>
                                <th className="p-4">Monthly Article Limit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            <tr>
                                <td className="p-4 font-medium">Free</td>
                                <td className="p-4">5</td>
                                <td className="p-4">1</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium">Basic</td>
                                <td className="p-4">20</td>
                                <td className="p-4">20</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium">Pro</td>
                                <td className="p-4">60</td>
                                <td className="p-4">50</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-medium">Agency</td>
                                <td className="p-4">600</td>
                                <td className="p-4">Unlimited</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-sm">
                    Need higher limits? <span className="text-primary cursor-pointer hover:underline">Contact Sales</span> for Enterprise plans.
                </p>
            </div>
        )
    }
}

const SECTIONS = {
    "Getting Started": ["Introduction", "Quickstart Guide", "Core Concepts"],
    "Research Engine": ["Deep Web Search", "Source Citation", "Trust Score"],
    "API Reference": ["Authentication", "Endpoints", "Rate Limits"]
}

// Helper Component for Navigation Items
const DocsNavItem = ({
    name,
    isActive,
    onClick
}: {
    name: string
    isActive: boolean
    onClick: () => void
}) => (
    <div
        onClick={onClick}
        className={cn(
            "cursor-pointer transition-colors px-3 py-1.5 rounded-md text-sm",
            isActive
                ? "text-primary font-medium bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-white/4"
        )}
    >
        {name}
    </div>
)

// Helper Component for Sidebar Content
const DocsSidebar = ({
    searchQuery,
    onSearchChange,
    filteredSections,
    activeTab,
    onTabSelect
}: {
    searchQuery: string
    onSearchChange: (value: string) => void
    filteredSections: Record<string, string[]>
    activeTab: string
    onTabSelect: (tab: string) => void
}) => (
    <div className="space-y-6">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
                placeholder="Search documentation..."
                className="pl-9 bg-muted/30 border-muted focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
            />
        </div>

        {Object.entries(filteredSections).map(([category, items]) => (
            <div key={category}>
                <h4 className="font-bold mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-foreground/70">
                    {category === "Getting Started" && <Book className="h-3 w-3" />}
                    {category === "Research Engine" && <FileText className="h-3 w-3" />}
                    {category === "API Reference" && <Code className="h-3 w-3" />}
                    {category}
                </h4>
                <div className="space-y-0.5 pl-3 border-l border-muted/50 ml-1">
                    {items.map(item => (
                        <DocsNavItem
                            key={item}
                            name={item}
                            isActive={activeTab === item}
                            onClick={() => onTabSelect(item)}
                        />
                    ))}
                </div>
            </div>
        ))}

        {Object.keys(filteredSections).length === 0 && (
            <div className="text-center py-8 text-sm text-muted-foreground">
                No results found for &quot;{searchQuery}&quot;
            </div>
        )}
    </div>
)

export default function DocsPage() {
    const [activeTab, setActiveTab] = useState("Introduction")
    const [searchQuery, setSearchQuery] = useState("")
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    const filteredSections = useMemo(() => {
        if (!searchQuery) return SECTIONS
        const filtered: Record<string, string[]> = {}
        Object.entries(SECTIONS).forEach(([category, items]) => {
            const matchingItems = items.filter(item =>
                item.toLowerCase().includes(searchQuery.toLowerCase()) ||
                docsContent[item].content?.toString().toLowerCase().includes(searchQuery.toLowerCase())
            )
            if (matchingItems.length > 0) {
                filtered[category] = matchingItems
            }
        })
        return filtered
    }, [searchQuery])



    // Helper Component for Sidebar Content


    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20">
            <Navbar />

            <main className="flex-1 pt-24">
                <div className="container mx-auto px-6 flex flex-col md:flex-row gap-12">

                    {/* Desktop Sidebar */}
                    <aside className="w-full md:w-64 shrink-0 hidden md:block h-[calc(100vh-8rem)] sticky top-28">
                        <ScrollArea className="h-full pr-4">
                            <ScrollArea className="h-full pr-4">
                                <DocsSidebar
                                    searchQuery={searchQuery}
                                    onSearchChange={setSearchQuery}
                                    filteredSections={filteredSections}
                                    activeTab={activeTab}
                                    onTabSelect={(tab) => {
                                        setActiveTab(tab)
                                        setIsMobileOpen(false)
                                    }}
                                />
                            </ScrollArea>
                        </ScrollArea>
                    </aside>

                    {/* Mobile Menu Trigger */}
                    <div className="md:hidden mb-4">
                        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="w-full justify-between">
                                    <span className="flex items-center gap-2"><MenuIcon className="h-4 w-4" /> Menu</span>
                                    <span className="text-muted-foreground text-xs">{activeTab}</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[80vw] sm:w-[350px]">
                                <div className="mt-8">
                                    <DocsSidebar
                                        searchQuery={searchQuery}
                                        onSearchChange={setSearchQuery}
                                        filteredSections={filteredSections}
                                        activeTab={activeTab}
                                        onTabSelect={(tab) => {
                                            setActiveTab(tab)
                                            setIsMobileOpen(false)
                                        }}
                                    />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 pb-20 max-w-4xl">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 uppercase tracking-wider font-medium">
                            <span>Docs</span>
                            <ChevronRight className="h-3 w-3" />
                            <span>{docsContent[activeTab].subtitle}</span>
                        </div>

                        <div className="p-8 md:p-12 rounded-[2rem] bg-white/3 backdrop-blur-xl border border-white/6 shadow-sm min-h-150 relative overflow-hidden">
                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                            <div className="mb-10 border-b pb-8 relative z-10">
                                <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">
                                    {docsContent[activeTab].subtitle}
                                </Badge>
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight">{docsContent[activeTab].title}</h1>
                            </div>

                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10 space-y-4">
                                {docsContent[activeTab].content}
                            </div>

                            <div className="pt-12 mt-12 border-t flex justify-between relative z-10">
                                <Button variant="ghost" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} suppressHydrationWarning>Back to Top</Button>
                                {/* Simple Next Logic */}
                                {activeTab === "Introduction" && <Button onClick={() => setActiveTab("Quickstart Guide")} suppressHydrationWarning>Next: Quickstart Guide <ChevronRight className="ml-2 h-4 w-4" /></Button>}
                                {activeTab === "Quickstart Guide" && <Button onClick={() => setActiveTab("Core Concepts")} suppressHydrationWarning>Next: Core Concepts <ChevronRight className="ml-2 h-4 w-4" /></Button>}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <CTA />
        </div>
    )
}

