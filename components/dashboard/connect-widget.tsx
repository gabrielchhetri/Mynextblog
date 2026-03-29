"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Plug, Wifi, WifiOff, ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const supabase = useMemo(() => createClient(), [])

    useEffect(() => {
        const fetchConnections = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                setIsLoading(false)
                return
            }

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
        <Card className="overflow-hidden border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
                <h3 className="text-sm font-display font-bold text-ink">Connections</h3>
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Add connection"
                    className="h-8 w-8 text-ink-muted hover:text-violet transition-colors"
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
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-dashed border-border bg-surface-2">
                                <Plug className="h-6 w-6 text-ink-muted" />
                            </div>
                            <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-violet shadow-violet">
                                <Plus className="h-3 w-3 text-white" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-xs font-black text-ink">No connections yet</p>
                            <p className="text-[11px] text-ink-muted leading-relaxed max-w-45 mx-auto">
                                Connect WordPress, Ghost, or Medium to auto-publish posts
                            </p>
                        </div>
                        <Button
                            size="sm"
                            className="h-8 gap-1.5 bg-ink text-[11px] font-bold text-white shadow transition-all hover:bg-ink/90 dark-btn"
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
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault()
                                            router.push('/dashboard/connections')
                                        }
                                    }}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => router.push('/dashboard/connections')}
                                    className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all hover:border-border hover:bg-surface-2 cursor-pointer"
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
                                        <div className={`flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${isActive
                                                ? 'text-teal bg-teal/10 border border-teal/15'
                                                : 'text-ink-muted bg-surface-2 border border-border'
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
                            className="mt-1 flex w-full items-center gap-2 rounded-xl border border-dashed border-border p-2.5 text-[11px] font-bold text-ink-muted transition-all hover:border-violet/30 hover:text-violet"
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
