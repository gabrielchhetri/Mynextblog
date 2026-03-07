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
    const userTier = profile?.subscription_tier ?? 'free'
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

    const creditPercent = Math.min(
        ((profile?.credits_remaining ?? 0) / (profile?.credits_monthly_limit || 10)) * 100,
        100
    )

    return (
        <TooltipProvider>
            <WorkspaceProvider>
                <div className="min-h-screen bg-bg flex">
                    {/* Desktop Sidebar */}
                    <motion.aside
                        initial={false}
                        animate={{ width: isExpanded ? 260 : 68 }}
                        className="hidden md:flex flex-col border-r border-white/[0.06] bg-[#080810]/95 backdrop-blur-2xl h-screen fixed left-0 top-0 z-40 overflow-hidden"
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        {/* Subtle sidebar gradient overlay */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.04),transparent_60%)] pointer-events-none" />

                        {/* Sidebar Logo */}
                        <div className={`h-(--topbar-h) flex items-center shrink-0 transition-all duration-300 relative z-10 ${isExpanded ? "px-4" : "justify-center px-0"}`}>
                            <Logo collapsed={!isExpanded} color="white" />
                            {isExpanded && (
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="ml-auto p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/5 transition-colors"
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
                                        <h4 className="px-3 text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-white/30 mb-2 ml-0.5">
                                            {group.name}
                                        </h4>
                                    )}
                                    {group.items.map((item) => {
                                        const isActive = pathname === item.href
                                        const NavItem = (
                                            <Link key={item.href} href={item.href} className="block">
                                                <div
                                                    className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group relative ${isActive
                                                        ? "bg-violet/10 text-white font-semibold"
                                                        : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                                                        }`}>
                                                    <item.icon className={`h-[18px] w-[18px] shrink-0 transition-colors duration-200 ${isActive ? "text-violet" : "group-hover:text-white/80"}`} />
                                                    {isExpanded && (
                                                        <div className="flex-1 flex items-center justify-between min-w-0">
                                                            <span className="text-[13px] truncate">{item.name}</span>
                                                            {item.badge && (
                                                                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md ${isActive
                                                                    ? "bg-violet/20 text-violet"
                                                                    : "bg-white/[0.06] text-white/40"
                                                                    }`}>
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                    {!isExpanded && item.badge && (
                                                        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-violet shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                                                    )}

                                                    {/* Active Indicator Line */}
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="active-indicator"
                                                            className="absolute -left-2.5 w-[3px] h-5 bg-violet rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                                                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                                        />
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
                                                    <TooltipContent side="right" className="max-w-50 text-[11px] font-medium bg-surface-2 border-white/[0.06] text-white/80 shadow-2xl">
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
                                    className="w-full flex items-center justify-center p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        )}

                        <div className="p-3 mt-auto border-t border-white/[0.04] shrink-0 relative z-10">
                            <Button
                                variant="ghost"
                                className={`w-full text-white/50 hover:text-white hover:bg-white/5 transition-all ${isExpanded ? "justify-start px-3 gap-3" : "justify-center px-0"}`}
                            >
                                <LogOut className="h-4 w-4" />
                                {isExpanded && <span className="text-[13px]" onClick={handleSignOut}>Sign Out</span>}
                            </Button>
                        </div>
                    </motion.aside>

                    {/* Main Content */}
                    <motion.div
                        initial={false}
                        animate={{ marginLeft: isExpanded ? 260 : 68 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="flex-1 flex flex-col min-w-0 relative"
                    >
                        {/* Topbar */}
                        <header className="h-(--topbar-h) bg-surface/80 backdrop-blur-xl border-b border-white/[0.06] sticky top-0 z-30 flex items-center justify-between px-6 shrink-0">
                            <div className="flex items-center gap-4">
                                <h1 className="text-sm font-semibold tracking-tight text-ink">
                                    {getNavGroups(counts).flatMap(g => g.items).find(i => i.href === pathname)?.name || "Dashboard"}
                                </h1>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Credits Pill */}
                                {profile && (
                                    <button
                                        onClick={() => setShowCreditsModal(true)}
                                        className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full hover:bg-white/[0.06] transition-colors group"
                                    >
                                        <Zap className="h-3.5 w-3.5 text-teal" />
                                        <span className="text-[11px] font-semibold text-ink tabular-nums">
                                            {profile.credits_remaining ?? 0}
                                        </span>
                                        <div className="h-3 w-16 bg-white/[0.06] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-violet to-teal rounded-full transition-all duration-500"
                                                style={{ width: `${creditPercent}%` }}
                                            />
                                        </div>
                                        <Plus className="h-3 w-3 text-white/30 group-hover:text-white/60 transition-colors" />
                                    </button>
                                )}

                                <div className="h-6 w-px bg-white/[0.06] mx-1 hidden sm:block" />

                                {/* User Menu */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="flex items-center gap-2 px-2 py-1.5 h-auto hover:bg-white/[0.04] transition-colors rounded-xl group">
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
                                                    {userTier}
                                                </span>
                                            </div>
                                            <ChevronDown className="h-3 w-3 text-white/20 group-hover:text-white/40 transition-colors hidden sm:block" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                        className="w-72 bg-[#12131E] border-white/[0.08] shadow-2xl shadow-black/40 rounded-2xl p-0 overflow-hidden"
                                        align="end"
                                        sideOffset={8}
                                    >
                                        {/* Profile Header */}
                                        <div className="p-4 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-violet/10 via-transparent to-teal/5" />
                                            <div className="relative flex items-center gap-3">
                                                <div
                                                    className="h-11 w-11 rounded-xl flex items-center justify-center font-display font-bold text-base text-white shadow-lg shrink-0"
                                                    style={{ background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)' }}
                                                >
                                                    {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-bold text-white truncate">
                                                        {profile?.full_name || user?.email?.split('@')[0]}
                                                    </p>
                                                    <p className="text-[11px] text-white/40 truncate mt-0.5">
                                                        {user?.email}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-1.5">
                                                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-violet bg-violet/15 border border-violet/20 px-2 py-0.5 rounded-md">
                                                            {userTier}
                                                        </span>
                                                        {userTier === 'free' && (
                                                            <button
                                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                                className="text-[9px] font-mono font-bold uppercase tracking-widest text-teal bg-teal/10 border border-teal/20 px-2 py-0.5 rounded-md hover:bg-teal/20 transition-colors"
                                                            >
                                                                Upgrade
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Credits bar */}
                                            <div className="relative mt-3 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <span className="text-[10px] font-mono font-medium text-white/40 uppercase tracking-wider">Credits</span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-[11px] font-bold text-white tabular-nums">
                                                            {profile?.credits_remaining ?? 0}
                                                        </span>
                                                        <span className="text-[10px] text-white/20">/</span>
                                                        <span className="text-[10px] text-white/30 tabular-nums">
                                                            {profile?.credits_monthly_limit ?? 10}
                                                        </span>
                                                        <button
                                                            onClick={() => setShowCreditsModal(true)}
                                                            className="ml-1 h-5 w-5 rounded-md bg-violet/15 border border-violet/20 flex items-center justify-center hover:bg-violet/25 transition-colors"
                                                        >
                                                            <Plus className="h-3 w-3 text-violet" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-violet to-teal rounded-full transition-all duration-500"
                                                        style={{ width: `${creditPercent}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <DropdownMenuSeparator className="bg-white/[0.06] mx-3" />

                                        {/* Menu Items */}
                                        <div className="p-1.5 space-y-0.5">
                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=profile')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/[0.04] focus:bg-white/[0.04] data-highlighted:bg-white/[0.04] data-highlighted:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                                                    <User className="h-3.5 w-3.5 text-white/50" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-white/90">Profile Settings</p>
                                                    <p className="text-[10px] text-white/35 font-normal">Name, avatar, timezone</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/[0.04] focus:bg-white/[0.04] data-highlighted:bg-white/[0.04] data-highlighted:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                                                    <CreditCard className="h-3.5 w-3.5 text-white/50" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-white/90">Billing & Credits</p>
                                                    <p className="text-[10px] text-white/35 font-normal">Plans, usage, invoices</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=general')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/[0.04] focus:bg-white/[0.04] data-highlighted:bg-white/[0.04] data-highlighted:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                                                    <Settings className="h-3.5 w-3.5 text-white/50" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-white/90">System Settings</p>
                                                    <p className="text-[10px] text-white/35 font-normal">Integrations, preferences</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="bg-white/[0.06] mx-3" />

                                        {/* Refer a Friend */}
                                        <div className="p-1.5">
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    navigator.clipboard.writeText(`${window.location.origin}?ref=${user?.id?.slice(0, 8)}`)
                                                    toast.success('Referral link copied!')
                                                }}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/[0.04] focus:bg-white/[0.04] data-highlighted:bg-white/[0.04] data-highlighted:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-violet/10 border border-violet/15 flex items-center justify-center shrink-0">
                                                    <Sparkles className="h-3.5 w-3.5 text-violet" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-semibold text-white/90">Refer a Friend</p>
                                                    <p className="text-[10px] text-white/35 font-normal">Copy your referral link</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="bg-white/[0.06] mx-3" />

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
                        <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-bg custom-scrollbar">
                            <div className="max-w-7xl mx-auto">
                                {children}
                            </div>
                        </main>
                    </motion.div>

                    {/* Mobile Header */}
                    <div className="md:hidden fixed top-0 left-0 right-0 h-(--topbar-h) bg-surface/90 backdrop-blur-xl border-b border-white/[0.06] z-50 flex items-center justify-between px-4">
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(true)}>
                                <Menu className="h-5 w-5" />
                            </Button>
                            <Logo collapsed={true} />
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowCreditsModal(true)}
                                className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/[0.04] border border-white/[0.06]"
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
                                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-60 md:hidden"
                                />
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="fixed inset-y-0 left-0 w-72 bg-[#080810]/98 backdrop-blur-2xl border-r border-white/[0.06] z-70 md:hidden flex flex-col"
                                >
                                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.04),transparent_60%)] pointer-events-none" />

                                    <div className="h-(--topbar-h) flex items-center justify-between px-5 border-b border-white/[0.06] relative z-10">
                                        <Logo color="white" />
                                        <Button variant="ghost" size="icon" className="text-white/40 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <div className="p-4 relative z-10">
                                        <WorkspaceSwitcher isCollapsed={false} />
                                    </div>

                                    <nav className="flex-1 px-3 space-y-5 overflow-y-auto scrollbar-hide pt-1 relative z-10">
                                        {navGroups.map((group) => (
                                            <div key={group.name} className="space-y-0.5">
                                                <h4 className="px-3 text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-white/25 mb-1.5">
                                                    {group.name}
                                                </h4>
                                                {group.items.map((item) => {
                                                    const isActive = pathname === item.href
                                                    return (
                                                        <Link key={item.href} href={item.href} className="block" onClick={() => setIsMobileMenuOpen(false)}>
                                                            <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                                                ? "bg-violet/10 text-white font-medium"
                                                                : "text-white/50 active:bg-white/[0.04]"
                                                                }`}>
                                                                <item.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-violet" : "text-white/40"}`} />
                                                                <span className="text-[13px] truncate flex-1">{item.name}</span>
                                                                {item.badge && (
                                                                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md ${isActive
                                                                        ? "bg-violet/20 text-violet"
                                                                        : "bg-white/[0.06] text-white/30"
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

                                    <div className="p-4 border-t border-white/[0.04] mt-auto relative z-10">
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start text-white/40 hover:text-white hover:bg-white/5 gap-3"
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
