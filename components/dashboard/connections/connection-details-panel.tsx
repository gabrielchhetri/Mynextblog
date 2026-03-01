"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    X, Settings, Clock, Check, RefreshCw,
    History, ExternalLink, AlertCircle, Loader2, Wifi
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { formatDistanceToNow, format } from "date-fns"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase-client"
import type { PublishHistory } from "@/lib/content-types"

interface ConnectionDetailsPanelProps {
    isOpen: boolean
    onClose: () => void
    connection: {
        id: string
        platform: string
        status: 'connected' | 'error' | 'syncing'
        lastSync?: string
        accountName?: string
    } | null
    platformInfo: {
        name: string
        description: string
        icon: React.ReactNode
        color: string
    } | null
    onDisconnect: () => void
    onTest: () => void
}

export function ConnectionDetailsPanel({
    isOpen,
    onClose,
    connection,
    platformInfo,
    onDisconnect,
    onTest
}: ConnectionDetailsPanelProps) {
    const [autoPublish, setAutoPublish] = useState(false)
    const [history, setHistory] = useState<PublishHistory[]>([])
    const [isLoadingHistory, setIsLoadingHistory] = useState(false)
    const supabase = createClient()

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        if (isOpen) {
            document.addEventListener('keydown', handleEscape)
            return () => document.removeEventListener('keydown', handleEscape)
        }
    }, [isOpen, onClose])

    // Fetch real publish history when panel opens
    useEffect(() => {
        if (!isOpen || !connection) return

        const fetchHistory = async () => {
            setIsLoadingHistory(true)
            const { data, error } = await supabase
                .from('publish_history')
                .select(`
                    *,
                    drafts!inner(title, user_id)
                `)
                .eq('platform', connection.platform)
                .order('published_at', { ascending: false })
                .limit(10)

            if (!error && data) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                setHistory(data as any)
            }
            setIsLoadingHistory(false)
        }

        fetchHistory()
    }, [isOpen, connection])

    if (!connection || !platformInfo) return null

    const successCount = history.filter(h => h.status === 'success').length

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 z-40"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-background border-l border-border shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                            <div className="flex items-center gap-4">
                                <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-white shadow-lg ${platformInfo.color}`}>
                                    {platformInfo.icon}
                                </div>
                                <div>
                                    <h2 className="text-lg font-black tracking-tight">{platformInfo.name}</h2>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                                            {connection.accountName || 'Connected'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-xl">
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        {/* Content */}
                        <ScrollArea className="flex-1">
                            <div className="p-6 space-y-6">

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-4 rounded-2xl bg-muted border border-muted/50">
                                        <div className="flex items-center gap-2 text-muted-foreground/60 mb-2">
                                            <Check className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-bold uppercase tracking-wider">Posts Published</span>
                                        </div>
                                        <p className="text-3xl font-black tracking-tight">{successCount}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-muted border border-muted/50">
                                        <div className="flex items-center gap-2 text-muted-foreground/60 mb-2">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-bold uppercase tracking-wider">Last Activity</span>
                                        </div>
                                        <p className="text-sm font-bold">
                                            {connection.lastSync
                                                ? formatDistanceToNow(new Date(connection.lastSync), { addSuffix: true })
                                                : 'Never'}
                                        </p>
                                    </div>
                                </div>

                                <Separator />

                                {/* Automation */}
                                <div className="space-y-3">
                                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                        <Settings className="w-3.5 h-3.5" />
                                        Automation
                                    </h3>
                                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted border border-muted/50">
                                        <div>
                                            <Label className="font-bold text-sm">Auto-publish on schedule</Label>
                                            <p className="text-[10px] text-muted-foreground mt-0.5">
                                                Automatically push drafts when ready
                                            </p>
                                        </div>
                                        <Switch
                                            checked={autoPublish}
                                            onCheckedChange={setAutoPublish}
                                            className="data-[state=checked]:bg-emerald-500"
                                        />
                                    </div>
                                </div>

                                <Separator />

                                {/* Publish History */}
                                <div className="space-y-3">
                                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                                        <History className="w-3.5 h-3.5" />
                                        Publish History
                                    </h3>

                                    {isLoadingHistory ? (
                                        <div className="flex items-center justify-center py-8">
                                            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                                        </div>
                                    ) : history.length === 0 ? (
                                        <div className="p-6 rounded-2xl bg-muted border border-muted/50 text-center">
                                            <History className="w-8 h-8 mx-auto text-muted-foreground/30 mb-2" />
                                            <p className="text-xs font-bold text-muted-foreground">No publish history yet</p>
                                            <p className="text-[10px] text-muted-foreground/60 mt-1">
                                                Posts published through this connection will appear here
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            {history.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center gap-4 p-3 rounded-xl bg-muted border border-muted/50 group hover:border-border transition-colors"
                                                >
                                                    <div className={cn(
                                                        "w-1 h-8 rounded-full shrink-0",
                                                        item.status === 'success' ? 'bg-emerald-500' : 'bg-red-500'
                                                    )} />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs font-bold truncate">
                                                            {(item as { drafts?: { title?: string } }).drafts?.title || 'Untitled Post'}
                                                        </p>
                                                        <p className="text-[10px] text-muted-foreground/60 font-medium mt-0.5">
                                                            {item.status === 'success' ? 'Published' : 'Failed'} • {format(new Date(item.published_at), 'MMM d, h:mm a')}
                                                        </p>
                                                    </div>
                                                    {item.status === 'success' && item.published_url && (
                                                        <a
                                                            href={item.published_url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={(e) => e.stopPropagation()}
                                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground hover:text-primary transition-colors" />
                                                        </a>
                                                    )}
                                                    {item.status === 'failed' && (
                                                        <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </ScrollArea>

                        {/* Footer */}
                        <div className="border-t border-border p-5 flex items-center gap-3">
                            <Button
                                variant="outline"
                                className="flex-1 h-11 rounded-xl text-xs font-bold"
                                onClick={onTest}
                            >
                                <Wifi className="w-4 h-4 mr-2" />
                                Test Health
                            </Button>
                            <Button
                                className="flex-1 h-11 rounded-xl text-xs font-bold bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 shadow-none"
                                onClick={onDisconnect}
                            >
                                Disconnect
                            </Button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
