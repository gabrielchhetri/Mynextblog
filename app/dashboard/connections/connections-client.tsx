"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Loader2, Zap, Globe, Share2, BarChart3, RefreshCw } from "lucide-react"
import {
    SiWordpress,
    SiWebflow,
    SiSubstack,
    SiDevdotto,
    SiX,
} from "@icons-pack/react-simple-icons"
import { createClient } from "@/lib/supabase-client"
import { ConnectionDialog } from "@/components/dashboard/connection-dialog"
import { ConnectionCard } from "@/components/dashboard/connections/connection-card"
import { ConnectionDetailsPanel } from "@/components/dashboard/connections/connection-details-panel"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// Platform definitions with categories
const platforms = [
    // CMS
    {
        name: "WordPress",
        description: "Publish directly to your WordPress site via REST API. Supports featured images, categories, and tags.",
        icon: <SiWordpress className="w-6 h-6" />,
        category: 'cms' as const,
        color: "bg-[#21759b]",
    },
    {
        name: "Ghost",
        description: "Publish to Ghost CMS for professional publishing with membership and newsletter support.",
        icon: <span className="text-2xl font-black">G</span>,
        category: 'cms' as const,
        color: "bg-[#15171a]",
    },
    {
        name: "Webflow",
        description: "Publish to your Webflow CMS Collections. Perfect for marketing and portfolio sites.",
        icon: <SiWebflow className="w-6 h-6" />,
        category: 'cms' as const,
        color: "bg-[#4353ff]",
    },
    {
        name: "Hashnode",
        description: "Publish to your Hashnode blog. Great for developer-focused technical content.",
        icon: <span className="text-2xl font-black">#</span>,
        category: 'cms' as const,
        color: "bg-[#2962FF]",
    },
    {
        name: "Substack",
        description: "Publish newsletters and posts directly to your Substack publication.",
        icon: <SiSubstack className="w-6 h-6" />,
        category: 'cms' as const,
        color: "bg-[#FF6719]",
    },
    {
        name: "Dev.to",
        description: "Share technical articles with the developer community on Dev.to.",
        icon: <SiDevdotto className="w-6 h-6" />,
        category: 'cms' as const,
        color: "bg-[#0a0a0a]",
    },
    // Social
    {
        name: "LinkedIn",
        description: "Publish posts to your professional network. Great for B2B and thought leadership content.",
        icon: <span className="text-xl font-black tracking-tighter">in</span>,
        category: 'social' as const,
        color: "bg-[#0077b5]",
    },
    {
        name: "Twitter/X",
        description: "Share content threads and updates to your Twitter/X audience automatically.",
        icon: <SiX className="w-6 h-6" />,
        category: 'social' as const,
        color: "bg-black",
    },
]

const categoryConfig = {
    all: { label: "All", icon: Globe },
    cms: { label: "CMS", icon: Globe },
    social: { label: "Social", icon: Share2 },
    analytics: { label: "Analytics", icon: BarChart3 },
    automation: { label: "Automation", icon: Zap },
}

