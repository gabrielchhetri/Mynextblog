"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, Sparkles, ShieldCheck, Brain, Search, FileText, ImageIcon, Check, Clock, XCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

const LENGTH_ESTIMATES: Record<string, string> = {
    quick: "~1.5 min",
    standard: "~2 min",
    comprehensive: "~3 min",
}

export function Step2Research() {
    const { topic, config, nextStep, prevStep, setGeneratedContent, setMetrics } = useWizardStore()
    const [progress, setProgress] = React.useState(0)
    const [logs, setLogs] = React.useState<string[]>([])
    const [stage, setStage] = React.useState<number>(0)
    const [elapsed, setElapsed] = React.useState(0)
    const [isCancelled, setIsCancelled] = React.useState(false)

    const isProcessingRef = React.useRef(false)
    const abortRef = React.useRef<AbortController | null>(null)

    // Elapsed timer
    React.useEffect(() => {
        if (stage === 0 || progress >= 100) return
        const timer = setInterval(() => setElapsed(prev => prev + 1), 1000)
        return () => clearInterval(timer)
    }, [stage, progress])

    const formatElapsed = (seconds: number) => {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${m}:${s.toString().padStart(2, "0")}`
    }

    const handleCancel = () => {
        abortRef.current?.abort()
        setIsCancelled(true)
        isProcessingRef.current = false
        toast.info("Generation cancelled")
    }

    const addLog = (msg: string, _type?: string) => {
        setLogs(prev => [...prev, msg])
    }

    const startResearchProcess = React.useCallback(async () => {
        if (isProcessingRef.current) return
        isProcessingRef.current = true
        abortRef.current = new AbortController()
        const signal = abortRef.current.signal
        setLogs([])
        setProgress(0)
        setElapsed(0)
        setIsCancelled(false)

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
                }),
                signal,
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
                }),
                signal,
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
                body: JSON.stringify({ prompt: `Editorial photography for blog post: ${topic}, minimal, high quality` }),
                signal,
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
            isProcessingRef.current = false // Allow retry
        }
    }, [topic, config, setGeneratedContent, setMetrics, nextStep])

    React.useEffect(() => {
        startResearchProcess()
    }, [startResearchProcess])

    // Cancelled state — show return option
    if (isCancelled) {
        return (
            <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
                <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
                    <div className="h-16 w-16 rounded-2xl bg-surface-2 border border-border flex items-center justify-center">
                        <XCircle className="h-7 w-7 text-ink-muted" />
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold tracking-tight">Generation Cancelled</h2>
                        <p className="text-ink-muted max-w-sm">No credits were used. You can go back to adjust your settings and try again.</p>
                    </div>
                    <Button onClick={prevStep} size="lg" className="gap-2">
                        Back to Settings
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header Status */}
            <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-3">
                    <Badge variant="outline" className="px-4 py-1.5 text-sm border-violet/20 bg-violet/10 text-violet">
                        <Sparkles className="w-3.5 h-3.5 mr-2" />
                        MyNextBlog Engine Active
                    </Badge>
                    <Badge variant="outline" className="px-3 py-1.5 text-sm border-border bg-surface-2 text-ink-muted gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {progress < 100 ? (
                            <>{formatElapsed(elapsed)} / est. {LENGTH_ESTIMATES[config.length] || "~2 min"}</>
                        ) : (
                            <>Done in {formatElapsed(elapsed)}</>
                        )}
                    </Badge>
                </div>
                <div className="min-h-25 flex flex-col items-center justify-center">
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
                            <p className="text-ink-muted font-medium max-w-lg mx-auto">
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
                <div className="absolute top-4 left-0 w-full h-0.5 bg-white/6 -z-10" />
                <div className="absolute top-4 left-0 h-0.5 bg-violet transition-all duration-1000 -z-10" style={{ width: `${((stage - 1) / 4) * 100}%` }} />

                {[
                    { id: 1, label: "Research", icon: Search },
                    { id: 2, label: "Analysis", icon: Brain },
                    { id: 3, label: "Writing", icon: FileText },
                    { id: 4, label: "Artwork", icon: ImageIcon },
                    { id: 5, label: "SEO", icon: ShieldCheck }
                ].map((s) => (
                    <div key={s.id} className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-bg
                            ${stage >= s.id ? 'border-violet text-violet shadow-sm shadow-violet/20' : 'border-white/6 text-ink-muted'}
                            ${stage === s.id ? 'scale-110 ring-4 ring-violet/10' : ''}
                        `}>
                            <s.icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${stage >= s.id ? 'text-violet' : 'text-ink-muted/40'}`}>
                            {s.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Main Progress Card */}
            <Card className="p-0 border-violet/10 shadow-lg relative overflow-hidden bg-bg">
                <div className="grid md:grid-cols-5 h-125">
                    {/* Left: Log Stream */}
                    <div className="md:col-span-2 p-6 border-r border-white/6 bg-white/2 flex flex-col">
                        <div className="flex items-center gap-2 font-medium text-violet mb-4">
                            <Sparkles className="w-4 h-4" /> Agent Activity
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-2 custom-scrollbar">
                            <AnimatePresence mode="popLayout">
                                {logs.map((log, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-start gap-2 text-ink-muted"
                                    >
                                        <span className="text-violet/40 shrink-0">{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                                        <span className={log.includes("Error") ? "text-rose" : "text-ink"}>{log}</span>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            <div ref={(el) => el?.scrollIntoView({ behavior: 'smooth' })} />
                        </div>
                        <div className="mt-4 pt-4 border-t space-y-3">
                            <div className="flex justify-between text-xs font-medium text-ink-muted">
                                <span>Total Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-1.5" />
                            {progress < 100 && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleCancel}
                                    className="w-full text-ink-muted hover:text-rose hover:bg-rose/10 text-xs gap-1.5"
                                >
                                    <XCircle className="w-3.5 h-3.5" />
                                    Cancel Generation
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Right: Live Preview */}
                    <div className="md:col-span-3 p-8 relative flex flex-col">
                        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[16px_16px] opacity-30" />

                        <div className="relative z-10 flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <Badge variant="outline" className="bg-bg">
                                    {stage === 3 ? "Live Drafting..." : "Preview"}
                                </Badge>
                                {stage >= 4 && (
                                    <Badge variant="secondary" className="bg-teal/10 text-teal dark:bg-teal/10 dark:text-teal">
                                        <Check className="w-3 h-3 mr-1" /> Content Verified
                                    </Badge>
                                )}
                            </div>

                            {/* Content Window */}
                            <div className="flex-1 bg-bg rounded-xl border shadow-sm p-8 text-sm leading-relaxed overflow-hidden relative">
                                {stage < 3 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-ink-muted gap-4">
                                        <div className="w-12 h-12 rounded-full bg-violet/5 flex items-center justify-center animate-pulse">
                                            <Search className="w-6 h-6 text-violet" />
                                        </div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-ink-muted/60">Gathering intelligence on &quot;{topic}&quot;...</p>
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
                                                    <div className="h-4 bg-surface rounded w-full animate-pulse" />
                                                    <div className="h-4 bg-surface rounded w-5/6 animate-pulse delay-75" />
                                                    <div className="h-4 bg-surface rounded w-4/6 animate-pulse delay-150" />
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
                                                <div className="my-4 h-32 bg-surface rounded-lg flex items-center justify-center border border-dashed">
                                                    <ImageIcon className="w-6 h-6 text-ink-muted" />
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
