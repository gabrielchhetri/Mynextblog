"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Copy, Check, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Link from "next/link"

// Headline templates for generation
const headlineTemplates = [
    "How to [TOPIC] in [YEAR] (Step-by-Step Guide)",
    "[NUMBER] [TOPIC] Tips That Actually Work",
    "The Ultimate Guide to [TOPIC] for Beginners",
    "[TOPIC]: Everything You Need to Know in [YEAR]",
    "Why [TOPIC] Is the Future of [INDUSTRY]",
    "[NUMBER] Mistakes to Avoid When [TOPIC]",
    "The Secret to [TOPIC] That No One Talks About",
    "[TOPIC] 101: A Complete Beginner's Guide",
    "How I [ACHIEVED] with [TOPIC] (And How You Can Too)",
    "[NUMBER] [TOPIC] Strategies for [YEAR]",
]

function generateHeadlines(topic: string): string[] {
    const year = new Date().getFullYear()
    const numbers = [5, 7, 10, 12, 15]

    return headlineTemplates
        .sort(() => Math.random() - 0.5)
        .slice(0, 5)
        .map(template => {
            return template
                .replace('[TOPIC]', topic)
                .replace('[YEAR]', year.toString())
                .replace('[NUMBER]', numbers[Math.floor(Math.random() * numbers.length)].toString())
                .replace('[INDUSTRY]', 'Content Marketing')
                .replace('[ACHIEVED]', 'Grew My Blog')
        })
}

export default function HeadlineGeneratorPage() {
    const [topic, setTopic] = useState("")
    const [headlines, setHeadlines] = useState<string[]>([])
    const [isGenerating, setIsGenerating] = useState(false)
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
    const [showResults, setShowResults] = useState(false)

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!topic.trim()) return

        setIsGenerating(true)
        setShowResults(false)

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        const generated = generateHeadlines(topic)
        setHeadlines(generated)
        setIsGenerating(false)
        setShowResults(true)
    }

    const handleCopy = (headline: string, index: number) => {
        navigator.clipboard.writeText(headline)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-background sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <Sparkles className="h-5 w-5" />
                        </div>
                        <span className="font-display font-black tracking-tight text-foreground text-xl">
                            MyNextBlog
                        </span>
                    </Link>
                    <Link href="/signup">
                        <Button className="rounded-full">Get Started Free</Button>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-6 py-16 max-w-3xl">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold border-primary/20 bg-primary/5 text-primary mb-6">
                        <Sparkles className="mr-2 h-4 w-4" /> Free Tool
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 font-display">
                        AI Blog Headline Generator
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-xl mx-auto">
                        Generate click-worthy headlines for your blog posts in seconds.
                        100% free, no signup required.
                    </p>
                </motion.div>

                {/* Generator Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="border-2 border-primary/20 shadow-xl shadow-primary/5">
                        <CardContent className="p-6">
                            <form onSubmit={handleGenerate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        What&apos;s your blog post about?
                                    </label>
                                    <Input
                                        type="text"
                                        placeholder="e.g., productivity tips, email marketing, healthy recipes..."
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                        className="h-14 text-lg"
                                        required
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={isGenerating || !topic.trim()}
                                    className="w-full h-14 text-lg rounded-xl bg-primary hover:opacity-90 font-bold"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="mr-2 h-5 w-5" />
                                            Generate Headlines
                                        </>
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Results */}
                <AnimatePresence>
                    {showResults && headlines.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="mt-8 space-y-4"
                        >
                            <h2 className="text-xl font-bold">Your Headlines</h2>
                            {headlines.map((headline, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="group hover:border-primary/30 transition-colors">
                                        <CardContent className="p-4 flex items-center justify-between gap-4">
                                            <p className="font-medium">{headline}</p>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleCopy(headline, index)}
                                                className="shrink-0"
                                            >
                                                {copiedIndex === index ? (
                                                    <Check className="h-4 w-4 text-teal" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}

                            {/* Upsell CTA */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 text-center"
                            >
                                <h3 className="text-xl font-bold mb-2">
                                    Love these headlines?
                                </h3>
                                <p className="text-muted-foreground mb-4">
                                    Generate unlimited headlines + full blog posts with MyNextBlog.
                                    Start free, no credit card required.
                                </p>
                                <Link href="/signup">
                                    <Button size="lg" className="rounded-full bg-primary hover:opacity-90 font-bold">
                                        Start my free trial
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* SEO Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-16 prose prose-gray dark:prose-invert max-w-none"
                >
                    <h2>Why Great Headlines Matter</h2>
                    <p>
                        Your headline is the first thing readers see. 8 out of 10 people will read your headline,
                        but only 2 out of 10 will read the rest. A compelling headline can increase your
                        click-through rate by up to 500%.
                    </p>

                    <h2>How Our AI Headline Generator Works</h2>
                    <p>
                        Simply enter your blog topic, and our AI analyzes successful headlines across millions
                        of blog posts to generate attention-grabbing options optimized for engagement and SEO.
                    </p>
                </motion.div>
            </main>

            {/* Footer */}
            <footer className="border-t py-8 mt-16">
                <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
                    <p>Part of the MyNextBlog suite of free content tools.</p>
                    <Link href="/" className="text-primary hover:underline">
                        Learn more about MyNextBlog →
                    </Link>
                </div>
            </footer>
        </div>
    )
}
