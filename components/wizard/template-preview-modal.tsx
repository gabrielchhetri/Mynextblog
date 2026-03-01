"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { BlogTemplate } from "@/lib/templates/registry"
import { Check, Monitor, Smartphone, Tablet } from "lucide-react"
import { cn } from "@/lib/utils"

interface TemplatePreviewModalProps {
    template: BlogTemplate
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    onSelect: () => void
}

export function TemplatePreviewModal({ template, isOpen, onOpenChange, onSelect }: TemplatePreviewModalProps) {
    const [viewMode, setViewMode] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop')

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-[95vw] h-[90vh] flex flex-col p-0 gap-0 overflow-hidden bg-background">
                <DialogHeader className="sr-only">
                    <DialogTitle>Template Preview: {template.name}</DialogTitle>
                    <DialogDescription>{template.description}</DialogDescription>
                </DialogHeader>
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                {template.name}
                                <span className={cn(
                                    "text-[10px] px-2 py-0.5 rounded-full capitalize text-white",
                                    template.category === 'modern' ? "bg-purple-500" :
                                        template.category === 'classic' ? "bg-amber-600" : "bg-blue-500"
                                )}>
                                    {template.category}
                                </span>
                            </h2>
                            <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Device Toggles */}
                        <div className="flex bg-muted/50 p-1 rounded-lg border hidden md:flex">
                            <Button
                                variant={viewMode === 'desktop' ? 'secondary' : 'ghost'}
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => setViewMode('desktop')}
                            >
                                <Monitor className="w-4 h-4" />
                            </Button>
                            <Button
                                variant={viewMode === 'tablet' ? 'secondary' : 'ghost'}
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => setViewMode('tablet')}
                            >
                                <Tablet className="w-4 h-4" />
                            </Button>
                            <Button
                                variant={viewMode === 'mobile' ? 'secondary' : 'ghost'}
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => setViewMode('mobile')}
                            >
                                <Smartphone className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                            <Button onClick={() => {
                                onSelect()
                                onOpenChange(false)
                            }} className="gap-2">
                                Select Template <Check className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Preview Frame */}
                <div className="flex-1 bg-muted/20 relative w-full overflow-hidden flex items-center justify-center p-8">
                    <div
                        className={cn(
                            "bg-background shadow-2xl transition-all duration-300 overflow-hidden rounded-md border",
                            viewMode === 'desktop' && "w-full h-full max-w-6xl",
                            viewMode === 'tablet' && "w-[768px] h-[90%] aspect-[3/4]",
                            viewMode === 'mobile' && "w-[375px] h-[90%] aspect-[9/19]"
                        )}
                    >
                        {/* Simulated Iframe Content */}
                        <div className="w-full h-full overflow-y-auto p-12">
                            {/* Mock Content based on Template ID would go here. For now, a generic structure */}
                            <div className={cn(
                                "prose prose-lg dark:prose-invert max-w-none space-y-8",
                                template.id === 'aurora' && "font-serif",
                                template.id === 'velocity' && "font-mono",
                            )}>
                                <div className={cn(
                                    "w-full h-[400px] rounded-xl flex items-center justify-center text-4xl font-bold text-white mb-8",
                                    "bg-gradient-to-br",
                                    template.color
                                )}>
                                    Hero Image
                                </div>
                                <h1 className="text-5xl font-extrabold mb-4">The Future of AI in 2026</h1>
                                <div className="flex gap-4 text-sm text-muted-foreground not-prose mb-8">
                                    <span>By Gabriel A.</span>
                                    <span>•</span>
                                    <span>5 min read</span>
                                    <span>•</span>
                                    <span>{new Date().toLocaleDateString()}</span>
                                </div>
                                <p className="lead text-2xl text-muted-foreground">
                                    This is a preview of the <strong>{template.name}</strong> template. It features {template.features[0].toLowerCase()} and {template.features[1].toLowerCase()}.
                                </p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                                <blockquote>
                                    &quot;This template is designed for {template.useCases[0].toLowerCase()} and provides a clean, reading-first experience.&quot;
                                </blockquote>
                                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