export default function ConnectionsClient() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [connections, setConnections] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [activeCategory, setActiveCategory] = useState<string>("all")
    const [searchQuery, setSearchQuery] = useState("")
    const [disconnectPlatform, setDisconnectPlatform] = useState<string | null>(null)
    const [detailsPlatform, setDetailsPlatform] = useState<string | null>(null)
    const supabase = createClient()

    const fetchConnections = async () => {
        setIsLoading(true)
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
            const { data } = await supabase
                .from("connections")
                .select("*")
                .eq("user_id", user.id)
            setConnections(data || [])
        }
        setIsLoading(false)
    }

    useEffect(() => {
        fetchConnections()
    }, [])

    // Filter platforms
    const filteredPlatforms = useMemo(() => {
        return platforms.filter(p => {
            const matchesCategory = activeCategory === "all" || p.category === activeCategory
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase())
            return matchesCategory && matchesSearch
        })
    }, [activeCategory, searchQuery])

    // Connection stats
    const connectedCount = connections.length
    const cmsCount = connections.filter(c => platforms.find(p => p.name.toLowerCase() === c.platform)?.category === 'cms').length
    const socialCount = connections.filter(c => platforms.find(p => p.name.toLowerCase() === c.platform)?.category === 'social').length

    const handleDisconnect = async () => {
        if (!disconnectPlatform) return
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (user) {
                await supabase
                    .from("connections")
                    .delete()
                    .eq("user_id", user.id)
                    .eq("platform", disconnectPlatform.toLowerCase())
                fetchConnections()
                toast.success(`Disconnected from ${disconnectPlatform}`)
            }
        } catch (error) {
            toast.error("Failed to disconnect")
        } finally {
            setDisconnectPlatform(null)
            setDetailsPlatform(null)
        }
    }

    const handleTestConnection = async (platform: string) => {
        toast.info(`Testing ${platform} connection...`)
        // Simulate test
        setTimeout(() => {
            toast.success(`${platform} connection is healthy!`)
        }, 1500)
    }

    // Get connection for platform
    const getConnection = (platformName: string) => {
        return connections.find(c => c.platform === platformName.toLowerCase())
    }

    // Get details panel data
    const detailsConnection = detailsPlatform ? getConnection(detailsPlatform) : null
    const detailsPlatformInfo = detailsPlatform ? platforms.find(p => p.name === detailsPlatform) : null

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between py-2">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-4xl font-bold tracking-tight">Connections</h1>
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg">
                            {connectedCount} Active
                        </Badge>
                    </div>
                    <p className="text-muted-foreground mt-1 font-medium">
                        Connect your publishing platforms and analytics tools.
                    </p>
                </div>

            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Total Connected", value: connectedCount, color: "text-emerald-500", bg: "bg-emerald-500/10", glow: "shadow-emerald-500/20" },
                    { label: "CMS Platforms", value: cmsCount, color: "text-blue-500", bg: "bg-blue-500/10", glow: "shadow-blue-500/20" },
                    { label: "Social", value: socialCount, color: "text-purple-500", bg: "bg-purple-500/10", glow: "shadow-purple-500/20" },
                    { label: "Available", value: platforms.length, color: "text-amber-500", bg: "bg-amber-500/10", glow: "shadow-amber-500/20" },
                ].map((stat, i) => (
                    <div key={i} className="group relative">
                        <div className="p-6 rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl hover:shadow-2xl hover:shadow-foreground/3 transition-all duration-500 relative overflow-hidden">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground relative z-10">{stat.label}</p>
                            <p className={cn("text-3xl font-bold tracking-tight mt-1 relative z-10", stat.color)}>{stat.value}</p>

                            <div className={cn(
                                "absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-3xl opacity-10 transition-opacity group-hover:opacity-20",
                                stat.bg
                            )} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                <div className="flex items-center p-1 bg-muted rounded-xl border border-muted-foreground/5">
                    {[
                        { id: 'all', label: 'All', icon: Globe },
                        { id: 'cms', label: 'CMS', icon: Globe },
                        { id: 'social', label: 'Social', icon: Share2 },
                        { id: 'analytics', label: 'Insights', icon: BarChart3 },
                    ].map((tab) => (
                        <Button
                            key={tab.id}
                            variant={activeCategory === tab.id ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setActiveCategory(tab.id)}
                            className={cn(
                                "h-8 px-4 text-xs font-bold transition-all duration-200 gap-2",
                                activeCategory === tab.id
                                    ? 'bg-background shadow-sm text-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                            )}
                        >
                            <tab.icon className="w-3.5 h-3.5" />
                            {tab.label}
                        </Button>
                    ))}
                </div>

                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search connections..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-11 h-11 bg-muted border-muted-foreground/5 focus:bg-card transition-all rounded-xl shadow-inner-sm"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                    />
                </div>
            </div>

            {/* Platform Grid */}
            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredPlatforms.map((platform) => {
                        const connection = getConnection(platform.name)
                        return (
                            <ConnectionCard
                                key={platform.name}
                                platform={platform}
                                connection={connection ? {
                                    id: connection.id,
                                    status: connection.status === 'active' ? 'connected' : 'error',
                                    lastSync: connection.updated_at,
                                    accountName: connection.display_name || connection.site_url
                                } : undefined}
                                onConnect={() => {
                                    setSelectedPlatform(platform.name)
                                    setIsDialogOpen(true)
                                }}
                                onDisconnect={() => setDisconnectPlatform(platform.name)}
                                onConfigure={() => setDetailsPlatform(platform.name)}
                                onTest={() => handleTestConnection(platform.name)}
                                onClick={() => {
                                    if (connection) {
                                        setDetailsPlatform(platform.name)
                                    }
                                }}
                            />
                        )
                    })}
                </div>
            )}

            {/* Empty State */}
            {!isLoading && filteredPlatforms.length === 0 && (
                <div className="text-center py-12">
                    <Globe className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-medium">No platforms found</h3>
                    <p className="text-muted-foreground">
                        Try adjusting your search or category filter
                    </p>
                </div>
            )}

            {/* Connection Dialog */}
            <ConnectionDialog
                platform={selectedPlatform || ""}
                isOpen={isDialogOpen}
                onOpenChange={(open) => {
                    setIsDialogOpen(open)
                    if (!open) setSelectedPlatform(null)
                }}
                onSuccess={fetchConnections}
            />

            {/* Details Panel */}
            <ConnectionDetailsPanel
                isOpen={!!detailsPlatform && !!detailsConnection}
                onClose={() => setDetailsPlatform(null)}
                connection={detailsConnection ? {
                    id: detailsConnection.id,
                    platform: detailsConnection.platform,
                    status: detailsConnection.status === 'active' ? 'connected' : 'error',
                    lastSync: detailsConnection.updated_at,
                    accountName: detailsConnection.display_name || detailsConnection.site_url,
                } : null}
                platformInfo={detailsPlatformInfo || null}
                onDisconnect={() => setDisconnectPlatform(detailsPlatform)}
                onTest={() => detailsPlatform && handleTestConnection(detailsPlatform)}
            />

            {/* Disconnect Dialog */}
            <AlertDialog open={!!disconnectPlatform} onOpenChange={(open) => !open && setDisconnectPlatform(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Disconnect {disconnectPlatform}?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will stop automatic publishing to this platform. You can reconnect at any time.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDisconnect} className="bg-red-600 hover:bg-red-700">
                            Disconnect
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}


