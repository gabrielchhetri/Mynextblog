"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BLOG_TEMPLATES, type BlogTemplate } from "@/lib/blog-templates"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface TemplateSelectorProps {
    onSelect: (template: BlogTemplate) => void
    selectedTemplate?: BlogTemplate
}

export function TemplateSelector({ onSelect, selectedTemplate }: TemplateSelectorProps) {
    const [expandedId, setExpandedId] = useState<string | null>(null)

    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-lg font-black mb-2">Choose Your Blog Structure</h3>
                <p className="text-sm text-muted-foreground">
                    Select a template that best fits your content type. Each template has a proven structure for maximum engagement.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {BLOG_TEMPLATES.map((template) => {
                    const Icon = template.icon
                    const isSelected = selectedTemplate?.id === template.id
                    const isExpanded = expandedId === template.id

                    return (
                        <Card
                            key={template.id}
                            className={`p-6 cursor-pointer transition-all border-2 ${isSelected
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/50'
                                }`}
                            onClick={() => onSelect(template)}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? 'bg-primary text-white' : 'bg-muted'
                                    }`}>
                                    <Icon className="h-6 w-6" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-black">{template.name}</h4>
                                        {isSelected && (
                                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                        )}
                                    </div>

                                    <p className="text-sm text-muted-foreground mb-3">
                                        {template.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-3">
                                        <Badge variant="secondary" className="text-xs">
                                            {template.tone}
                                        </Badge>
                                        <Badge variant="secondary" className="text-xs">
                                            {template.idealLength}
                                        </Badge>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setExpandedId(isExpanded ? null : template.id)
                                        }}
                                        className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                                    >
                                        View Structure
                                        <ChevronRight className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                    </button>
                                </div>
                            </div>

                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden mt-4 pt-4 border-t"
                                    >
                                        <div className="space-y-3 text-sm">
                                            <div>
                                                <p className="font-bold mb-1">Introduction:</p>
                                                <p className="text-muted-foreground text-xs">
                                                    {template.structure.introduction}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="font-bold mb-2">Sections:</p>
                                                <ul className="space-y-2">
                                                    {template.structure.sections.map((section, i) => (
                                                        <li key={i} className="text-xs">
                                                            <span className="font-bold">{i + 1}. {section.title}</span>
                                                            <span className="text-muted-foreground ml-2">({section.contentType})</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div>
                                                <p className="font-bold mb-1">Best for:</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {template.bestFor.map((use, i) => (
                                                        <Badge key={i} variant="outline" className="text-xs">
                                                            {use}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <p className="font-bold mb-1">Example topics:</p>
                                                <ul className="text-xs text-muted-foreground space-y-1">
                                                    {template.exampleTopics.slice(0, 2).map((example, i) => (
                                                        <li key={i}>• {example}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Card>
                    )
                })}
            </div>

            {selectedTemplate && (
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                    <p className="text-sm">
                        <strong>Selected:</strong> {selectedTemplate.name} - {selectedTemplate.description}
                    </p>
                </div>
            )}
        </div>
    )
}
