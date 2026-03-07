"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, Target, Layout, Monitor, Tablet, Smartphone, Globe, Share2, MoreHorizontal } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { STATUS_CONFIG } from "@/lib/content-types"

interface ToolbarProps {
    title?: string
    status?: string
    isSaving?: boolean
    onPublish: () => void
    onToggleSeo?: () => void
    onToggleTemplates?: () => void
    onSetDeviceWidth?: (width: 'desktop' | 'tablet' | 'mobile') => void
    deviceWidth?: 'desktop' | 'tablet' | 'mobile'
}

export function EditorToolbar({
    title = "Untitled Post",
    status = "draft",
    isSaving,
    onPublish,
    onToggleSeo,
    onToggleTemplates,
    onSetDeviceWidth,
    deviceWidth = 'desktop'
}: ToolbarProps) {
    const statusConfig = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.draft

    return (
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/6 bg-background/80 backdrop-blur-xl z-20 sticky top-0">
            <div className="flex items-center gap-6 overflow-hidden">
                <Link
                    href="/dashboard"
                    className="flex items-center text-sm font-bold text-muted-foreground hover:text-foreground transition-all hover:-translate-x-1"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Exit
                </Link>

                <div className="h-6 w-px bg-white/6" />

                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 whitespace-nowrap">Review:</span>
                        <h1 className="text-sm font-black tracking-tightest truncate max-w-75">{title}</h1>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                        <motion.div
                            animate={statusConfig.label === 'Optimizing' || statusConfig.label === 'Writing' ? {
                                opacity: [1, 0.6, 1],
                                scale: [1, 1.02, 1]
                            } : {}}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <Badge
                                variant="secondary"
                                className={cn(
                                    "text-[9px] font-black uppercase tracking-widest px-1.5 py-0 border-black/5",
                                    statusConfig.bgColor,
                                    statusConfig.textColor,
                                    (statusConfig.label === 'Optimizing' || statusConfig.label === 'Writing') && "shadow-[0_0_10px_rgba(var(--primary),0.3)]"
                                )}
                            >
                                {statusConfig.label}
                            </Badge>
                        </motion.div>
                        <span className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-tighter">Last saved 2m ago</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Device Toggles */}
                {onSetDeviceWidth && (
                    <div className="relative z-10 p-8 md:p-12 bg-white/3 backdrop-blur-xl rounded-3xl border border-white/6 shadow-2xl overflow-hidden">
                        <Button
                            variant={deviceWidth === 'desktop' ? 'secondary' : 'ghost'}
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={() => onSetDeviceWidth('desktop')}
                        >
                            <Monitor className="w-4 h-4" />
                        </Button>
                        <Button
                            variant={deviceWidth === 'tablet' ? 'secondary' : 'ghost'}
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={() => onSetDeviceWidth('tablet')}
                        >
                            <Tablet className="w-4 h-4" />
                        </Button>
                        <Button
                            variant={deviceWidth === 'mobile' ? 'secondary' : 'ghost'}
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={() => onSetDeviceWidth('mobile')}
                        >
                            <Smartphone className="w-4 h-4" />
                        </Button>
                    </div>
                )}

                <div className="flex items-center gap-2">
                    {onToggleTemplates && (
                        <Button variant="ghost" size="sm" onClick={onToggleTemplates} className="h-9 px-3 rounded-xl font-bold text-xs">
                            <Layout className="w-4 h-4 mr-2" />
                            <span className="max-sm:hidden">Templates</span>
                        </Button>
                    )}

                    {onToggleSeo && (
                        <Button variant="ghost" size="sm" onClick={onToggleSeo} className="h-9 px-3 rounded-xl font-bold text-xs">
                            <Target className="w-4 h-4 mr-2" />
                            <span className="max-sm:hidden">SEO</span>
                        </Button>
                    )}

                    <div className="h-6 w-px bg-white/6 mx-2" />

                    <Button onClick={onPublish} size="sm" className="h-9 px-5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20">
                        <Globe className="w-3.5 h-3.5 mr-2" />
                        Publish
                    </Button>
                </div>
            </div>
        </div>
    )
}
