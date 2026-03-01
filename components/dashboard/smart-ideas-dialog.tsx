"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Lightbulb, Sparkles, TrendingUp, RefreshCcw } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { useRouter } from "next/navigation"

interface SmartIdeasDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

const MOCK_IDEAS = [
    {
        title: "The Rise of Agentic AI: A Complete Guide",
        score: 98,
        difficulty: "Medium",
        potential: "High Viral"
    },
    {
        title: "Why 2026 is the Year of Sovereign AI Models",
        score: 95,
        difficulty: "Hard",
        potential: "Trending"
    },
    {
        title: "5 Hidden SEO Strategies for AI-Generated Content",
        score: 92,
        difficulty: "Easy",
        potential: "Evergreen"
    },
    {
        title: "Mistral vs. Llama 4: Which Model Rules Local Inference?",
        score: 89,
        difficulty: "Technical",
        potential: "Niche"
    },
    {
        title: "Building Micro-SaaS Tools with No-Code AI Builders",
        score: 87,
        difficulty: "Medium",
        potential: "High Viral"
    }
]

export function SmartIdeasDialog({ open, onOpenChange }: SmartIdeasDialogProps) {
    const router = useRouter()
    const [niche, setNiche] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [ideas, setIdeas] = useState<typeof MOCK_IDEAS | null>(null)

    const handleGenerate = async () => {
        if (!niche) return
        setIsLoading(true)
        setIdeas(null)

        try {
            const res = await fetch("/api/ai/ideas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ niche }),
            })

            const data = await res.json()

            if (res.ok && data.ideas) {
                setIdeas(data.ideas)
            } else {
                console.error("API Error:", data.error)
            }
        } catch (error) {
            console.error("Fetch Error:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSelectIdea = (title: string) => {
        // Navigate to new post with title pre-filled
        const encodedTitle = encodeURIComponent(title)
        router.push(`/dashboard/new?title=${encodedTitle}`)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-amber-500" />
                        Smart Ideas Generator
                    </DialogTitle>
                    <DialogDescription>
                        Enter your niche, and our AI will analyze trends to suggest high-performing topics.
                    </DialogDescription>
                </DialogHeader>

                {!ideas ? (
                    <div className="grid gap-6 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="niche">Your Niche / Industry</Label>
                            <Input
                                id="niche"
                                placeholder="e.g. SaaS Marketing, Personal Finance, React Development..."
                                value={niche}
                                onChange={(e) => setNiche(e.target.value)}
                                disabled={isLoading}
                                className="h-12 text-lg"
                                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                            />
                        </div>
                        <div className="bg-muted/30 p-4 rounded-lg border border-dashed flex gap-3 text-sm text-muted-foreground">
                            <TrendingUp className="h-5 w-5 shrink-0" />
                            <p>Pro Tip: Be specific. Instead of &quot;Marketing&quot;, try &quot;B2B Content Marketing for Startups&quot;.</p>
                        </div>
                    </div>
                ) : (
                    <ScrollArea className="h-[400px] -mx-6 px-6">
                        <div className="space-y-3 py-2">
                            {ideas.map((idea, i) => (
                                <Card
                                    key={i}
                                    className="cursor-pointer hover:border-primary/50 hover:bg-muted/10 transition-colors group"
                                    onClick={() => handleSelectIdea(idea.title)}
                                >
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className="space-y-1">
                                            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{idea.title}</h4>
                                            <div className="flex gap-2 text-xs">
                                                <span className={`px-2 py-0.5 rounded-full bg-muted font-medium ${idea.potential === "High Viral" ? "text-amber-500 bg-amber-500/10" :
                                                    idea.potential === "Trending" ? "text-blue-500 bg-blue-500/10" :
                                                        "text-muted-foreground"
                                                    }`}>
                                                    {idea.potential}
                                                </span>
                                                <span className="text-muted-foreground border-l pl-2">{idea.difficulty}</span>
                                            </div>
                                        </div>
                                        <div className="text-center shrink-0 ml-4">
                                            <div className="text-xl font-bold text-green-500">{idea.score}</div>
                                            <div className="text-[10px] text-muted-foreground uppercase">Score</div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                )}

                <DialogFooter className="flex items-center sm:justify-between gap-4">
                    {ideas ? (
                        <>
                            <Button variant="ghost" onClick={handleGenerate} disabled={isLoading}>
                                <RefreshCcw className="mr-2 h-4 w-4" /> Regenerate
                            </Button>
                            <Button variant="outline" onClick={() => setIdeas(null)}>Back</Button>
                        </>
                    ) : (
                        <Button
                            onClick={handleGenerate}
                            disabled={!niche || isLoading}
                            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Trends...
                                </>
                            ) : (
                                <>
                                    <Lightbulb className="mr-2 h-4 w-4" /> Generate Ideas
                                </>
                            )}
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
