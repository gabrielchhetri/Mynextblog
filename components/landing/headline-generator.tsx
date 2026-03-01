"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Wand2, Copy, Check, Loader2, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

export function HeadlineGenerator() {
    const [topic, setTopic] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const [headlines, setHeadlines] = useState<string[]>([])
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

    const generateHeadlines = async () => {
        if (!topic) return
        setIsGenerating(true)

        // Simulating AI generation for the demo
        await new Promise(resolve => setTimeout(resolve, 1500))

        const suggestions = [
            `Why ${topic} is the Secret to 10x Growth in 2026`,
            `Stop Ignoring ${topic}: What You're Missing Out On`,
            `The Ultimate Guide to Mastering ${topic} (Without the Fluff)`,
            `How We Used ${topic} to Build a Profitable Trust Engine`,
            `7 Truths About ${topic} That Most "Experts" Won't Tell You`
        ]

        setHeadlines(suggestions)
        setIsGenerating(false)
    }

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    return (
        <section className="py-24 bg-muted/50">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">
                        Free Tool
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                        Test the <span className="text-primary italic">Engine</span>
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Enter your topic below. We&apos;ll generate 5 viral headline ideas using the same Claude 4.6 logic that powers our blog builder.
                    </p>
                </div>

                <div className="bg-card rounded-3xl border border-border shadow-xl p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="relative flex-1">
                            <Input
                                placeholder="Your niche (e.g. Remote Work, SaaS Marketing)..."
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                className="h-14 px-6 text-lg rounded-2xl border-2 border-border focus:border-primary bg-background"
                            />
                        </div>
                        <Button
                            onClick={generateHeadlines}
                            disabled={isGenerating || !topic}
                            className="h-14 px-8 text-lg rounded-full font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all group"
                        >
                            {isGenerating ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <>
                                    Generate Ideas
                                    <Wand2 className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                                </>
                            )}
                        </Button>
                    </div>

                    <AnimatePresence mode="wait">
                        {headlines.length > 0 ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="space-y-4"
                            >
                                {headlines.map((headline, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="group p-5 rounded-xl border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all flex items-center justify-between gap-4"
                                    >
                                        <span className="text-lg font-bold text-foreground leading-tight">{headline}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => copyToClipboard(headline, idx)}
                                            className="shrink-0 text-muted-foreground hover:text-primary"
                                        >
                                            {copiedIndex === idx ? (
                                                <Check className="h-5 w-5 text-teal-500" />
                                            ) : (
                                                <Copy className="h-5 w-5" />
                                            )}
                                        </Button>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 text-center"
                                >
                                    <p className="text-muted-foreground mb-4 font-medium">Like these? MyNextBlog can write the full articles for them in minutes.</p>
                                    <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white font-bold">
                                        <Link href="/signup">
                                            Try the Full Builder <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </motion.div>
                            </motion.div>
                        ) : (
                            <div className="h-32 flex items-center justify-center border-2 border-dashed border-border rounded-2xl text-muted-foreground italic">
                                Your generated ideas will appear here...
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}
