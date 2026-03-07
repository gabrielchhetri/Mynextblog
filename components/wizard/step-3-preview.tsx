"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShieldCheck, BarChart3, FileText, ArrowRight, RefreshCw, ExternalLink, Edit, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import { AIConfidencePanel } from "./ai-confidence-panel"

export function Step3Preview() {
    const { topic, generatedContent, setGeneratedContent, metrics, setMetrics } = useWizardStore()
    const router = useRouter()

    // Mock Content Population (since backend isn't real yet)
    React.useEffect(() => {
        if (!generatedContent) {
            setGeneratedContent({
                title: `The Future of ${topic || "AI"} in 2026`,
                content: `
                    <h1>The Future of ${topic || "AI"} in 2026</h1>
                    <p>The landscape of <strong>${topic || "artificial intelligence"}</strong> is rapidly evolving. As we look towards 2026, several key trends are emerging that will reshape industries and daily life.</p>
                    <h2>1. Integration in Healthcare</h2>
                    <p>One of the most promising areas is healthcare. AI diagnostics are becoming more accurate than ever, reducing errors by up to <strong>40%</strong>.</p>
                    <blockquote>"AI will not replace doctors, but doctors who use AI will replace those who don't."</blockquote>
                    <h2>2. Sustainable Technologies</h2>
                    <p>With the growing concern for the climate, ${topic || "AI"} is being used to optimize energy consumption in ways previously impossible.</p>
                    <ul>
                        <li>Smart Grids</li>
                        <li>Carbon Capture Optimization</li>
                        <li>Waste Reduction Algorithms</li>
                    </ul>
                    <h2>Conclusion</h2>
                    <p>The future is bright, and ${topic || "AI"} will play a pivotal role.</p>
                `,
                metaDescription: `Discover the top trends in ${topic || "AI"} for 2026. comprehensive guide to the future of technology.`,
                tags: ["AI", "Technology", "Future", "2026"],
                sources: [
                    { name: "TechCrunch", url: "#" },
                    { name: "Wired", url: "#" },
                    { name: "Nature Magazine", url: "#" }
                ]
            })
            setMetrics({
                aiScore: 8,
                seoScore: 92,
                readability: "Grade 10",
                wordCount: 1840
            })
        }
    }, [generatedContent, setGeneratedContent, setMetrics, topic])

    if (!generatedContent || !metrics) return null

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Quality Assessment</h1>
                    <p className="text-muted-foreground">Review your generated masterpiece before editing.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2 hidden md:flex">
                        <RefreshCw className="w-4 h-4" /> Regenerate
                    </Button>
                    <div className="relative group">
                        <Button variant="outline" className="gap-2 border-purple-500/20 hover:bg-purple-500/10 text-purple-400">
                            <Sparkles className="w-4 h-4" /> Alternatives
                            <Badge className="ml-1 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border-0 text-[10px] h-5 px-1.5">PRO</Badge>
                        </Button>
                    </div>
                    <Button onClick={() => router.push("/dashboard/content")} className="gap-2 bg-teal hover:bg-teal/90">
                        Continue to Editor <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Quality Dashboard */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "AI Detection", value: `${metrics.aiScore}%`, sub: "Human-like", icon: ShieldCheck, color: "text-emerald-500" },
                    { label: "SEO Score", value: `${metrics.seoScore}/100`, sub: "Excellent", icon: BarChart3, color: "text-blue-500" },
                    { label: "Readability", value: metrics.readability, sub: "Well-structured", icon: FileText, color: "text-amber-500" },
                    { label: "Word Count", value: metrics.wordCount, sub: "Post length", icon: Edit, color: "text-purple-500" },
                ].map((m, i) => (
                    <Card key={i} className="border-white/6 bg-white/3 backdrop-blur-xl shadow-sm">
                        <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-1">
                            <m.icon className={`w-5 h-5 ${m.color} mb-2`} />
                            <div className="text-2xl font-bold tracking-tight">{m.value}</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{m.label}</div>
                            <div className="text-[10px] text-muted-foreground/60">{m.sub}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Preview & Metadata */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content Preview */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="overflow-hidden">
                        <div className="aspect-video bg-white/4 flex items-center justify-center text-muted-foreground border-b border-white/6 relative">
                            {/* Placeholder for Featured Image */}
                            <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-purple-500/5" />
                            <span className="flex items-center gap-2 relative z-10">
                                <span className="text-sm font-medium">Featured Image Generated</span>
                            </span>
                        </div>
                        <CardContent className="p-8 prose prose-lg dark:prose-invert max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: generatedContent.content }} />
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar Metadata */}
                <div className="space-y-6">
                    {/* AI Confidence Panel */}
                    <AIConfidencePanel
                        seoScore={metrics.seoScore}
                        readabilityScore={85}
                        originalityScore={92}
                        factCheckScore={88}
                    />

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Metadata</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">Title Tag</label>
                                <p className="text-sm font-medium leading-tight">{generatedContent.title}</p>
                            </div>
                            <Separator />
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-muted-foreground">Meta Description</label>
                                <p className="text-sm text-muted-foreground leading-snug">{generatedContent.metaDescription}</p>
                            </div>
                            <Separator />
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground">Keywords & Tags</label>
                                <div className="flex flex-wrap gap-2">
                                    {generatedContent.tags.map(tag => (
                                        <Badge key={tag} variant="secondary">{tag}</Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Sources Used</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {generatedContent.sources.map((source, i) => (
                                <div key={i} className="flex items-center justify-between text-sm group">
                                    <div className="flex items-center gap-2 truncate">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                        <span className="truncate">{source.name}</span>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                                        <ExternalLink className="w-3 h-3" />
                                    </Button>
                                </div>
                            ))}
                            <Button variant="outline" size="sm" className="w-full mt-2">View All Citations</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
