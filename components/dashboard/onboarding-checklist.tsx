"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    CheckCircle2,
    Circle,
    User,
    Link,
    FileText,
    Mic,
    Calendar,
    ChevronDown,
    ChevronUp,
    Sparkles,
    X
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface ChecklistItem {
    id: string
    title: string
    description: string
    icon: React.ElementType
    completed: boolean
    href?: string
}

interface OnboardingChecklistProps {
    items?: ChecklistItem[]
    onDismiss?: () => void
}

const defaultItems: ChecklistItem[] = [
    {
        id: "profile",
        title: "Complete your profile",
        description: "Add your name and profile picture",
        icon: User,
        completed: true,
        href: "/dashboard/settings",
    },
    {
        id: "connect",
        title: "Connect your first platform",
        description: "Link WordPress, Medium, or another CMS",
        icon: Link,
        completed: false,
        href: "/dashboard/connections",
    },
    {
        id: "create",
        title: "Create your first post",
        description: "Generate AI-powered content",
        icon: FileText,
        completed: false,
        href: "/dashboard/generate",
    },
    {
        id: "voice",
        title: "Set up your brand voice",
        description: "Train AI to match your writing style",
        icon: Mic,
        completed: false,
        href: "/dashboard/settings?tab=voice",
    },
    {
        id: "schedule",
        title: "Schedule your first post",
        description: "Plan content in your calendar",
        icon: Calendar,
        completed: false,
        href: "/dashboard/calendar",
    },
]

export function OnboardingChecklist({
    items = defaultItems,
    onDismiss
}: OnboardingChecklistProps) {
    const [isExpanded, setIsExpanded] = useState(true)
    const [isVisible, setIsVisible] = useState(true)

    const completedCount = items.filter(item => item.completed).length
    const progress = (completedCount / items.length) * 100
    const allComplete = completedCount === items.length

    if (!isVisible || allComplete) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.3 }}
            >
                <Card className="border-2 border-dashed border-primary/30 bg-linear-to-br from-primary/5 to-transparent backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Sparkles className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <CardTitle className="text-sm font-black uppercase tracking-widest text-primary">Getting Started</CardTitle>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                                        {completedCount} of {items.length} steps completed
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsExpanded(!isExpanded)}
                                >
                                    {isExpanded ? (
                                        <ChevronUp className="w-4 h-4" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4" />
                                    )}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setIsVisible(false)}
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Progress bar */}
                        <div className="mt-3">
                            <Progress value={progress} className="h-2" />
                        </div>
                    </CardHeader>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <CardContent className="pt-4">
                                    <div className="space-y-2">
                                        {items.map((item, index) => {
                                            const Icon = item.icon
                                            return (
                                                <motion.a
                                                    key={item.id}
                                                    href={item.href}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.1 * index }}
                                                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${item.completed
                                                        ? 'bg-green-500/10 border border-green-500/20'
                                                        : 'bg-muted/30 hover:bg-muted/50 border border-transparent'
                                                        }`}
                                                >
                                                    {/* Status icon */}
                                                    {item.completed ? (
                                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                                    ) : (
                                                        <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
                                                    )}

                                                    {/* Icon */}
                                                    <div className={`p-2 rounded-lg ${item.completed ? 'bg-green-500/20' : 'bg-muted'
                                                        }`}>
                                                        <Icon className={`w-4 h-4 ${item.completed ? 'text-green-600' : 'text-muted-foreground'
                                                            }`} />
                                                    </div>

                                                    {/* Text */}
                                                    <div className="flex-1 min-w-0">
                                                        <p className={`font-black tracking-tightest text-sm ${item.completed ? 'line-through text-muted-foreground/50' : ''
                                                            }`}>
                                                            {item.title}
                                                        </p>
                                                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 truncate mt-0.5">
                                                            {item.description}
                                                        </p>
                                                    </div>

                                                    {/* Action */}
                                                    {!item.completed && (
                                                        <Button variant="outline" size="sm" className="shrink-0">
                                                            Start
                                                        </Button>
                                                    )}
                                                </motion.a>
                                            )
                                        })}
                                    </div>
                                </CardContent>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>
            </motion.div>
        </AnimatePresence>
    )
}
