"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
    type LucideIcon,
    LayoutDashboard,
    FileText,
    Link as LinkIcon,
    Settings,
    Menu,
    X,
    Search,
    Sparkles,
    LogOut,
    ChevronLeft,
    ChevronRight,
    User,
    CreditCard,
    Calendar,
    BarChart3,
    Plus,
    ChevronDown,
    Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase-client"
import { useRouter } from "next/navigation"
import { useDashboard } from "@/lib/dashboard-context"
import { toast } from "sonner"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { OnboardingModal } from "./onboarding-modal"
import { CreditsTopUpModal } from "./credits-topup-modal"
import { WorkspaceSwitcher } from "./workspace-switcher"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Logo } from "@/components/brand/logo"
import { WorkspaceProvider } from "@/lib/workspace-context"

interface SidebarItem {
    name: string
    href: string
    icon: LucideIcon
    badge?: string
    tooltip?: string
}

interface NavGroup {
    name: string
    items: SidebarItem[]
}

export function DashboardAppShell({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const pathname = usePathname()
    const router = useRouter()
    const supabase = createClient()

    const { user, profile, counts, isLoading: isDataLoading } = useDashboard()
    const userTier = profile?.subscription_tier ?? null
    // Cast to string to handle legacy DB values (e.g. 'free') that are no longer in SubscriptionTier
    const tierStr = userTier as string | null
    const displayTier = (() => {
        if (!tierStr || tierStr === 'free') return 'No Plan'
        if (tierStr === 'starter' || tierStr === 'starter_ltd') return 'Starter'
        if (tierStr === 'pro' || tierStr === 'pro_ltd') return 'Pro'
        if (tierStr === 'agency' || tierStr === 'agency_ltd') return 'Agency'
        if (tierStr === 'trial') return 'Trial'
        return tierStr
    })()
    const [isOnboardingDismissed, setIsOnboardingDismissed] = useState(false)
    const isOnboardingOpen = profile != null && !profile.onboarding_completed && !isOnboardingDismissed
    const [showCreditsModal, setShowCreditsModal] = useState(false)

    const isExpanded = isSidebarOpen

    const getNavGroups = (counts: { total: number; drafts: number; published: number }): NavGroup[] => [
        {
            name: "Main",
            items: [
                { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
                { name: "Generate Post", href: "/dashboard/new", icon: Sparkles, badge: "New" },
                {
                    name: "Content Library",
                    href: "/dashboard/content",
                    icon: FileText,
                    badge: counts.total > 0 ? String(counts.total) : undefined,
                },
            ]
        },
        {
            name: "Tools",
            items: [
                {
                    name: "SEO Reports",
                    href: "/dashboard/analytics?tab=seo",
                    icon: BarChart3,
                    tooltip: "View SEO scores, readability grades, and improvement suggestions for all posts."
                },
                {
                    name: "Content Calendar",
                    href: "/dashboard/calendar",
                    icon: Calendar,
                    tooltip: "Schedule and manage your publishing queue across all connected platforms."
                },
                {
                    name: "Connections",
                    href: "/dashboard/connections",
                    icon: LinkIcon,
                    tooltip: "Connect WordPress, Ghost, Medium, and other publishing platforms."
                },
            ]
        },
        {
            name: "Account",
            items: [
                { name: "Settings", href: "/dashboard/settings", icon: Settings },
            ]
        }
    ]

    const navGroups = getNavGroups(counts)

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push("/")
        router.refresh()
    }

    const creditsLimit = profile?.credits_monthly_limit ?? 0
    const creditPercent = creditsLimit > 0
        ? Math.min(((profile?.credits_remaining ?? 0) / creditsLimit) * 100, 100)
        : 0

    return (
        <TooltipProvider>
            <WorkspaceProvider>
                <div className="min-h-screen bg-bg px-3 py-3 md:px-5 md:py-5">
                    {/* Desktop Sidebar */}
                    <motion.aside
                        initial={false}
                        animate={{ width: isExpanded ? 260 : 68 }}
                        className="hidden md:flex fixed left-5 top-5 z-40 h-[calc(100vh-2.5rem)] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >

                        {/* Sidebar Logo */}
                        <div className={`relative z-10 flex h-(--topbar-h) shrink-0 items-center transition-all duration-300 ${isExpanded ? "px-4" : "justify-center px-0"}`}>
                            <Logo collapsed={!isExpanded} />
                            {isExpanded && (
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    aria-label="Collapse sidebar"
                                    className="ml-auto rounded-xl p-1.5 text-ink-faint transition-colors hover:bg-surface-2 hover:text-ink"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        {/* Workspace Switcher */}
                        <div className="shrink-0 relative z-10 mb-2">
                            <WorkspaceSwitcher isCollapsed={!isExpanded} />
                        </div>

                        {/* Sidebar Navigation */}
                        <nav className="flex-1 px-2.5 space-y-6 overflow-y-auto scrollbar-hide pt-1 relative z-10">
                            {navGroups.map((group) => (
                                <div key={group.name} className="space-y-0.5">
                                    {isExpanded && (
                                        <h4 className="mb-2 ml-0.5 px-3 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                                            {group.name}
                                        </h4>
                                    )}
                                    {group.items.map((item) => {
                                        const isActive = pathname === item.href
                                        const NavItem = (
                                            <Link key={item.href} href={item.href} className="block">
                                                <div
                                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${isActive
                                                        ? "bg-violet text-white font-semibold shadow-sm"
                                                        : "text-ink-soft hover:text-ink hover:bg-surface-2"
                                                        }`}>
                                                    <item.icon className={`h-4.5 w-4.5 shrink-0 transition-colors duration-200 ${isActive ? "text-white" : "group-hover:text-ink"}`} />
                                                    {isExpanded && (
                                                        <div className="flex-1 flex items-center justify-between min-w-0">
                                                            <span className="text-[13px] truncate">{item.name}</span>
                                                            {item.badge && (
                                                                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${isActive
                                                                    ? "bg-white/20 text-white"
                                                                    : "bg-surface-3 text-ink-muted"
                                                                    }`}>
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                    {!isExpanded && item.badge && (
                                                        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-violet shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                                                    )}
                                                </div>
                                            </Link>
                                        )

                                        if (item.tooltip && isExpanded) {
                                            return (
                                                <Tooltip key={item.href}>
                                                    <TooltipTrigger asChild>
                                                        {NavItem}
                                                    </TooltipTrigger>
                                                    <TooltipContent side="right" className="max-w-50 border-border bg-surface text-[11px] font-medium text-ink-soft shadow-lg">
                                                        {item.tooltip}
                                                    </TooltipContent>
                                                </Tooltip>
                                            )
                                        }

                                        return NavItem
                                    })}
                                </div>
                            ))}
                        </nav>

                        {/* Collapse toggle for collapsed state */}
                        {!isExpanded && (
                            <div className="px-2 py-2 relative z-10">
                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    aria-label="Expand sidebar"
                                    className="flex w-full items-center justify-center rounded-xl p-2 text-ink-faint transition-colors hover:bg-surface-2 hover:text-ink"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        )}

                        <div className="relative z-10 mt-auto shrink-0 border-t border-border/70 p-3">
                            <Button
                                variant="ghost"
                                onClick={handleSignOut}
                                className={`w-full text-ink-muted hover:text-ink hover:bg-surface-2 transition-all ${isExpanded ? "justify-start px-3 gap-3" : "justify-center px-0"}`}
                            >
                                <LogOut className="h-4 w-4" />
                                {isExpanded && <span className="text-[13px]">Sign Out</span>}
                            </Button>
                        </div>
                    </motion.aside>

                    {/* Main Content */}
                    <motion.div
                        initial={false}
                        animate={{ marginLeft: isExpanded ? 260 : 68 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="relative flex min-w-0 flex-1 flex-col md:pl-5"
                    >
                        {/* Topbar */}
                        <header className="sticky top-0 z-30 mb-5 flex h-(--topbar-h) shrink-0 items-center justify-between rounded-[20px] border border-border bg-white shadow-sm px-6">
                            <div className="flex items-center gap-4">
                                <h1 className="text-base font-display font-bold tracking-tight text-ink">
                                    {getNavGroups(counts).flatMap(g => g.items).find(i => i.href === pathname)?.name || "Dashboard"}
                                </h1>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Credits Pill */}
                                {profile && (
                                    <button
                                        onClick={() => setShowCreditsModal(true)}
                                        aria-label="View credits"
                                        className="group hidden items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1.5 transition-colors hover:bg-surface-3 sm:flex"
                                    >
                                        <Zap className="h-3.5 w-3.5 text-teal" />
                                        <span className="text-[11px] font-semibold text-ink tabular-nums">
                                            {profile.credits_remaining ?? 0}
                                        </span>
                                        <div className="h-3 w-16 overflow-hidden rounded-full bg-white">
                                            <div
                                                className="h-full bg-linear-to-r from-violet to-teal rounded-full transition-all duration-500"
                                                style={{ width: `${creditPercent}%` }}
                                            />
                                        </div>
                                        <Plus className="h-3 w-3 text-ink-faint transition-colors group-hover:text-ink" />
                                    </button>
                                )}

                                <div className="mx-1 hidden h-6 w-px bg-border sm:block" />

                                {/* User Menu */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="group flex h-auto items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-surface-2">
                                            <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center font-display font-bold text-sm text-white shadow-md"
                                                style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}
                                            >
                                                {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
                                            </div>
                                            <div className="hidden sm:flex flex-col items-start">
                                                <span className="text-[12px] font-semibold text-ink leading-tight">
                                                    {profile?.full_name || user?.email?.split('@')[0]}
                                                </span>
                                                <span className="text-[9px] font-mono font-medium uppercase tracking-wider text-violet">
                                                    {displayTier}
                                                </span>
                                            </div>
                                            <ChevronDown className="hidden h-3 w-3 text-ink-faint transition-colors group-hover:text-ink sm:block" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                        className="w-72 overflow-hidden rounded-2xl border-border bg-surface p-0 shadow-lg"
                                        align="end"
                                        sideOffset={8}
                                    >
                                        {/* Profile Header */}
                                        <div className="p-4 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-linear-to-br from-violet/10 via-transparent to-teal/5" />
                                            <div className="relative flex items-center gap-3">
                                                <div
                                                    className="h-11 w-11 rounded-xl flex items-center justify-center font-display font-bold text-base text-white shadow-lg shrink-0"
                                                    style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}
                                                >
                                                    {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="truncate text-sm font-bold text-ink">
                                                        {profile?.full_name || user?.email?.split('@')[0]}
                                                    </p>
                                                    <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                                                        {user?.email}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-1.5">
                                                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-violet bg-violet/15 border border-violet/20 px-2 py-0.5 rounded-md">
                                                            {displayTier}
                                                        </span>
                                                        {(!tierStr || tierStr === 'free') && (
                                                            <button
                                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                                className="text-[9px] font-mono font-bold uppercase tracking-widest text-teal bg-teal/10 border border-teal/20 px-2 py-0.5 rounded-md hover:bg-teal/20 transition-colors"
                                                            >
                                                                Get Started
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Credits bar */}
                                            <div className="relative mt-3 rounded-lg border border-border bg-surface-2 p-2.5">
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-ink-muted">Credits</span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-[11px] font-bold text-ink tabular-nums">
                                                            {profile?.credits_remaining ?? 0}
                                                        </span>
                                                        <span className="text-[10px] text-ink-faint">/</span>
                                                        <span className="text-[10px] text-ink-muted tabular-nums">
                                                            {profile?.credits_monthly_limit ?? 0}
                                                        </span>
                                                        <button
                                                            onClick={() => setShowCreditsModal(true)}
                                                            aria-label="Top up credits"
                                                            className="ml-1 h-5 w-5 rounded-md bg-violet/15 border border-violet/20 flex items-center justify-center hover:bg-violet/25 transition-colors"
                                                        >
                                                            <Plus className="h-3 w-3 text-violet" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="h-1 w-full overflow-hidden rounded-full bg-white">
                                                    <div
                                                        className="h-full bg-linear-to-r from-violet to-teal rounded-full transition-all duration-500"
                                                        style={{ width: `${creditPercent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <DropdownMenuSeparator className="mx-3 bg-border" />

                                        {/* Menu Items */}
                                        <div className="p-1.5 space-y-0.5">
                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=profile')}
                                                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2 focus:bg-surface-2 data-highlighted:bg-surface-2 data-highlighted:text-ink"
                                            >
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2">
                                                    <User className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-ink">Profile Settings</p>
                                                    <p className="text-[10px] font-normal text-ink-muted">Name, avatar, timezone</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2 focus:bg-surface-2 data-highlighted:bg-surface-2 data-highlighted:text-ink"
                                            >
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2">
                                                    <CreditCard className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-ink">Billing & Credits</p>
                                                    <p className="text-[10px] font-normal text-ink-muted">Plans, usage, invoices</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=general')}
                                                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2 focus:bg-surface-2 data-highlighted:bg-surface-2 data-highlighted:text-ink"
                                            >
                                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2">
                                                    <Settings className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-ink">System Settings</p>
                                                    <p className="text-[10px] font-normal text-ink-muted">Integrations, preferences</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="mx-3 bg-border" />

                                        {/* Refer a Friend */}
                                        <div className="p-1.5">
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    navigator.clipboard.writeText(`${window.location.origin}?ref=${user?.id?.slice(0, 8)}`)
                                                    toast.success('Referral link copied!')
                                                }}
                                                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-2 focus:bg-surface-2 data-highlighted:bg-surface-2 data-highlighted:text-ink"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-violet/10 border border-violet/15 flex items-center justify-center shrink-0">
                                                    <Sparkles className="h-3.5 w-3.5 text-violet" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-ink">Refer a Friend</p>
                                                    <p className="text-[10px] font-normal text-ink-muted">Copy your referral link</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="mx-3 bg-border" />

                                        {/* Sign Out */}
                                        <div className="p-1.5">
                                            <DropdownMenuItem
                                                onClick={handleSignOut}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-red-500/10 focus:bg-red-500/10 data-highlighted:bg-red-500/10 data-highlighted:text-red-400 transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-red-500/10 border border-red-500/15 flex items-center justify-center shrink-0">
                                                    <LogOut className="h-3.5 w-3.5 text-red-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-red-400">Sign Out</p>
                                                    <p className="text-[10px] text-red-400/40 font-normal">See you next time</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </header>

                        {/* Page Content */}
                        <main className="flex-1 overflow-y-auto custom-scrollbar rounded-[20px] border border-border bg-white shadow-sm p-6">
                            <div className="max-w-7xl mx-auto">
                                {children}
                            </div>
                        </main>
                    </motion.div>

                    {/* Mobile Header */}
                    <div className="fixed left-3 right-3 top-3 z-50 flex h-(--topbar-h) items-center justify-between rounded-[20px] border border-border bg-white shadow-sm px-4 md:hidden">
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" aria-label="Open menu" className="text-ink-soft hover:text-ink" onClick={() => setIsMobileMenuOpen(true)}>
                                <Menu className="h-5 w-5" />
                            </Button>
                            <Logo collapsed={true} />
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowCreditsModal(true)}
                                aria-label="View credits"
                                className="flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2 py-1"
                            >
                                <Zap className="h-3 w-3 text-teal" />
                                <span className="text-[10px] font-semibold text-ink tabular-nums">{profile?.credits_remaining ?? 0}</span>
                            </button>
                            <div
                                className="h-7 w-7 rounded-lg flex items-center justify-center font-display font-bold text-[10px] text-white"
                                style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}
                            >
                                {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "?"}
                            </div>
                        </div>
                    </div>

                    {/* Mobile Drawer */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="fixed inset-0 z-60 bg-black/30 backdrop-blur-sm md:hidden"
                                />
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="fixed inset-y-3 left-3 z-70 flex w-72 flex-col rounded-3xl border border-border bg-white shadow-xl md:hidden"
                                >

                                    <div className="relative z-10 flex h-(--topbar-h) items-center justify-between border-b border-border px-5">
                                        <Logo />
                                        <Button variant="ghost" size="icon" aria-label="Close menu" className="text-ink-faint hover:text-ink" onClick={() => setIsMobileMenuOpen(false)}>
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <div className="p-4 relative z-10">
                                        <WorkspaceSwitcher isCollapsed={false} />
                                    </div>

                                    <nav className="flex-1 px-3 space-y-5 overflow-y-auto scrollbar-hide pt-1 relative z-10">
                                        {navGroups.map((group) => (
                                            <div key={group.name} className="space-y-0.5">
                                                <h4 className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                                                    {group.name}
                                                </h4>
                                                {group.items.map((item) => {
                                                    const isActive = pathname === item.href
                                                    return (
                                                        <Link key={item.href} href={item.href} className="block" onClick={() => setIsMobileMenuOpen(false)}>
                                                            <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                                                ? "bg-violet text-white font-medium shadow-sm"
                                                                : "text-ink-soft active:bg-surface-2"
                                                                }`}>
                                                                <item.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-ink-muted"}`} />
                                                                <span className="text-[13px] truncate flex-1">{item.name}</span>
                                                                {item.badge && (
                                                                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${isActive
                                                                        ? "bg-white/20 text-white"
                                                                        : "bg-surface-3 text-ink-muted"
                                                                        }`}>
                                                                        {item.badge}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </Link>
                                                    )
                                                })}
                                            </div>
                                        ))}
                                    </nav>

                                    <div className="relative z-10 mt-auto border-t border-border p-4">
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start gap-3 text-ink-muted hover:bg-surface-2 hover:text-ink"
                                            onClick={handleSignOut}
                                        >
                                            <LogOut className="h-4 w-4" />
                                            <span className="text-sm">Sign out</span>
                                        </Button>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>

                    <OnboardingModal isOpen={isOnboardingOpen} onClose={() => setIsOnboardingDismissed(true)} />
                    <CreditsTopUpModal
                        isOpen={showCreditsModal}
                        onClose={() => setShowCreditsModal(false)}
                        currentCredits={profile?.credits_remaining ?? 0}
                    />
                </div>
            </WorkspaceProvider>
        </TooltipProvider>
    )
}
