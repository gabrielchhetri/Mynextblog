"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { BLOG_TEMPLATES, TemplateCategory } from "@/lib/templates/registry"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { TemplatePreviewModal } from "@/components/wizard/template-preview-modal"
import { Check, Eye, LayoutTemplate, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { getRecommendedTemplates } from "@/lib/templates/recommendations"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Settings2 } from "lucide-react"

export function Step4Templates() {
    const { config, updateConfig, nextStep, topic } = useWizardStore()
    const [filter, setFilter] = React.useState<TemplateCategory | 'all'>('all')
    const [previewTemplateId, setPreviewTemplateId] = React.useState<string | null>(null)
    const [isCustomizing, setIsCustomizing] = React.useState(false)
    const [showAllTemplates, setShowAllTemplates] = React.useState(false)

    // Memoize recommendations
    const recommendedIds = React.useMemo(() => {
        return getRecommendedTemplates(BLOG_TEMPLATES, topic, config.audience)
    }, [topic, config.audience])

    // Sort templates: Recommended first, then by category/default
    // We only sort if 'all' is selected to keep category tabs clean
    const sortedTemplates = React.useMemo(() => {
        if (filter !== 'all') return BLOG_TEMPLATES

        return [...BLOG_TEMPLATES].sort((a, b) => {
            const indexA = recommendedIds.indexOf(a.id)
            const indexB = recommendedIds.indexOf(b.id)
            // If both in recommendations, sort by rank
            if (indexA !== -1 && indexB !== -1) return indexA - indexB
            // If A is in recs, it comes first
            if (indexA !== -1) return -1
            if (indexB !== -1) return 1
            return 0
        })
    }, [recommendedIds, filter])

    const filteredTemplates = sortedTemplates.filter(t =>
        filter === 'all' ? true : t.category === filter
    )

    const handleSelect = (id: string) => {
        updateConfig({ selectedTemplateId: id })
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Choose Your Look</h1>
                    <p className="text-ink-muted">Select a template to frame your masterpiece.</p>
                </div>
                <div className="flex gap-2">
                    <Sheet open={isCustomizing} onOpenChange={setIsCustomizing}>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="gap-2">
                                <Settings2 className="w-4 h-4" /> Customize
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>Customize Template</SheetTitle>
                                <SheetDescription>
                                    Adjust the visual style of your blog post.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="space-y-6 pt-6">
                                <div className="space-y-2">
                                    <Label>Accent Color</Label>
                                    <div className="grid grid-cols-5 gap-2">
                                        {['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'].map(color => (
                                            <div
                                                key={color}
                                                className={cn(
                                                    "w-8 h-8 rounded-full cursor-pointer ring-offset-2 transition-all",
                                                    config.templateCustomization.accentColor === color ? "ring-2 ring-violet scale-110" : "hover:scale-105"
                                                )}
                                                style={{ backgroundColor: color }}
                                                onClick={() => updateConfig({
                                                    templateCustomization: { ...config.templateCustomization, accentColor: color }
                                                })}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Typography</Label>
                                    <RadioGroup
                                        value={config.templateCustomization.fontPairing}
                                        onValueChange={(v: string) => updateConfig({
                                            templateCustomization: { ...config.templateCustomization, fontPairing: v as 'sans' | 'serif' | 'mono' }
                                        })}
                                    >
                                        <div className="flex items-center space-x-2 p-3 border border-white/6 rounded-lg hover:bg-white/6">
                                            <RadioGroupItem value="sans" id="r1" />
                                            <Label htmlFor="r1" className="font-sans">Modern Sans</Label>
                                        </div>
                                        <div className="flex items-center space-x-2 p-3 border border-white/6 rounded-lg hover:bg-white/6">
                                            <RadioGroupItem value="serif" id="r2" />
                                            <Label htmlFor="r2" className="font-serif">Elegant Serif</Label>
                                        </div>
                                        <div className="flex items-center space-x-2 p-3 border border-white/6 rounded-lg hover:bg-white/6">
                                            <RadioGroupItem value="mono" id="r3" />
                                            <Label htmlFor="r3" className="font-mono">Tech Mono</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Button onClick={nextStep} size="lg" className="bg-linear-to-r from-violet to-teal gap-2">
                        Start Editing <Sparkles className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Recommended Templates - always visible */}
            {recommendedIds.length > 0 && !showAllTemplates && filter === 'all' && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-violet" />
                        <h2 className="text-sm font-bold text-ink">Recommended for your topic</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {BLOG_TEMPLATES
                            .filter(t => recommendedIds.slice(0, 3).includes(t.id))
                            .sort((a, b) => recommendedIds.indexOf(a.id) - recommendedIds.indexOf(b.id))
                            .map((template, idx) => {
                                const isSelected = config.selectedTemplateId === template.id
                                return (
                                    <motion.div
                                        key={template.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className={cn(
                                            "group relative rounded-xl border-2 transition-all duration-200 overflow-hidden bg-white/2 hover:shadow-lg",
                                            isSelected ? "border-violet ring-2 ring-violet/20" : "border-transparent hover:border-violet/50"
                                        )}
                                        onClick={() => handleSelect(template.id)}
                                    >
                                        {idx === 0 && (
                                            <div className="absolute top-0 left-0 right-0 z-10 bg-linear-to-r from-violet to-teal text-white text-[10px] font-bold text-center py-1 uppercase tracking-wider shadow-sm">
                                                Best Match
                                            </div>
                                        )}

                                        <div className={cn(
                                            "h-40 w-full bg-linear-to-br p-6 flex items-center justify-center relative",
                                            template.color,
                                            idx === 0 ? "mt-5" : ""
                                        )}>
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                                            <LayoutTemplate className="w-12 h-12 text-white opacity-80" />
                                            {isSelected && (
                                                <div className="absolute top-3 right-3 bg-violet text-white rounded-full p-1">
                                                    <Check className="w-4 h-4" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5 space-y-3">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-lg">{template.name}</h3>
                                                <Badge variant="secondary" className="capitalize text-xs">{template.category}</Badge>
                                            </div>
                                            <p className="text-sm text-ink-muted line-clamp-2 min-h-10">{template.description}</p>
                                            <div className="pt-4 flex gap-2">
                                                <Button variant={isSelected ? "default" : "outline"} className="w-full" onClick={(e) => { e.stopPropagation(); handleSelect(template.id) }}>
                                                    {isSelected ? "Selected" : "Select"}
                                                </Button>
                                                <Button variant="ghost" size="icon" className="shrink-0" title="Preview" onClick={(e) => { e.stopPropagation(); setPreviewTemplateId(template.id) }}>
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            })}
                    </div>

                    <Button
                        variant="outline"
                        className="w-full gap-2 mt-2"
                        onClick={() => setShowAllTemplates(true)}
                    >
                        <LayoutTemplate className="w-4 h-4" />
                        Browse all {BLOG_TEMPLATES.length} templates
                    </Button>
                </div>
            )}

            {/* Full Template Grid (expanded or non-default filter) */}
            {(showAllTemplates || filter !== 'all' || recommendedIds.length === 0) && (
                <>
                    {/* Filters */}
                    <Tabs defaultValue="all" className="w-full" onValueChange={(v: string) => setFilter(v as TemplateCategory | 'all')}>
                        <TabsList className="grid w-full md:w-auto grid-cols-5">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="modern">Modern</TabsTrigger>
                            <TabsTrigger value="minimalist">Minimalist</TabsTrigger>
                            <TabsTrigger value="developer">Developer</TabsTrigger>
                            <TabsTrigger value="classic">Classic</TabsTrigger>
                        </TabsList>
                    </Tabs>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTemplates.map((template) => {
                            const isSelected = config.selectedTemplateId === template.id
                            const isTopRecommended = recommendedIds[0] === template.id

                            return (
                                <motion.div
                                    key={template.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={cn(
                                        "group relative rounded-xl border-2 transition-all duration-200 overflow-hidden bg-white/2 hover:shadow-lg",
                                        isSelected ? "border-violet ring-2 ring-violet/20" : "border-transparent hover:border-violet/50"
                                    )}
                                    onClick={() => handleSelect(template.id)}
                                >
                                    {isTopRecommended && (
                                        <div className="absolute top-0 left-0 right-0 z-10 bg-linear-to-r from-violet to-teal text-white text-[10px] font-bold text-center py-1 uppercase tracking-wider shadow-sm">
                                            Best Match
                                        </div>
                                    )}

                                    <div className={cn(
                                        "h-40 w-full bg-linear-to-br p-6 flex items-center justify-center relative",
                                        template.color,
                                        isTopRecommended ? "mt-5" : ""
                                    )}>
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                                        <LayoutTemplate className="w-12 h-12 text-white opacity-80" />
                                        {isSelected && (
                                            <div className="absolute top-3 right-3 bg-violet text-white rounded-full p-1">
                                                <Check className="w-4 h-4" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-5 space-y-3">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-lg">{template.name}</h3>
                                            <Badge variant="secondary" className="capitalize text-xs">{template.category}</Badge>
                                        </div>
                                        <p className="text-sm text-ink-muted line-clamp-2 min-h-10">{template.description}</p>
                                        <div className="flex flex-wrap gap-1.5 pt-2">
                                            {template.tags.slice(0, 3).map(tag => (
                                                <div key={tag} className="text-[10px] px-2 py-0.5 bg-white/6 rounded-full">{tag}</div>
                                            ))}
                                        </div>
                                        <div className="pt-4 flex gap-2">
                                            <Button variant={isSelected ? "default" : "outline"} className="w-full" onClick={(e) => { e.stopPropagation(); handleSelect(template.id) }}>
                                                {isSelected ? "Selected" : "Select"}
                                            </Button>
                                            <Button variant="ghost" size="icon" className="shrink-0" title="Preview" onClick={(e) => { e.stopPropagation(); setPreviewTemplateId(template.id) }}>
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </>
            )}

            {/* Preview Modal */}
            {previewTemplateId && (
                <TemplatePreviewModal
                    isOpen={!!previewTemplateId}
                    onOpenChange={(open) => !open && setPreviewTemplateId(null)}
                    template={BLOG_TEMPLATES.find(t => t.id === previewTemplateId)!}
                    onSelect={() => {
                        updateConfig({ selectedTemplateId: previewTemplateId })
                        setPreviewTemplateId(null)
                    }}
                />
            )}
        </div>
    )
}
