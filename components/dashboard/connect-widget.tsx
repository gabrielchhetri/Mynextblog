"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Plug, Wifi, WifiOff, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-client"
import { motion } from "framer-motion"

interface Connection {
    id: string
    platform: string
    site_url: string
    display_name: string
    status: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    credentials: Record<string, any>
}

const PLATFORM_CONFIG: Record<string, {
    label: string
    icon: string
    color: string
    bg: string
}> = {
    wordpress: {
        label: "WordPress",
        icon: "W",
        color: "text-blue-600",
        bg: "bg-blue-500"
    },
    ghost: {
        label: "Ghost",
        icon: "G",
        color: "text-zinc-700",
        bg: "bg-zinc-800"
    },
    medium: {
        label: "Medium",
        icon: "M",
        color: "text-black",
        bg: "bg-black"
    },
    webflow: {
        label: "Webflow",
        icon: "W",
        color: "text-blue-500",
        bg: "bg-blue-600"
    },
    shopify: {
        label: "Shopify",
        icon: "S",
        color: "text-green-600",
        bg: "bg-green-600"
    },
    default: {
        label: "Unknown",
        icon: "?",
        color: "text-ink-muted",
        bg: "bg-border"
    }
}

export function ConnectWidget() {
    const router = useRouter()
    const [connections, setConnections] = useState<Connection[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        const fetchConnections = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data, error } = await supabase
                .from('connections')
                .select('id, platform, site_url, display_name, status, credentials')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(3)

            if (!error && data) setConnections(data)
            setIsLoading(false)
        }
        fetchConnections()
    }, [supabase])

    const getPlatformConfig = (platform: string) =>
        PLATFORM_CONFIG[platform?.toLowerCase()] || PLATFORM_CONFIG.default

    return (
        <Card className="border-border bg-surface shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="text-sm font-display font-black text-ink">Connections</h3>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-ink-muted hover:text-primary transition-colors"
                    onClick={() => router.push('/dashboard/connections')}
                >
                    <Plus className="h-4 w-4" />
                </Button>
            </div>

            <CardContent className="p-4 space-y-2">
                {isLoading ? (
                    [1, 2].map(i => (
                        <div key={i} className="flex items-center gap-3 p-2 animate-pulse">
                            <div className="h-9 w-9 rounded-xl bg-border shrink-0" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 bg-border rounded w-28" />
                                <div className="h-2.5 bg-border rounded w-20" />
                            </div>
                            <div className="h-5 w-12 bg-border rounded-full" />
                        </div>
                    ))
                ) : connections.length === 0 ? (
                    // Empty state
                    <div className="py-8 text-center space-y-4">
                        <div className="relative mx-auto w-fit">
                            <div className="h-14 w-14 rounded-2xl bg-bg border-2 border-dashed border-border flex items-center justify-center mx-auto">
                                <Plug className="h-6 w-6 text-ink-muted" />
                            </div>
                            <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                                <Plus className="h-3 w-3 text-white" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-xs font-black text-ink">No connections yet</p>
                            <p className="text-[11px] text-ink-muted leading-relaxed max-w-[180px] mx-auto">
                                Connect WordPress, Ghost, or Medium to auto-publish posts
                            </p>
                        </div>
                        <Button
                            size="sm"
                            className="h-8 text-[11px] font-bold shadow-lg shadow-primary/20 gap-1.5"
                            style={{ background: '#E8321A' }}
                            onClick={() => router.push('/dashboard/connections')}
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Add Connection
                        </Button>
                    </div>
                ) : (
                    <>
                        {connections.map((conn, i) => {
                            const config = getPlatformConfig(conn.platform)
                            const isActive = conn.status === 'active'
                            const displayUrl = conn.site_url?.replace(/https?:\/\//, '').replace(/\/$/, '') || conn.display_name || conn.platform

                            return (
                                <motion.div
                                    key={conn.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => router.push('/dashboard/connections')}
                                    className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer group hover:bg-bg border border-transparent hover:border-border transition-all"
                                >
                                    {/* Platform Icon */}
                                    <div className={`h-9 w-9 rounded-xl flex items-center justify-center text-[12px] font-black text-white shrink-0 shadow-sm ${config.bg}`}>
                                        {config.icon}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-bold text-ink truncate">
                                            {displayUrl}
                                        </p>
                                        <p className="text-[10px] text-ink-muted font-medium capitalize">
                                            {config.label}
                                        </p>
                                    </div>

                                    {/* Status */}
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <div className={`flex items-center gap-1 text-[9px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${isActive
                                                ? 'text-teal bg-teal/10 border border-teal/20'
                                                : 'text-ink-muted bg-bg border border-border'
                                            }`}>
                                            {isActive
                                                ? <Wifi className="h-2.5 w-2.5" />
                                                : <WifiOff className="h-2.5 w-2.5" />
                                            }
                                            {isActive ? 'Live' : 'Off'}
                                        </div>
                                        <ExternalLink className="h-3 w-3 text-ink-faint opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </motion.div>
                            )
                        })}

                        {/* Add more */}
                        <button
                            onClick={() => router.push('/dashboard/connections')}
                            className="w-full flex items-center gap-2 p-2.5 rounded-xl border border-dashed border-border text-ink-muted hover:border-primary/30 hover:text-primary transition-all text-[11px] font-bold mt-1"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            Add Connection
                        </button>
                    </>
                )}
            </CardContent>
        </Card>
    )
}
