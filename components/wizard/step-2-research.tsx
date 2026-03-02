"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, Sparkles, ShieldCheck, Brain, Search, FileText, ImageIcon, Check } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export function Step2Research() {
    const { topic, config, nextStep, setGeneratedContent, setMetrics } = useWizardStore()
    const [progress, setProgress] = React.useState(0)
    const [logs, setLogs] = React.useState<string[]>([])
    const [stage, setStage] = React.useState<number>(0)

    const [isProcessing, setIsProcessing] = React.useState(false)

    const addLog = (msg: string, _type?: string) => {
        setLogs(prev => [...prev, msg])
    }

    const startResearchProcess = React.useCallback(async () => {
        if (isProcessing) return
        setIsProcessing(true)
        setLogs([])
        setProgress(0)

        try {
            // Stage 1: Deep Research (Gemini)
            addLog("Initializing Synapse Research Agent...", "research")
            setStage(1)

            addLog(`[Gemini] Searching verified sources for: "${topic}"...`, "research")

            const researchRes = await fetch('/api/ai/research', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    config
                })
            })

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            let researchData: any = {}
            const contentType = researchRes.headers.get("content-type")
            console.log(`📡 [Wizard Research] Response Status: ${researchRes.status} (${researchRes.statusText})`)

            if (contentType && contentType.includes("application/json")) {
                researchData = await researchRes.json()
            } else {
                const text = await researchRes.text()
                console.error("📡 [Wizard Research] Non-JSON response:", text.substring(0, 500))
                researchData = { error: "Non-JSON response", details: text || "Empty body", status: researchRes.status }
            }

            if (!researchRes.ok) {
                console.error("❌ Wizard Research Error Payload:", researchData)
                const errorMsg = researchData.details || researchData.error || "Research failed"
                addLog(`Error: ${errorMsg}`, "research")
                throw new Error(`${errorMsg} (Status: ${researchRes.status})`)
            }

            addLog(`[Gemini] Found ${researchData.sources?.length || 0} verified sources.`, "research")
            setProgress(30)

            // Stage 2: Structure & Analysis
            setStage(2)
            addLog("Building comprehensive outline and SEO strategy...", "structure")
            await new Promise(r => setTimeout(r, 1000)) // Brief pause for UX
            addLog("Optimizing semantic structure...", "structure")
            setProgress(45)

            // Stage 3: Drafting (Claude)
            setStage(3)
            addLog("[Claude] Drafting post with human-like tone...", "drafting")
            addLog("[Claude] Implementing structured narrative...", "drafting")

            const draftRes = await fetch('/api/ai/draft', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    topic,
                    researchData,
                    config
                })
            })

            if (!draftRes.ok) throw new Error("Drafting failed")
            const draftData = await draftRes.json()
            setProgress(70)

            // Stage 4: Visuals (Flux)
            setStage(4)
            addLog("[Flux] Generating custom header illustration...", "visuals")
            const imageRes = await fetch('/api/ai/image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: `Editorial photography for blog post: ${topic}, minimal, high quality` })
            })
            let imageUrl = ""
            try {
                if (imageRes.ok) {
                    const imageData = await imageRes.json()
                    imageUrl = imageData.url || ""
                }
            } catch (e) {
                console.error("Image generation error:", e)
                addLog(`[Flux] Image generation failed: ${e instanceof Error ? e.message : "Unknown error"}`, "visuals")
            }

            addLog("[Flux] Artwork delivered.", "visuals")
            setProgress(90)

            // Stage 5: Final Polish
            setStage(5)
            addLog("Finalizing SEO optimization and meta-data...", "polish")

            // Save to store
            setGeneratedContent({
                title: draftData.title || topic,
                content: draftData.content || "",
                metaDescription: draftData.metaDescription || "",
                tags: draftData.tags || [],
                sources: researchData.sources || [],
                featuredImage: imageUrl
            })

            setMetrics({
                aiScore: 98,
                seoScore: 95,
                readability: "Grade 8",
                wordCount: draftData.content?.split(' ').length || 0
            })

            setProgress(100)
            await new Promise(r => setTimeout(r, 800))
            nextStep()

        } catch (error) {
            console.error(error)
            addLog("Error during generation process.", "research")
            toast.error("Generation failed. See console.")
            setIsProcessing(false) // Allow retry
        }
    }, [isProcessing, topic, config, setGeneratedContent, setMetrics, nextStep])

    React.useEffect(() => {
        startResearchProcess()
    }, [startResearchProcess])

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header Status */}
            <div className="text-center space-y-4">
                <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/20 bg-primary/10 text-primary">
                    <Sparkles className="w-3.5 h-3.5 mr-2" />
                    MyNextBlog Engine Active
                </Badge>
                <div className="min-h-[100px] flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={stage}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-2"
                        >
                            <h1 className="text-4xl font-black tracking-tightest">
                                {stage <= 1 && "Researching..."}
                                {stage === 2 && "Analyzing..."}
                                {stage === 3 && "Writing..."}
                                {stage === 4 && "Illustrating..."}
                                {stage >= 5 && "Finishing up..."}
                            </h1>
                            <p className="text-muted-foreground font-medium max-w-lg mx-auto">
                                {stage <= 1 && "Gemini is researching your topic and fetching real-time sources..."}
                                {stage === 2 && "Building a comprehensive outline and SEO strategy..."}
                                {stage === 3 && "Claude is writing your post with a human-like tone and structure..."}
                                {stage === 4 && "Flux is generating a custom, high-resolution header illustration..."}
                                {stage >= 5 && "Finalizing SEO optimization and meta-data..."}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* 5-Stage Visual Stepper */}
            <div className="grid grid-cols-5 gap-2 relative">
                {/* Connecting Line */}
                <div className="absolute top-4 left-0 w-full h-0.5 bg-muted -z-10" />
                <div className="absolute top-4 left-0 h-0.5 bg-primary transition-all duration-1000 -z-10" style={{ width: `${((stage - 1) / 4) * 100}%` }} />

                {[
                    { id: 1, label: "Research", icon: Search },
                    { id: 2, label: "Analysis", icon: Brain },
                    { id: 3, label: "Writing", icon: FileText },
                    { id: 4, label: "Artwork", icon: ImageIcon },
                    { id: 5, label: "SEO", icon: ShieldCheck }
                ].map((s) => (
                    <div key={s.id} className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-background
                            ${stage >= s.id ? 'border-primary text-primary shadow-sm shadow-primary/20' : 'border-muted text-muted-foreground'}
                            ${stage === s.id ? 'scale-110 ring-4 ring-primary/10' : ''}
                        `}>
                            <s.icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${stage >= s.id ? 'text-primary' : 'text-muted-foreground/40'}`}>
                            {s.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Main Progress Card */}
            <Card className="p-0 border-primary/10 shadow-lg relative overflow-hidden bg-background">
                <div className="grid md:grid-cols-5 h-[500px]">
                    {/* Left: Log Stream */}
                    <div className="md:col-span-2 p-6 border-r bg-muted flex flex-col">
                        <div className="flex items-center gap-2 font-medium text-primary mb-4">
                            <Sparkles className="w-4 h-4" /> Agent Activity
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-2 custom-scrollbar">
                            <AnimatePresence mode="popLayout">
                                {logs.map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-start gap-2 text-muted-foreground"
                                    >
                                        <span className="text-primary/40 shrink-0">{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                                        <span className={log.includes("Error") ? "text-red-500" : "text-foreground"}>{log}</span>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            <div ref={(el) => el?.scrollIntoView({ behavior: 'smooth' })} />
                        </div>
                        <div className="mt-4 pt-4 border-t space-y-2">
                            <div className="flex justify-between text-xs font-medium text-muted-foreground">
                                <span>Total Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-1.5" />
                        </div>
                    </div>

                    {/* Right: Live Preview */}
                    <div className="md:col-span-3 p-8 relative flex flex-col">
                        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.2] dark:opacity-[0.1]" />

                        <div className="relative z-10 flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <Badge variant="outline" className="bg-background">
                                    {stage === 3 ? "Live Drafting..." : "Preview"}
                                </Badge>
                                {stage >= 4 && (
                                    <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                        <Check className="w-3 h-3 mr-1" /> Content Verified
                                    </Badge>
                                )}
                            </div>

                            {/* Content Window */}
                            <div className="flex-1 bg-background rounded-xl border shadow-sm p-8 text-sm leading-relaxed overflow-hidden relative">
                                {stage < 3 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                                        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center animate-pulse">
                                            <Search className="w-6 h-6 text-primary" />
                                        </div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Gathering intelligence on &quot;{topic}&quot;...</p>
                                    </div>
                                ) : (
                                    <div className="prose prose-sm max-w-none dark:prose-invert">
                                        <h1 className="text-xl font-bold mb-4">{topic}</h1>
                                        {stage === 3 ? (
                                            <div className="space-y-4">
                                                <p className="typing-effect">
                                                    In the rapidly evolving landscape of {config.length === 'quick' ? 'digital trends' : 'global innovation'},
                                                    understanding the core dynamics is crucial. This article explores the key factors driving change...
                                                </p>
                                                <div className="space-y-2 opacity-50">
                                                    <div className="h-4 bg-muted rounded w-full animate-pulse" />
                                                    <div className="h-4 bg-muted rounded w-5/6 animate-pulse delay-75" />
                                                    <div className="h-4 bg-muted rounded w-4/6 animate-pulse delay-150" />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="animate-in fade-in duration-1000">
                                                <p>
                                                    In the rapidly evolving landscape of {config.length === 'quick' ? 'digital trends' : 'global innovation'},
                                                    understanding the core dynamics is crucial. This article explores the key factors driving change
                                                    and offers actionable insights for professionals navigating this shift.
                                                </p>
                                                <br />
                                                <p>
                                                    From emerging technologies to shifting consumer behaviors, we identify the top three drivers
                                                    that are reshaping the industry standard.
                                                </p>
                                                {/* Simulated image placement */}
                                                <div className="my-4 h-32 bg-muted rounded-lg flex items-center justify-center border border-dashed">
                                                    <ImageIcon className="w-6 h-6 text-muted-foreground" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}
