"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { useDashboard } from "@/lib/dashboard-context"
import {
    LayoutDashboard,
    Sparkles,
    FileText,
    BarChart3,
    Calendar,
    Link as LinkIcon,
    Settings,
    CreditCard,
    User,
    Search,
    Zap,
    ArrowRight,
    Command,
} from "lucide-react"

interface CommandItem {
    id: string
    label: string
    description?: string
    icon: React.ElementType
    href?: string
    action?: () => void
    group: string
    keywords?: string[]
}

export function CommandPalette() {
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState("")
    const [selectedIndex, setSelectedIndex] = React.useState(0)
    const inputRef = React.useRef<HTMLInputElement>(null)
    const listRef = React.useRef<HTMLDivElement>(null)
    const router = useRouter()
    const { profile } = useDashboard()

    // Keyboard shortcut: Cmd+K / Ctrl+K
    React.useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault()
                setOpen((prev) => !prev)
            }
        }
        window.addEventListener("keydown", handler)
        return () => window.removeEventListener("keydown", handler)
    }, [])

    // Focus input when dialog opens
    React.useEffect(() => {
        if (open) {
            setQuery("")
            setSelectedIndex(0)
            // Small delay for dialog animation
            setTimeout(() => inputRef.current?.focus(), 50)
        }
    }, [open])

    const items: CommandItem[] = React.useMemo(() => [
        // Navigation
        { id: "dashboard", label: "Dashboard", description: "Overview & stats", icon: LayoutDashboard, href: "/dashboard", group: "Navigate", keywords: ["home", "overview"] },
        { id: "new-post", label: "Generate Post", description: "Create AI-powered content", icon: Sparkles, href: "/dashboard/new", group: "Navigate", keywords: ["create", "write", "new", "generate", "blog"] },
        { id: "content", label: "Content Library", description: "Manage all posts", icon: FileText, href: "/dashboard/content", group: "Navigate", keywords: ["posts", "drafts", "library", "articles"] },
        { id: "analytics", label: "SEO Reports", description: "Performance & scores", icon: BarChart3, href: "/dashboard/analytics", group: "Navigate", keywords: ["seo", "scores", "performance", "reports"] },
        { id: "calendar", label: "Content Calendar", description: "Schedule & plan", icon: Calendar, href: "/dashboard/calendar", group: "Navigate", keywords: ["schedule", "plan", "publish"] },
        { id: "connections", label: "Connections", description: "Platform integrations", icon: LinkIcon, href: "/dashboard/connections", group: "Navigate", keywords: ["wordpress", "ghost", "medium", "platforms", "integrate"] },

        // Settings
        { id: "profile", label: "Profile Settings", description: "Name, avatar, timezone", icon: User, href: "/dashboard/settings?tab=profile", group: "Settings", keywords: ["account", "name", "avatar"] },
        { id: "billing", label: "Billing & Credits", description: "Plans, usage, invoices", icon: CreditCard, href: "/dashboard/settings?tab=billing", group: "Settings", keywords: ["plan", "upgrade", "payment", "credits", "subscription"] },
        { id: "general", label: "System Settings", description: "Preferences & integrations", icon: Settings, href: "/dashboard/settings?tab=general", group: "Settings", keywords: ["preferences", "theme", "notifications"] },

        // Quick actions
        { id: "credits", label: "View Credits", description: `${profile?.credits_remaining ?? 0} remaining`, icon: Zap, href: "/dashboard/settings?tab=billing", group: "Quick Actions", keywords: ["credits", "balance", "remaining"] },
    ], [profile?.credits_remaining])

    // Filter items based on query
    const filteredItems = React.useMemo(() => {
        if (!query.trim()) return items
        const q = query.toLowerCase()
        return items.filter(item =>
            item.label.toLowerCase().includes(q) ||
            item.description?.toLowerCase().includes(q) ||
            item.keywords?.some(k => k.includes(q))
        )
    }, [items, query])

    // Group filtered items
    const grouped = React.useMemo(() => {
        const groups: Record<string, CommandItem[]> = {}
        filteredItems.forEach(item => {
            if (!groups[item.group]) groups[item.group] = []
            groups[item.group].push(item)
        })
        return groups
    }, [filteredItems])

    // Flatten for index-based navigation
    const flatItems = React.useMemo(() => filteredItems, [filteredItems])

    // Reset selection when query changes
    React.useEffect(() => {
        setSelectedIndex(0)
    }, [query])

    // Scroll selected item into view
    React.useEffect(() => {
        const selected = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`)
        selected?.scrollIntoView({ block: "nearest" })
    }, [selectedIndex])

    const runItem = (item: CommandItem) => {
        setOpen(false)
        if (item.action) {
            item.action()
        } else if (item.href) {
            router.push(item.href)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault()
            setSelectedIndex(prev => Math.min(prev + 1, flatItems.length - 1))
        } else if (e.key === "ArrowUp") {
            e.preventDefault()
            setSelectedIndex(prev => Math.max(prev - 1, 0))
        } else if (e.key === "Enter") {
            e.preventDefault()
            if (flatItems[selectedIndex]) {
                runItem(flatItems[selectedIndex])
            }
        } else if (e.key === "Escape") {
            setOpen(false)
        }
    }

    let globalIndex = -1

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="overflow-hidden p-0 sm:max-w-[520px] rounded-2xl border-border/60 bg-surface shadow-2xl gap-0">
                <DialogTitle className="sr-only">Command palette</DialogTitle>
                {/* Search Input */}
                <div className="flex items-center gap-3 border-b border-border/60 px-4">
                    <Search className="h-4 w-4 shrink-0 text-ink-muted" />
                    <input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search pages, settings, actions..."
                        className="flex-1 h-12 bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none"
                    />
                    <kbd className="hidden sm:inline-flex h-5 items-center gap-0.5 rounded border border-border bg-surface-2 px-1.5 text-[10px] font-mono font-medium text-ink-muted">
                        ESC
                    </kbd>
                </div>

                {/* Results */}
                <div ref={listRef} className="max-h-[340px] overflow-y-auto p-2 custom-scrollbar">
                    {flatItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-ink-muted">
                            <Search className="h-8 w-8 mb-3 opacity-40" />
                            <p className="text-sm font-medium">No results found</p>
                            <p className="text-xs text-ink-faint mt-1">Try a different search term</p>
                        </div>
                    ) : (
                        Object.entries(grouped).map(([groupName, groupItems]) => (
                            <div key={groupName} className="mb-2 last:mb-0">
                                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-ink-muted">
                                    {groupName}
                                </div>
                                {groupItems.map((item) => {
                                    globalIndex++
                                    const idx = globalIndex
                                    return (
                                        <button
                                            key={item.id}
                                            data-index={idx}
                                            onClick={() => runItem(item)}
                                            onMouseEnter={() => setSelectedIndex(idx)}
                                            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-100 ${
                                                selectedIndex === idx
                                                    ? "bg-violet/10 text-violet"
                                                    : "text-ink hover:bg-surface-2"
                                            }`}
                                        >
                                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                                selectedIndex === idx
                                                    ? "border-violet/30 bg-violet/15"
                                                    : "border-border bg-surface-2"
                                            }`}>
                                                <item.icon className="h-4 w-4" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[13px] font-semibold truncate">{item.label}</p>
                                                {item.description && (
                                                    <p className={`text-[11px] truncate ${
                                                        selectedIndex === idx ? "text-violet/60" : "text-ink-muted"
                                                    }`}>{item.description}</p>
                                                )}
                                            </div>
                                            {selectedIndex === idx && (
                                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet/60" />
                                            )}
                                        </button>
                                    )
                                })}
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-border/60 px-4 py-2">
                    <div className="flex items-center gap-3 text-[10px] text-ink-faint">
                        <span className="flex items-center gap-1">
                            <kbd className="inline-flex h-4 w-4 items-center justify-center rounded border border-border bg-surface-2 text-[9px]">↑</kbd>
                            <kbd className="inline-flex h-4 w-4 items-center justify-center rounded border border-border bg-surface-2 text-[9px]">↓</kbd>
                            navigate
                        </span>
                        <span className="flex items-center gap-1">
                            <kbd className="inline-flex h-4 items-center justify-center rounded border border-border bg-surface-2 px-1 text-[9px]">↵</kbd>
                            select
                        </span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-ink-faint">
                        <Command className="h-3 w-3" />
                        <span>K to toggle</span>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
