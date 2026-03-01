"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ExternalLink, Copy, CheckCircle2, Quote, Lightbulb, TrendingUp, History, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import { toast } from "sonner"

interface ResearchResult {
    title?: string
    summary?: string
    keyPoints?: string[]
    sources?: {
        title: string
        url: string
        authority?: string
        snippet?: string
    }[]
    trendingAngles?: string[]
    keywords?: string[]
}

interface ResearchResultsProps {
    data: ResearchResult
    onReset: () => void
    onCreateDraft: () => void
}

export function ResearchResults({ data, onReset, onCreateDraft }: ResearchResultsProps) {
    const copyToClipboard = () => {
        const text = `
RESEARCH REPORT: ${data.title || 'Synapse Analysis'}
==================================================

SUMMARY:
${data.summary}

KEY INSIGHTS:
${data.keyPoints?.map((p, i) => `${i + 1}. ${p}`).join('\n')}

SOURCES (${data.sources?.length || 0}):
${data.sources?.map(s => `- ${s.title}: ${s.url}`).join('\n')}

TRENDING ANGLES:
${data.trendingAngles?.map(a => `- ${a}`).join('\n')}
        `.trim()

        navigator.clipboard.writeText(text)
        toast.success("Extended report copied to clipboard")
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header Actions */}
            <div className="flex items-center justify-between mb-4 shrink-0 px-1">
                <div>
                    <h3 className="font-bold text-xl flex items-center gap-2 tracking-tight">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        Research Complete
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Synapse verified {data.sources?.length || 0} high-authority sources
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={copyToClipboard} className="h-8 hover:bg-primary/10 hover:text-primary transition-colors">
                        <Copy className="w-3.5 h-3.5 mr-2" /> Copy
                    </Button>
                    <Button variant="outline" size="sm" onClick={onReset} className="h-8 border-primary/20 hover:bg-primary/5">
                        <History className="w-3.5 h-3.5 mr-2" /> New
                    </Button>
                </div>
            </div>

            <ScrollArea className="flex-1 -mx-2 px-2">
                <div className="space-y-8 pb-8">
                    {/* Summary Section */}
                    <div className="relative group">
                        <div className="absolute -left-2 top-0 bottom-0 w-1 bg-primary/20 rounded-full group-hover:bg-primary/40 transition-colors" />
                        <h4 className="font-semibold mb-3 flex items-center gap-2 text-primary uppercase text-[11px] tracking-widest px-2">
                            <Quote className="w-3 h-3" /> Executive Analysis
                        </h4>
                        <div className="text-sm leading-relaxed text-foreground/90 px-2 space-y-4">
                            {data.summary?.split('\n\n').map((paragraph, idx) => (
                                <p key={idx} className="first-letter:text-2xl first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:text-primary/80">
                                    {paragraph}
                                </p>
                            )) || "No summary generated."}
                        </div>
                    </div>

                    {/* Key Insights Section */}
                    <div className="space-y-4">
                        <h4 className="font-semibold flex items-center gap-2 text-amber-600 uppercase text-[11px] tracking-widest px-2">
                            <Lightbulb className="w-3 h-3" /> Deep Insights
                        </h4>
                        <div className="grid gap-3 px-2">
                            {data.keyPoints?.map((point, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="relative flex items-start gap-4 p-4 bg-muted/20 border border-primary/10 rounded-xl hover:bg-muted/40 hover:border-primary/20 transition-all group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-xs font-bold text-primary group-hover:scale-110 transition-transform">
                                        {i + 1}
                                    </div>
                                    <p className="text-sm leading-snug font-medium text-foreground/80">{point}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Grounding Sources Table/Grid */}
                    {data.sources && data.sources.length > 0 && (
                        <div className="space-y-4">
                            <h4 className="font-semibold flex items-center gap-2 text-blue-600 uppercase text-[11px] tracking-widest px-2">
                                <ExternalLink className="w-3 h-3" /> Extensive Knowledge Graph
                            </h4>
                            <div className="grid grid-cols-1 gap-2.5 px-2">
                                {data.sources.map((source, i) => (
                                    <motion.a
                                        key={i}
                                        href={source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.3 + i * 0.03 }}
                                        className="group flex flex-col p-3 rounded-xl border border-transparent bg-muted/10 hover:bg-background hover:border-primary/20 hover:shadow-sm transition-all"
                                    >
                                        <div className="flex items-center justify-between mb-1.5">
                                            <div className="flex items-center gap-2 overflow-hidden">
                                                <Image
                                                    src={`https://www.google.com/s2/favicons?domain=${new URL(source.url).hostname}&sz=32`}
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    className="rounded-sm shrink-0"
                                                    unoptimized
                                                />
                                                <h5 className="font-semibold text-xs truncate group-hover:text-primary transition-colors">
                                                    {source.title}
                                                </h5>
                                            </div>
                                            <Badge variant="outline" className="text-[9px] h-4 px-1 leading-none uppercase tracking-tighter shrink-0 border-primary/20 text-primary">
                                                {source.authority || "Verified"}
                                            </Badge>
                                        </div>
                                        {source.snippet && (
                                            <p className="text-[11px] text-muted-foreground line-clamp-2 leading-normal mb-1">
                                                {source.snippet}
                                            </p>
                                        )}
                                        <span className="text-[9px] font-mono text-primary/50 truncate">
                                            {source.url.replace(/^https?:\/\/(www\.)?/, '')}
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Strategic Perspectives */}
                    {data.trendingAngles && data.trendingAngles.length > 0 && (
                        <div className="space-y-4">
                            <h4 className="font-semibold flex items-center gap-2 text-purple-600 uppercase text-[11px] tracking-widest px-2">
                                <TrendingUp className="w-3 h-3" /> Strategic Angles
                            </h4>
                            <div className="flex flex-wrap gap-2 px-2">
                                {data.trendingAngles.map((angle, i) => (
                                    <Badge key={i} variant="secondary" className="text-[11px] py-1 px-3 bg-purple-500/5 text-purple-700 border-purple-200 hover:bg-purple-100 transition-colors cursor-default">
                                        {angle}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <div className="pt-5 border-t mt-auto shrink-0 px-1">
                <Button className="w-full h-12 text-base font-semibold shadow-xl shadow-primary/25 bg-primary hover:bg-primary/90 transition-all active:scale-[0.98]" onClick={onCreateDraft}>
                    <Sparkles className="mr-2 h-4 w-4" /> Initialize Writer (Lumina-Pro)
                </Button>
            </div>
        </div>
    )
}
