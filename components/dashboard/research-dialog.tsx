"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Search, Sparkles, TrendingUp } from "lucide-react"
import { ResearchAgent } from "./research/research-agent"
import { ResearchResults } from "./research/research-results"
import { useRouter } from "next/navigation"
import { useWizardStore } from "@/lib/store/wizard-store"
import { ScrollArea } from "@/components/ui/scroll-area"

import { LanguageSelector, Language } from "./language-selector"

interface ResearchDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

const SUGGESTIONS = [
    "Sustainable Tech Trends 2025",
    "The Future of Remote Work",
    "AI in Healthcare",
    "Minimalist Web Design"
]

export function ResearchDialog({ open, onOpenChange }: ResearchDialogProps) {
    const router = useRouter()
    const { config, updateConfig, setResearchData } = useWizardStore()
    const [topic, setTopic] = useState("")
    const [status, setStatus] = useState<"idle" | "processing" | "complete" | "error">("idle")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [result, setResult] = useState<any>(null)

    const handleResearch = async (searchTopic: string = topic) => {
        if (!searchTopic) return

        // Update topic if passed directly (from suggestions)
        if (searchTopic !== topic) setTopic(searchTopic)

        setStatus("processing")
        setResult(null)

        try {
            const res = await fetch("/api/ai/research", {
                method: "POST",
                body: JSON.stringify({
                    topic: searchTopic,
                    language: config.language || 'en'
                }),
            })

            console.log("📡 [Research API] Status:", res.status, res.statusText)

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            let data: any = {}
            const contentType = res.headers.get("content-type")
            if (contentType && contentType.includes("application/json")) {
                try {
                    data = await res.json()
                } catch (e) {
                    console.error("📡 [Research API] Failed to parse JSON body despite content-type")
                }
            } else {
                const text = await res.text()
                console.error("📡 [Research API] Non-JSON response received:", text)
                data = { error: "Server error", details: text || "Empty response from server" }
            }

            if (res.ok) {
                setResult(data)
                setStatus("complete")
            } else {
                console.error("❌ Research Failed (HTTP " + res.status + "):", data)
                setResult({
                    ...data,
                    details: data.details || `Error ${res.status}: ${res.statusText || 'Unknown Server Error'}`
                })
                setStatus("error")
            }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("❌ Network/JSON Error:", error)
            setResult({ error: "Network error", details: error?.message })
            setStatus("error")
        }
    }

    const handleInitialize = () => {
        if (!topic) return
        setResearchData(topic, "", []) // Initialize with empty research findings
        onOpenChange(false)
        router.push("/dashboard/new")
    }

    const reset = () => {
        setTopic("")
        setStatus("idle")
        setResult(null)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px] h-[600px] flex flex-col overflow-hidden">
                <DialogHeader className="shrink-0 mb-4 px-6 pt-6">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <DialogTitle className="flex items-center gap-2 text-xl">
                                <Sparkles className="w-5 h-5 text-primary" />
                                Synapse Research Assistant
                            </DialogTitle>
                            <DialogDescription>
                                Deep-dive research or direct drafting powered by Lumina-Pro.
                            </DialogDescription>
                        </div>
                        <LanguageSelector
                            value={config.language}
                            onChange={(lang) => updateConfig({ language: lang })}
                        />
                    </div>
                </DialogHeader>

                <div className="flex-1 min-h-0 overflow-hidden">
                    <ScrollArea className="h-full px-6">
                        <div className="py-2">
                            {status === "idle" && (
                                <div className="w-full max-w-md mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 py-10">
                                    <div className="text-center space-y-2">
                                        <h3 className="text-2xl font-bold tracking-tight">What shall we discover?</h3>
                                        <p className="text-muted-foreground">Enter a topic to generate research or start drafting.</p>
                                    </div>

                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            className="pl-10 pr-[140px] h-12 text-lg shadow-sm focus-visible:ring-primary"
                                            placeholder="Enter topic..."
                                            value={topic}
                                            onChange={(e) => setTopic(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && topic) {
                                                    handleResearch()
                                                }
                                            }}
                                            autoFocus
                                        />
                                        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={handleInitialize}
                                                disabled={!topic}
                                                className="h-9 px-3 font-medium border-primary/20 text-foreground hover:bg-primary/5"
                                            >
                                                Initialize
                                            </Button>
                                            <Button
                                                size="sm"
                                                onClick={() => handleResearch()}
                                                disabled={!topic}
                                                className="h-9 px-3 font-medium bg-primary"
                                            >
                                                Research
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider text-center">Suggested Topics</p>
                                        <div className="flex flex-wrap gap-2 justify-center">
                                            {SUGGESTIONS.map((s) => (
                                                <button
                                                    key={s}
                                                    onClick={() => handleResearch(s)}
                                                    className="px-3 py-1.5 rounded-full bg-secondary/50 hover:bg-secondary text-sm transition-colors border flex items-center gap-1.5"
                                                >
                                                    <TrendingUp className="w-3 h-3 text-muted-foreground" />
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {status === "processing" && (
                                <div className="animate-in fade-in duration-500 py-4 text-center">
                                    <ResearchAgent topic={topic} />
                                    <div className="mt-8 pt-4 border-t border-dashed">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={handleInitialize}
                                            className="text-muted-foreground hover:text-primary"
                                        >
                                            <Sparkles className="w-4 h-4 mr-2" /> Skip Research & Initialize Writer
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {status === "complete" && result && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <ResearchResults
                                        data={result}
                                        onReset={reset}
                                        onCreateDraft={() => {
                                            setResearchData(topic, result.summary, result.sources || [])
                                            onOpenChange(false)
                                            router.push("/dashboard/new")
                                        }}
                                    />
                                </div>
                            )}

                            {status === "error" && (
                                <div className="text-center py-10 space-y-4">
                                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                                        <Sparkles className="w-8 h-8 text-red-500" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-red-600">Deep Search Encountered an Issue</h3>
                                    <p className="text-muted-foreground max-w-sm mx-auto">
                                        {result?.details || "We couldn't complete the research for this topic."}
                                    </p>
                                    {result?.stack && (
                                        <div className="mt-4 p-3 bg-muted rounded-lg text-left overflow-auto max-h-32">
                                            <pre className="text-[10px] text-muted-foreground font-mono">
                                                {result.stack}
                                            </pre>
                                        </div>
                                    )}
                                    <Button onClick={() => setStatus("idle")} variant="outline" className="mt-4">
                                        Try Another Topic
                                    </Button>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </div>
            </DialogContent>
        </Dialog>
    )
}
