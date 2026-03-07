"use client"

import * as React from "react"
import { Search, Star, Hexagon, Layout, Plus, GripVertical } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card"

import { BLOG_TEMPLATES, BlogTemplate } from "@/lib/templates/registry"

const TEMPLATES = BLOG_TEMPLATES.map(t => ({
    id: t.id,
    title: t.name,
    description: t.description,
    category: t.category,
    isFavorite: false // Default to false
}))

interface TemplateSidebarProps {
    isOpen: boolean
    onInsertTemplate: (templateId: string) => void
}

export function TemplateSidebar({ isOpen, onInsertTemplate }: TemplateSidebarProps) {
    const [search, setSearch] = React.useState("")

    const filteredTemplates = TEMPLATES.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
    )

    if (!isOpen) return null

    return (
        <div className="w-75 border-r border-white/6 bg-white/3 backdrop-blur-xl flex flex-col h-full animate-in slide-in-from-left duration-300">
            <div className="p-4 border-b border-white/6 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold flex items-center gap-2">
                        <Layout className="w-4 h-4" /> Templates
                    </h2>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>
                <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search templates..."
                        className="pl-8"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <Tabs defaultValue="all" className="flex-1 flex flex-col">
                <div className="px-4 pt-2">
                    <TabsList className="w-full">
                        <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
                        <TabsTrigger value="favorites" className="flex-1">Favorites</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="all" className="flex-1 p-4 pt-2 m-0 min-h-0">
                    <ScrollArea className="h-[calc(100vh-220px)] pr-4">
                        <div className="space-y-3">
                            {filteredTemplates.map(template => (
                                <TemplateItem key={template.id} template={template} onInsert={() => onInsertTemplate(template.id)} />
                            ))}
                        </div>
                    </ScrollArea>
                </TabsContent>

                <TabsContent value="favorites" className="flex-1 p-4 pt-2 m-0 min-h-0">
                    <ScrollArea className="h-[calc(100vh-220px)] pr-4">
                        <div className="space-y-3">
                            {filteredTemplates.filter(t => t.isFavorite).map(template => (
                                <TemplateItem key={template.id} template={template} onInsert={() => onInsertTemplate(template.id)} />
                            ))}
                            {filteredTemplates.filter(t => t.isFavorite).length === 0 && (
                                <div className="text-center text-muted-foreground py-8 text-sm">
                                    No favorites yet.
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </TabsContent>
            </Tabs>
        </div>
    )
}

interface LocalTemplate {
    id: string
    title: string
    description: string
    category: string
    isFavorite?: boolean
}

function TemplateItem({ template, onInsert }: { template: LocalTemplate, onInsert: () => void }) {
    return (
        <HoverCard openDelay={200}>
            <HoverCardTrigger asChild>
                <Card
                    className="p-3 cursor-pointer hover:border-primary/50 transition-colors group relative"
                    onClick={onInsert}
                >
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <div className="font-medium text-sm flex items-center gap-2">
                                {template.title}
                            </div>
                            <div className="text-xs text-muted-foreground line-clamp-2">
                                {template.description}
                            </div>
                        </div>
                        {template.isFavorite && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
                    </div>
                </Card>
            </HoverCardTrigger>
            <HoverCardContent side="right" align="start" className="w-70">
                <div className="space-y-2">
                    <h4 className="font-semibold text-sm">{template.title}</h4>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                        <Badge variant="secondary" className="text-[10px]">{template.category}</Badge>
                    </div>
                    <div className="pt-2 border-t mt-2">
                        <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Structure</div>
                        <div className="space-y-1">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-1.5 bg-white/8 rounded w-full" />
                            ))}
                            <div className="h-1.5 bg-white/8 rounded w-3/4" />
                        </div>
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
    )
}

import { Badge } from "@/components/ui/badge"
