"use client"

import * as React from "react"
import { Editor } from "@tiptap/react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, ChevronRight, Target, Wand2, Loader2, Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

interface SeoSidebarProps {
    editor: Editor
    isOpen: boolean
}

export function SeoSidebar({ editor, isOpen }: SeoSidebarProps) {
    const { config } = useWizardStore()
    const [isFixing, setIsFixing] = React.useState(false) // New state for auto-fix
    const [stats, setStats] = React.useState({
        wordCount: 0,
        readingTime: 0,
        keywordDensity: 0,
        readabilityScore: 0 // New metric
    })

    // Real-time analysis
    React.useEffect(() => {
        if (!editor) return

        const analyze = () => {
            const text = editor.getText()
            const words = text.split(/\s+/).filter(w => w.length > 0)
            const wordCount = words.length
            const sentences = text.split(/[.!?]+/).length
            const syllables = words.reduce((acc, word) => acc + countSyllables(word), 0)

            // Basic reading time (200 wpm)
            const readingTime = Math.ceil(wordCount / 200)

            // Flesch-Kincaid Grade Level (approximate)
            const readabilityScore = 0.39 * (wordCount / sentences) + 11.8 * (syllables / wordCount) - 15.59

            // Keyword density
            let matches = 0
            const primaryKeyword = config.keywords?.[0]?.toLowerCase()

            if (primaryKeyword) {
                const regex = new RegExp(primaryKeyword, 'gi')
                matches = (text.match(regex) || []).length
            }

            const density = wordCount > 0 ? (matches / wordCount) * 100 : 0

            setStats({
                wordCount,
                readingTime,
                keywordDensity: density,
                readabilityScore: Math.max(0, Math.min(100, 100 - readabilityScore * 5)) // Normalize roughly
            })
        }

        editor.on('update', analyze)
        analyze()

        return () => {
            editor.off('update', analyze)
        }
    }, [editor, config.keywords])

    // Calculate score
    const score = React.useMemo(() => {
        let s = 60
        if (stats.wordCount > 600) s += 10
        if (stats.wordCount > 1000) s += 5
        if (stats.keywordDensity > 0.5 && stats.keywordDensity < 2.5) s += 15
        if (stats.readabilityScore > 60) s += 10
        return Math.min(s, 100)
    }, [stats])

    const handleAutoFix = async () => {
        setIsFixing(true)
        try {
            const response = await fetch("/api/ai/optimize", {
                method: "POST",
                body: JSON.stringify({
                    content: editor.getHTML(),
                    keyword: config.keywords?.[0],
                    instructions: "Improve SEO density and readability."
                })
            })
            const data = await response.json()
            if (data.improvedContent) {
                editor.commands.setContent(data.improvedContent)
            }
        } catch (e) {
            console.error(e)
        } finally {
            setIsFixing(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 320, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    className="border-l border-white/6 bg-white/3 backdrop-blur-xl h-full overflow-y-auto shrink-0"
                >
                    <div className="p-4 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold flex items-center gap-2">
                                <Target className="w-4 h-4 text-primary" />
                                SEO Assistant
                            </h2>
                            <Badge variant={score > 80 ? "default" : "secondary"}>
                                Score: {score}/100
                            </Badge>
                        </div>

                        {/* Overall Score */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Optimization Level</span>
                                <span>{score}%</span>
                            </div>
                            <Progress value={score} className="h-2" />
                        </div>

                        {/* Auto-Fix Button (V2 Feature) */}
                        <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium">Quick Optimization</span>
                                <Wand2 className="w-3 h-3 text-primary" />
                            </div>
                            <Button
                                size="sm"
                                className="w-full text-xs"
                                onClick={handleAutoFix}
                                disabled={isFixing}
                            >
                                {isFixing ? (
                                    <>
                                        <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                                        Optimizing...
                                    </>
                                ) : (
                                    "Auto-Fix Content"
                                )}
                            </Button>
                        </div>

                        {/* Checklist */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium">Content Checklist</h3>
                            <div className="space-y-2">
                                <CheckItem
                                    label="Word Count > 600"
                                    checked={stats.wordCount > 600}
                                    meta={`${stats.wordCount} words`}
                                />
                                <CheckItem
                                    label="Target Keyword Present"
                                    checked={stats.keywordDensity > 0}
                                    meta={config.keywords?.[0] || 'No keyword set'}
                                />
                                <CheckItem
                                    label="Optimal Density (0.5% - 2.5%)"
                                    checked={stats.keywordDensity >= 0.5 && stats.keywordDensity <= 2.5}
                                    meta={`${stats.keywordDensity.toFixed(1)}%`}
                                />
                                <CheckItem
                                    label="Readability Score > 60"
                                    checked={stats.readabilityScore > 60}
                                    meta={`${Math.round(stats.readabilityScore)}/100`}
                                />
                            </div>
                        </div>

                        {/* Insights Card */}
                        <Card className="bg-white/4 border-white/6 shadow-none rounded-2xl">
                            <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-[10px] font-black uppercase tracking-widest flex gap-2 text-muted-foreground/60">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    AI Insights
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-2 text-[11px] font-medium text-muted-foreground leading-relaxed space-y-3">
                                {stats.wordCount < 600 && (
                                    <p>• Your content is a bit short. Aim for at least 600 words for better depth.</p>
                                )}
                                {stats.keywordDensity < 0.5 && (
                                    <p>• Try to use your primary keyword more naturally in the text.</p>
                                )}
                                {stats.readabilityScore < 60 && (
                                    <p>• Sentences are a bit complex. Try breaking them down for better readability.</p>
                                )}
                                {score > 90 && (
                                    <p className="text-emerald-500 font-bold">• Excellent work! Your content is well-optimized.</p>
                                )}
                            </CardContent>
                        </Card>

                        {/* Publish & Export Actions */}
                        <div className="space-y-3 pt-4 border-t border-white/6">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 px-1">Publish & Export</h3>
                            <div className="grid grid-cols-1 gap-2">
                                <Button variant="outline" className="w-full justify-start h-10 rounded-xl font-bold text-xs border-white/6 hover:bg-white/6">
                                    <Globe className="w-4 h-4 mr-3 text-primary" />
                                    Publish to WordPress
                                </Button>
                                <Button variant="outline" className="w-full justify-start h-10 rounded-xl font-bold text-xs border-white/6 hover:bg-white/6">
                                    <CheckCircle2 className="w-4 h-4 mr-3 text-emerald-500" />
                                    Export to HTML
                                </Button>
                                <Button variant="outline" className="w-full justify-start h-10 rounded-xl font-bold text-xs border-white/6 hover:bg-white/6">
                                    <Wand2 className="w-4 h-4 mr-3 text-purple-500" />
                                    Copy to Clipboard
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// Helper for Flesch-Kincaid
function countSyllables(word: string) {
    word = word.toLowerCase()
    if (word.length <= 3) return 1
    word = word.replace(/(?:[^laeiouy]|^)ed$/, '')
    word = word.replace(/(?:[^laeiouy]|^)e$/, '')
    word = word.replace(/^y/, '')
    const vowels = word.match(/[aeiouy]{1,2}/g)
    return vowels ? vowels.length : 1
}

function CheckItem({ label, checked, meta }: { label: string, checked: boolean, meta?: string }) {
    return (
        <div className="flex items-start gap-2">
            <div className={cn(
                "mt-0.5 w-4 h-4 rounded-full flex items-center justify-center border",
                checked ? "bg-green-500 border-green-500 text-white" : "border-muted-foreground/30"
            )}>
                {checked && <CheckCircle2 className="w-3 h-3" />}
            </div>
            <div className="flex-1">
                <p className={cn("text-xs font-medium", checked ? "text-foreground" : "text-muted-foreground")}>
                    {label}
                </p>
                {meta && <p className="text-[10px] text-muted-foreground">{meta}</p>}
            </div>
        </div>
    )
}
