"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Trash2, RefreshCw, Check, AlertCircle, Clock, ExternalLink, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatDistanceToNow } from "date-fns"

export interface ConnectionCardProps {
    platform: {
        name: string
        description: string
        icon: React.ReactNode
        category: 'cms' | 'social' | 'analytics' | 'automation'
        color: string
    }
    connection?: {
        id: string
        status: 'connected' | 'error' | 'syncing'
        lastSync?: string
        accountName?: string
    }
    onConnect: () => void
    onDisconnect: () => void
    onConfigure: () => void
    onTest?: () => void
    onClick?: () => void
}

const statusConfig = {
    connected: {
        color: 'bg-green-500',
        label: 'Connected',
        badgeClass: 'bg-green-500/10 text-green-600 border-green-500/20',
    },
    error: {
        color: 'bg-red-500',
        label: 'Connection Error',
        badgeClass: 'bg-red-500/10 text-red-600 border-red-500/20',
    },
    syncing: {
        color: 'bg-yellow-500',
        label: 'Syncing...',
        badgeClass: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    },
}

export function ConnectionCard({
    platform,
    connection,
    onConnect,
    onDisconnect,
    onConfigure,
    onTest,
    onClick
}: ConnectionCardProps) {
    const isConnected = !!connection
    const status = connection?.status || 'connected'
    const config = statusConfig[status]

    return (
        <Card
            className={cn(
                "flex flex-col transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/[0.04] cursor-pointer group rounded-2xl border-muted/30 bg-card relative overflow-hidden hover:-translate-y-1",
                isConnected && "ring-1 ring-emerald-500/20"
            )}
            onClick={onClick}
        >
            <CardHeader className="pb-3 relative z-10">
                <div className="flex items-start justify-between">
                    {/* Platform Icon */}
                    <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-xl transition-transform duration-500 group-hover:scale-110",
                        platform.color
                    )}>
                        {platform.icon}
                    </div>

                    {/* Status Badge */}
                    {isConnected && (
                        <div className="flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
                            <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse bg-emerald-500")} />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                                {config.label}
                            </span>
                        </div>
                    )}
                </div>

                <CardTitle className="mt-6 text-xl font-bold tracking-tight group-hover:text-primary transition-colors text-foreground">
                    {platform.name}
                </CardTitle>
                <CardDescription className="line-clamp-2 text-xs font-medium leading-relaxed mt-1">
                    {platform.description}
                </CardDescription>
            </CardHeader>

            {/* Connected Stats */}
            {isConnected && (
                <CardContent className="pb-3 pt-0 relative z-10">
                    <div className="flex flex-col gap-2 p-3 bg-muted rounded-xl border border-muted-foreground/5">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-tighter">
                            <span className="text-muted-foreground/60 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {connection.lastSync
                                    ? formatDistanceToNow(new Date(connection.lastSync), { addSuffix: true })
                                    : 'Never synced'}
                            </span>
                            <span className="text-emerald-500 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                Active
                            </span>
                        </div>
                        {connection.accountName && (
                            <p className="text-[10px] text-muted-foreground/80 font-medium truncate">
                                {connection.accountName}
                            </p>
                        )}
                    </div>
                </CardContent>
            )}

            <CardFooter className="mt-auto pt-4 gap-2 relative z-10">
                {isConnected ? (
                    <>
                        <Button
                            variant="secondary"
                            size="sm"
                            className="flex-1 rounded-xl h-9 text-xs font-bold"
                            onClick={(e) => { e.stopPropagation(); onConfigure(); }}
                        >
                            <Settings className="w-3.5 h-3.5 mr-2" />
                            Configure
                        </Button>
                        <div className="flex items-center gap-1">
                            {onTest && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-9 w-9 rounded-xl hover:bg-muted/50"
                                    onClick={(e) => { e.stopPropagation(); onTest(); }}
                                >
                                    <RefreshCw className="w-4 h-4" />
                                </Button>
                            )}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-500/10"
                                onClick={(e) => { e.stopPropagation(); onDisconnect(); }}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </>
                ) : (
                    <Button
                        className="w-full h-10 rounded-xl font-bold text-xs"
                        onClick={(e) => { e.stopPropagation(); onConnect(); }}
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Connect Platform
                    </Button>
                )}
            </CardFooter>

            {/* Subtle Gradient Glow */}
            <div className={cn(
                "absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-10",
                platform.color
            )} />
        </Card >
    )
}
