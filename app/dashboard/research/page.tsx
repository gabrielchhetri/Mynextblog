"use client"

import * as React from "react"
import { DashboardAppShell } from "@/components/dashboard/app-shell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Sparkles, Brain, Target, ArrowRight, Zap, Globe, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

export default function ResearchPage() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* Aurora Background Effect */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        x: [-100, 100, -100],
                        y: [-50, 50, -50],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen opacity-50"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [0, -90, 0],
                        x: [100, -100, 100],
                        y: [50, -50, 50],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-purple-500/20 blur-[120px] rounded-full mix-blend-screen opacity-50"
                />
            </div>

            <div className="relative z-10 p-8 max-w-6xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-2"
                >
                    <h1 className="text-4xl lg:text-5xl font-black tracking-tightest bg-gradient-to-r from-foreground to-foreground/50 bg-clip-text text-transparent">
                        Research Your Next Best-Seller
                    </h1>
                    <p className="text-muted-foreground font-medium text-lg max-w-2xl leading-relaxed">
                        Use our Gemini-powered research agent to find high-traffic keywords and trending topics with military-grade precision.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <Card className="border border-white/10 shadow-2xl bg-card rounded-[2.5rem] overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                            <CardHeader className="p-10 pb-4">
                                <div className="flex items-center gap-2 text-primary mb-2">
                                    <Search className="w-5 h-5" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Deep Intelligence v2.0</span>
                                </div>
                                <CardTitle className="text-3xl font-black tracking-tightest">Search Parameters</CardTitle>
                            </CardHeader>
                            <CardContent className="p-10 pt-4 space-y-8">
                                <div className="space-y-6">
                                    <div className="space-y-3">
                                        <Label className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground/60 px-1">Primary Topic or Niche</Label>
                                        <Input
                                            id="research-topic"
                                            name="topic"
                                            placeholder="e.g. Sustainable Fashion, AI in Healthcare..."
                                            className="h-16 rounded-2xl text-lg font-bold border-muted-foreground/10 bg-background focus:bg-background transition-all shadow-inner-sm"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <Label className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground/60 flex items-center gap-2 px-1">
                                                <Globe className="w-3.5 h-3.5 text-primary" />
                                                Output Language
                                            </Label>
                                            <Select defaultValue="en">
                                                <SelectTrigger className="h-14 rounded-2xl border-muted-foreground/10 bg-background font-bold transition-all hover:bg-background">
                                                    <SelectValue placeholder="Select Language" />
                                                </SelectTrigger>
                                                <SelectContent className="rounded-2xl border-white/10">
                                                    <SelectItem value="en" className="font-bold">English (US)</SelectItem>
                                                    <SelectItem value="es" className="font-bold">Spanish (ES)</SelectItem>
                                                    <SelectItem value="fr" className="font-bold">French (FR)</SelectItem>
                                                    <SelectItem value="de" className="font-bold">German (DE)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-3">
                                            <Label className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground/60 flex items-center gap-2 px-1">
                                                <Target className="w-3.5 h-3.5 text-primary" />
                                                Core Keywords
                                            </Label>
                                            <Input
                                                placeholder="Keyword 1, Keyword 2..."
                                                className="h-14 rounded-2xl border-muted-foreground bg-background font-bold focus:bg-background transition-all shadow-inner-sm"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Button className="w-full h-16 rounded-[1.5rem] text-sm font-black uppercase tracking-widest bg-gradient-to-r from-primary to-purple-600 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-primary/30">
                                    Initiate Deep Research Flow
                                    <Sparkles className="w-4 h-4 ml-3" />
                                </Button>
                            </CardContent>
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="border border-white/5 bg-card rounded-[2rem] h-full group">
                                    <CardHeader className="p-8">
                                        <div className="p-4 rounded-2xl bg-blue-500/10 w-fit mb-5 text-blue-500 shadow-inner-sm transition-transform group-hover:scale-110 group-hover:rotate-6">
                                            <TrendingUp className="w-6 h-6" />
                                        </div>
                                        <CardTitle className="text-xl font-black">Trend Velocity</CardTitle>
                                        <CardDescription className="text-sm font-bold opacity-60">Real-time search volume and velocity index.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </motion.div>
                            <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="border border-white/5 bg-card rounded-[2rem] h-full group">
                                    <CardHeader className="p-8">
                                        <div className="p-4 rounded-2xl bg-purple-500/10 w-fit mb-5 text-purple-500 shadow-inner-sm transition-transform group-hover:scale-110 group-hover:-rotate-6">
                                            <Brain className="w-6 h-6" />
                                        </div>
                                        <CardTitle className="text-xl font-black">Semantic Clusters</CardTitle>
                                        <CardDescription className="text-sm font-bold opacity-60">AI-mapped LSI and conceptual keyword groups.</CardDescription>
                                    </CardHeader>
                                </Card>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        <Card className="border border-primary/10 bg-primary/5 rounded-[2.5rem] overflow-hidden">
                            <CardHeader className="p-10">
                                <CardTitle className="text-xl font-black flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/20">
                                        <Zap className="w-5 h-5 text-primary fill-current" />
                                    </div>
                                    Pro Strategies
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-10 pt-0 space-y-8">
                                {[
                                    "Be hyper-specific with your topic for higher relevancy.",
                                    "Prioritize low-competition phrases for faster ranking.",
                                    "Deep-scan the user intent behind every keyword.",
                                    "Identify SERP gaps where content is thin or outdated."
                                ].map((tip, i) => (
                                    <motion.div
                                        key={i}
                                        className="flex gap-5 group cursor-help"
                                        whileHover={{ x: 5 }}
                                    >
                                        <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 font-black text-xs text-primary shadow-inner-sm group-hover:bg-primary group-hover:text-white transition-colors">
                                            {i + 1}
                                        </div>
                                        <p className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed italic">&quot;{tip}&quot;</p>
                                    </motion.div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-2xl bg-gradient-to-br from-primary via-primary to-purple-700 text-white rounded-[2.5rem] overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                                <Sparkles className="w-32 h-32" />
                            </div>
                            <CardContent className="p-10 space-y-6 relative z-10">
                                <h3 className="text-2xl font-black leading-tight tracking-tightest">Found your golden keyword?</h3>
                                <p className="text-white/80 font-bold text-sm leading-relaxed">Ready to dominate the search results? Head back to the command center to start the generation flow.</p>
                                <Button variant="secondary" className="w-full h-14 rounded-2xl font-black uppercase tracking-[0.1em] text-[11px] shadow-2xl shadow-black/20 hover:bg-white hover:text-primary transition-all">
                                    Return to Command Center
                                    <ArrowRight className="w-4 h-4 ml-3" />
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
