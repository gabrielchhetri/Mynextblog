"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { ChevronDown, ChevronRight, Search, Sparkles, Zap, Link2, Target, Hash, Globe } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ContentTypeSelector } from "./content-type-selector"
import { CreditEstimator } from "./credit-estimator"
import { LanguageSelector, Language } from "@/components/dashboard/language-selector"
import { calculatePostCost } from "@/lib/pricing"

import { useSearchParams } from "next/navigation"
import { useDebouncedCallback } from "use-debounce"

export function Step1Topic() {
    const { topic, setTopic, config, updateConfig, nextStep } = useWizardStore()
    const [showAdvanced, setShowAdvanced] = React.useState(false)
    const [suggestions, setSuggestions] = React.useState<string[]>([])
    const [contentType, setContentType] = React.useState("blog")

    const searchParams = useSearchParams()

    // Populate from URL if present (e.g. from Smart Ideas or Quick Generate)
    React.useEffect(() => {
        const titleParam = searchParams.get('title')
        const topicParam = searchParams.get('topic')
        const prefill = titleParam || topicParam  // check both params
        if (prefill && !topic) {
            setTopic(prefill)
        }
    }, [searchParams, setTopic, topic])

    // Smart suggestions — debounced to avoid excessive calls when wired to AI
    const generateSuggestions = useDebouncedCallback((value: string) => {
        if (value.length > 5) {
            const mockSuggestions = [
                `Top 10 ${value} Trends in 2026`,
                `How ${value} is Revolutionizing the Industry`,
                `The Ultimate Guide to ${value}`
            ]
            setSuggestions(mockSuggestions)
        } else {
            setSuggestions([])
        }
    }, 500)

    React.useEffect(() => {
        generateSuggestions(topic)
    }, [topic, generateSuggestions])

    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="text-center space-y-3">
                <h1 className="text-5xl font-extrabold tracking-tight font-display bg-linear-to-b from-ink to-ink/70 bg-clip-text text-transparent">
                    What are we building today?
                </h1>
                <p className="text-ink-muted text-lg max-w-xl mx-auto">
                    Enter a topic or a brief description. Our AI agents will handle the research, drafting, and optimization.
                </p>
            </div>

            {/* Main Input & Content Type */}
            <div className="space-y-6">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-linear-to-r from-violet/20 to-teal/20 rounded-4xl blur opacity-25 group-focus-within:opacity-100 transition-opacity duration-500" />
                    <div className="relative">
                        <Textarea
                            id="topic-description"
                            name="topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. The future of AI in medical diagnostics..."
                            className="min-h-40 text-2xl font-medium p-8 rounded-3xl resize-none shadow-2xl border-white/6 bg-white/2 focus-visible:ring-violet/20 transition-all"
                        />
                        <div className="absolute top-6 right-6 p-2 rounded-full bg-violet/10">
                            <Sparkles className="w-5 h-5 text-violet" />
                        </div>
                    </div>
                </div>

                {/* Smart Suggestions as Chips */}
                <AnimatePresence>
                    {suggestions.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex flex-wrap justify-center gap-2"
                        >
                            {suggestions.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => setTopic(s)}
                                    className="px-4 py-2 rounded-full bg-white/4 border border-white/6 text-xs font-semibold hover:bg-violet/10 hover:border-violet/30 hover:text-violet transition-all flex items-center gap-2"
                                >
                                    <Sparkles className="w-3 h-3" />
                                    {s}
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Content Type Selector - Integrated more tightly */}
            <div className="pt-4 border-t border-white/6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-ink-muted">Content Format</h3>
                </div>
                <ContentTypeSelector selectedType={contentType} onSelect={setContentType} />
            </div>

            {/* Configuration Panel */}
            <div className="max-w-3xl mx-auto bg-white/2 border border-white/6 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Language Selection - NEW BUILD GATE */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-violet" />
                            Native Language
                        </Label>
                        <LanguageSelector
                            value={config.language}
                            onChange={(l: Language) => updateConfig({ language: l })}
                            className="w-full"
                        />
                    </div>

                    {/* Model Profile - NEW BUILD GATE */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-violet font-bold">
                            <Zap className="w-3.5 h-3.5" />
                            Model Profile
                        </Label>
                        <div className="grid grid-cols-2 gap-2 bg-white/4 p-1 rounded-xl">
                            <button
                                onClick={() => updateConfig({ modelProfile: 'standard' })}
                                className={`py-1.5 px-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${config.modelProfile === 'standard' ? 'bg-bg text-violet shadow-sm' : 'text-ink-muted hover:text-ink'}`}
                            >
                                Standard
                            </button>
                            <button
                                onClick={() => updateConfig({ modelProfile: 'premium' })}
                                className={`py-1.5 px-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${config.modelProfile === 'premium' ? 'bg-violet text-white shadow-sm' : 'text-ink-muted hover:text-ink'}`}
                            >
                                Premium
                            </button>
                        </div>
                    </div>

                    {/* Length — word limits are enforced per plan (Starter: 800, Pro: 1,200, Agency: 1,500) */}
                    <div className="space-y-2">
                        <Label>Blog Length</Label>
                        <Select
                            value={config.length}
                            onValueChange={(v) => updateConfig({ length: v as "quick" | "standard" | "comprehensive" })}
                        >
                            <SelectTrigger className="rounded-xl border-white/6">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="quick">Concise (~800 words)</SelectItem>
                                <SelectItem value="standard">Standard (~1,200 words)</SelectItem>
                                <SelectItem value="comprehensive">In-Depth (~1,500 words)</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-[10px] text-ink-muted">Max words per post: Trial/Starter 800 · Pro 1,200 · Agency 1,500</p>
                    </div>

                    {/* Style */}
                    <div className="space-y-2">
                        <Label>Writing Style</Label>
                        <Select
                            value={config.style}
                            onValueChange={(v) => updateConfig({ style: v as "professional" | "conversational" | "technical" | "casual" | "academic" })}
                        >
                            <SelectTrigger className="rounded-xl border-white/6">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="professional">Professional & Authoritative</SelectItem>
                                <SelectItem value="conversational">Conversational & Engaging</SelectItem>
                                <SelectItem value="technical">Technical & Data-Driven</SelectItem>
                                <SelectItem value="casual">Casual & Story-Driven</SelectItem>
                                <SelectItem value="academic">Academic & Research-Based</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* QA Queue Toggle - NEW BUILD GATE */}
                    <div className="md:col-span-2 p-4 rounded-xl border border-violet/20 bg-violet/5 flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label htmlFor="qa-queue" className="cursor-pointer font-bold text-sm">Review Results First (QA Layer)</Label>
                            <p className="text-xs text-ink-muted">Send to manual audit queue before final publishing.</p>
                        </div>
                        <Switch
                            id="qa-queue"
                            checked={config.qaRequired}
                            onCheckedChange={(checked) => updateConfig({ qaRequired: checked })}
                        />
                    </div>
                </div>

                {/* Advanced Options Toggle */}
                <div className="px-6 pb-2">
                    <button
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors font-medium"
                    >
                        <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
                        SEO & Advanced Controls
                    </button>
                </div>

                {/* Advanced Panel */}
                <AnimatePresence>
                    {showAdvanced && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-white/6 border-t border-white/6"
                        >
                            <div className="p-6 space-y-6">
                                {/* SEO Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-violet">
                                        <Target className="w-4 h-4" />
                                        SEO Optimization
                                    </div>

                                    {/* Primary Keyword */}
                                    <div className="space-y-2">
                                        <Label className="flex items-center gap-2 font-bold text-xs uppercase tracking-tight text-ink-muted/70">
                                            <Hash className="w-3.5 h-3.5 text-ink-muted" />
                                            Target Keywords
                                        </Label>
                                        <Input
                                            placeholder="e.g. AI content generation"
                                            value={config.primaryKeyword}
                                            onChange={(e) => updateConfig({ primaryKeyword: e.target.value })}
                                            className="rounded-xl border-white/6 font-medium"
                                        />
                                        <p className="text-[10px] text-ink-muted font-medium uppercase tracking-tight">Main keywords to optimize for Google ranking</p>
                                    </div>

                                    {/* Secondary Keywords */}
                                    <div className="space-y-2">
                                        <Label>Secondary Keywords (comma separated)</Label>
                                        <Input
                                            placeholder="blog automation, AI writing tools, content marketing"
                                            value={config.secondaryKeywords?.join(', ') || ''}
                                            onChange={(e) => updateConfig({ secondaryKeywords: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                                            className="rounded-xl border-white/6"
                                        />
                                    </div>
                                </div>

                                {/* Reference Article */}
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2">
                                        <Link2 className="w-3.5 h-3.5 text-ink-muted" />
                                        Reference Article (Optional)
                                    </Label>
                                    <Input
                                        type="url"
                                        placeholder="https://example.com/article-for-context"
                                        value={config.referenceUrl}
                                        onChange={(e) => updateConfig({ referenceUrl: e.target.value })}
                                        className="rounded-xl border-white/6"
                                    />
                                    <p className="text-xs text-ink-muted">Provide an article URL for style and context reference</p>
                                </div>

                                {/* Tone Slider */}
                                <div className="space-y-4">
                                    <Label>Tone Profile</Label>
                                    <div className="space-y-3">
                                        <Slider
                                            value={[config.toneSlider]}
                                            onValueChange={(v: number[]) => updateConfig({ toneSlider: v[0] })}
                                            max={100}
                                            step={1}
                                            className="w-full"
                                        />
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-ink-muted">
                                            <span className={config.toneSlider < 30 ? 'text-violet' : ''}>Formal</span>
                                            <span className={config.toneSlider >= 30 && config.toneSlider <= 70 ? 'text-violet' : ''}>Balanced</span>
                                            <span className={config.toneSlider > 70 ? 'text-violet' : ''}>Casual</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Internal Linking */}
                                <div className="flex items-center justify-between p-4 bg-bg rounded-xl border">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="internal-links" className="cursor-pointer flex items-center gap-2">
                                            <Link2 className="w-4 h-4 text-violet" />
                                            Auto Internal Linking
                                        </Label>
                                        <p className="text-xs text-ink-muted">Automatically add links to your existing blog posts</p>
                                    </div>
                                    <Switch
                                        id="internal-links"
                                        checked={config.enableInternalLinks}
                                        onCheckedChange={(checked) => updateConfig({ enableInternalLinks: checked })}
                                    />
                                </div>

                                {/* Include Elements */}
                                <div className="space-y-3">
                                    <Label>Include Elements</Label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { id: 'statistics', label: 'Statistics' },
                                            { id: 'examples', label: 'Real Examples' },
                                            { id: 'caseStudies', label: 'Case Studies' },
                                            { id: 'actionableTips', label: 'Actionable Tips' }
                                        ].map((el) => (
                                            <div key={el.id} className="flex items-center space-x-2">
                                                <Switch
                                                    id={el.id}
                                                    checked={(config.includeElements as Record<string, boolean>)[el.id]}
                                                    onCheckedChange={(checked) => updateConfig({
                                                        includeElements: { ...config.includeElements, [el.id]: checked }
                                                    })}
                                                />
                                                <Label htmlFor={el.id} className="cursor-pointer text-sm font-medium">{el.label}</Label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Footer with Build Summary - REFINED BOTTOM BAR */}
                <div className="bg-white/6 p-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-8">
                    <div className="flex gap-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-ink-muted mb-1">Estimated Cost</span>
                            <div className="flex items-center gap-1.5 text-violet font-black text-xl">
                                <Zap className="w-5 h-5 fill-current" />
                                <span>{calculatePostCost(1)} Credits</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest text-ink-muted mb-1">Pipeline</span>
                            <div className="flex items-center gap-1 font-bold text-sm" aria-label="Pipeline: Gemini Research, Claude Writing, FLUX Images">
                                <span className="text-sky" title="Gemini Research">G</span>
                                <ChevronRight className="w-3 h-3 text-ink-faint" />
                                <span className="text-violet" title="Claude Writing">C</span>
                                <ChevronRight className="w-3 h-3 text-ink-faint" />
                                <span className="text-gold" title="FLUX Images">F</span>
                            </div>
                        </div>
                    </div>

                    <Button
                        size="lg"
                        onClick={nextStep}
                        disabled={!topic.trim()}
                        className="w-full sm:w-auto px-12 h-14 rounded-2xl text-sm font-black uppercase tracking-widest bg-linear-to-r from-violet to-teal hover:scale-[1.02] transition-transform shadow-2xl shadow-violet/20"
                    >
                        Generate Draft Now
                        <Sparkles className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
