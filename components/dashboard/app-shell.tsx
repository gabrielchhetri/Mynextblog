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
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase-client"
import { useRouter } from "next/navigation"
import { useDashboard } from "@/lib/dashboard-context"
import { toast } from "sonner"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { OnboardingModal } from "./onboarding-modal"
import { SidebarCreditMeter } from "./sidebar-credit-meter"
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
    // H-6: Derive tier from profile instead of syncing state via useEffect
    const userTier = profile?.subscription_tier ?? 'free'
    // H-6: Track dismissal separately so modal stays closeable without needing profile update
    const [isOnboardingDismissed, setIsOnboardingDismissed] = useState(false)
    const isOnboardingOpen = profile != null && !profile.onboarding_completed && !isOnboardingDismissed
    const [showCreditsModal, setShowCreditsModal] = useState(false)



    const isExpanded = isSidebarOpen

    // Dynamic Navigation Groups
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

    return (
        <TooltipProvider>
            <WorkspaceProvider>
                <div className="min-h-screen bg-bg flex dashboard-theme">
                    {/* Desktop Sidebar */}
                    <motion.aside
                        initial={false}
                        animate={{ width: isExpanded ? 260 : 68 }}
                        className="hidden md:flex flex-col border-r border-white/[0.05] bg-sidebar h-screen fixed left-0 top-0 z-40 overflow-hidden"
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        {/* Sidebar Logo */}
                        <div className={`h-[var(--topbar-h)] flex items-center mb-6 shrink-0 transition-all duration-300 ${isExpanded ? "px-[14px]" : "justify-center px-0"}`}>
                            <Logo collapsed={!isExpanded} color="white" />
                            {isExpanded ? (
                                <button
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="ml-auto p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="mt-2 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors absolute top-2 right-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        {/* Workspace Switcher */}
                        <div className="shrink-0">
                            <WorkspaceSwitcher isCollapsed={!isExpanded} />
                        </div>

                        {/* Sidebar Navigation */}
                        <nav className="flex-1 px-2.5 space-y-8 overflow-y-auto scrollbar-hide pt-2">
                            {navGroups.map((group) => (
                                <div key={group.name} className="space-y-1">
                                    {isExpanded && (
                                        <h4 className="px-3 text-[10px] font-display font-black uppercase tracking-[0.2em] text-[#FDFCFA] mb-3 ml-1">
                                            {group.name}
                                        </h4>
                                    )}
                                    {group.items.map((item) => {
                                        const isActive = pathname === item.href
                                        const NavItem = (
                                            <Link key={item.href} href={item.href} className="block">
                                                <div
                                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative border ${isActive
                                                        ? "bg-teal/15 text-white font-bold shadow-[0_0_20px_rgba(14,110,106,0.15)] border-teal/20"
                                                        : "text-white hover:bg-white/[0.03] border-transparent"
                                                        }`}>
                                                    <item.icon className={`h-4.5 w-4.5 shrink-0 transition-colors duration-300 ${isActive ? "text-teal" : "group-hover:text-white"}`} />
                                                    {isExpanded && (
                                                        <div className="flex-1 flex items-center justify-between min-w-0">
                                                            <span className="text-[13px] truncate tracking-tight">{item.name}</span>
                                                            {item.badge && (
                                                                <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${isActive
                                                                    ? "bg-[#0E6E6A] text-white"
                                                                    : "bg-[#0E6E6A]/10 text-[#0E6E6A] border border-[#0E6E6A]/20"
                                                                    }`}>
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                    {!isExpanded && item.badge && (
                                                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-teal shadow-[0_0_10px_rgba(14,110,106,1)] border border-sidebar" />
                                                    )}

                                                    {/* Active Indicator Line */}
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="active-indicator"
                                                            className="absolute -left-3 w-1 h-6 bg-teal rounded-r-full shadow-[0_0_12px_rgba(14,110,106,0.8)]"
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
                                                    <TooltipContent side="right" className="max-w-[200px] text-[11px] font-medium bg-sidebar border-white/[0.05] text-white shadow-2xl">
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

                        <div className="p-3 mt-auto border-t border-white/[0.03] shrink-0">
                            <Button
                                variant="ghost"
                                className={`w-full text-white hover:bg-white/5 transition-all group ${isExpanded ? "justify-start px-3 gap-3" : "justify-center px-0"}`}
                                onClick={handleSignOut}
                            >
                                <LogOut className="h-4.5 w-4.5" />
                                {isExpanded && <span className="text-[13px] font-bold">Sign Out</span>}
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
                        <header className="h-[var(--topbar-h)] bg-surface border-b border-border sticky top-0 z-30 flex items-center justify-between px-6 shrink-0 shadow-sm">
                            <div className="flex items-center gap-4">
                                <h1 className="text-sm font-bold tracking-tight text-ink">
                                    {getNavGroups(counts).flatMap(g => g.items).find(i => i.href === pathname)?.name || "Dashboard"}
                                </h1>
                            </div>

                            <div className="flex items-center gap-3">
                                {/* Credits Widget in Topbar */}
                                {profile && (
                                    <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 bg-bg border border-border rounded-lg">
                                        <div className="flex flex-col items-end">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[10px] font-mono font-bold text-ink-muted uppercase tracking-wider">Credits</span>
                                                <span className="text-[11px] font-bold text-ink">
                                                    {profile.credits_remaining ?? 0}
                                                </span>
                                            </div>
                                            <div className="h-1 w-24 bg-border rounded-full overflow-hidden mt-1">
                                                <div
                                                    className="h-full bg-teal rounded-full transition-all duration-500"
                                                    style={{ width: `${((profile.credits_remaining ?? 0) / (profile.credits_monthly_limit || 10)) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-7 w-7 p-0 text-teal hover:bg-teal/10 hover:text-teal transition-colors"
                                            onClick={() => setShowCreditsModal(true)}
                                        >
                                            <Plus className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>
                                )}

                                <div className="h-8 w-[1px] bg-border mx-1 hidden sm:block" />
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="flex items-center gap-2.5 px-2 py-1.5 h-auto hover:bg-bg transition-colors rounded-xl group border border-transparent hover:border-border">
                                            <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center font-display font-black text-sm text-white shadow-md"
                                                style={{ background: 'linear-gradient(135deg, #0E6E6A, #0A4F4D)' }}
                                            >
                                                {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
                                            </div>
                                            <div className="hidden sm:flex flex-col items-start">
                                                <span className="text-[12px] font-bold text-ink leading-tight">
                                                    {profile?.full_name || user?.email?.split('@')[0]}
                                                </span>
                                                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-teal">
                                                    {userTier} Member
                                                </span>
                                            </div>
                                            <ChevronDown className="h-3 w-3 text-ink-muted group-hover:text-ink transition-colors hidden sm:block" />
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent
                                        className="w-72 bg-surface border-border shadow-2xl rounded-2xl p-0 overflow-hidden"
                                        align="end"
                                        sideOffset={8}
                                    >
                                        {/* Profile Header */}
                                        <div className="p-4 bg-gradient-to-br from-sidebar to-sidebar/90 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,110,106,0.3),transparent_60%)]" />
                                            <div className="relative flex items-center gap-3">
                                                <div
                                                    className="h-12 w-12 rounded-xl flex items-center justify-center font-display font-black text-lg text-white shadow-lg shrink-0"
                                                    style={{ background: 'linear-gradient(135deg, #0E6E6A, #0A4F4D)' }}
                                                >
                                                    {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-black text-white truncate">
                                                        {profile?.full_name || user?.email?.split('@')[0]}
                                                    </p>
                                                    <p className="text-[11px] text-white/50 truncate mt-0.5">
                                                        {user?.email}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-1.5">
                                                        <span className="text-[9px] font-mono font-black uppercase tracking-widest text-teal bg-teal/20 border border-teal/30 px-2 py-0.5 rounded-full">
                                                            {userTier}
                                                        </span>
                                                        {userTier === 'free' && (
                                                            <button
                                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                                className="text-[9px] font-mono font-black uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full hover:bg-primary/20 transition-colors"
                                                            >
                                                                Upgrade ↑
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Credits bar inside header */}
                                            <div className="relative mt-3 p-2.5 rounded-xl bg-white/5 border border-white/10">
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <span className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-wider">Credits</span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="text-[11px] font-black text-white">
                                                            {profile?.credits_remaining ?? 0}
                                                        </span>
                                                        <span className="text-[10px] text-white/30">/</span>
                                                        <span className="text-[10px] text-white/40">
                                                            {profile?.credits_monthly_limit ?? 10}
                                                        </span>
                                                        <button
                                                            onClick={() => setShowCreditsModal(true)}
                                                            className="ml-1 h-5 w-5 rounded-full bg-teal/20 border border-teal/30 flex items-center justify-center hover:bg-teal/40 transition-colors"
                                                        >
                                                            <Plus className="h-3 w-3 text-teal" />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-teal to-teal/70 rounded-full transition-all duration-500"
                                                        style={{
                                                            width: `${Math.min(((profile?.credits_remaining ?? 0) / (profile?.credits_monthly_limit || 10)) * 100, 100)}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menu Items */}
                                        <div className="p-2 space-y-0.5">
                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=profile')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-zinc-100 focus:bg-zinc-100 data-[highlighted]:bg-zinc-100 data-[highlighted]:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-bg border border-border flex items-center justify-center shrink-0">
                                                    <User className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-bold text-ink">Profile Settings</p>
                                                    <p className="text-[10px] text-ink-muted font-normal">Name, avatar, timezone</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=billing')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-zinc-100 focus:bg-zinc-100 data-[highlighted]:bg-zinc-100 data-[highlighted]:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-bg border border-border flex items-center justify-center shrink-0">
                                                    <CreditCard className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-bold text-ink">Billing & Credits</p>
                                                    <p className="text-[10px] text-ink-muted font-normal">Plans, usage, invoices</p>
                                                </div>
                                            </DropdownMenuItem>

                                            <DropdownMenuItem
                                                onClick={() => router.push('/dashboard/settings?tab=general')}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-zinc-100 focus:bg-zinc-100 data-[highlighted]:bg-zinc-100 data-[highlighted]:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-bg border border-border flex items-center justify-center shrink-0">
                                                    <Settings className="h-3.5 w-3.5 text-ink-muted" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-bold text-ink">System Settings</p>
                                                    <p className="text-[10px] text-ink-muted font-normal">Integrations, preferences</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="bg-border mx-2" />

                                        {/* Refer a Friend */}
                                        <div className="p-2">
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    navigator.clipboard.writeText(`${window.location.origin}?ref=${user?.id?.slice(0, 8)}`)
                                                    toast.success('Referral link copied!')
                                                }}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-zinc-100 focus:bg-zinc-100 data-[highlighted]:bg-zinc-100 data-[highlighted]:text-ink transition-colors"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                                                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-bold text-ink">Refer a Friend</p>
                                                    <p className="text-[10px] text-ink-muted font-normal">Copy your referral link</p>
                                                </div>
                                            </DropdownMenuItem>
                                        </div>

                                        <DropdownMenuSeparator className="bg-border mx-2" />

                                        {/* Sign Out */}
                                        <div className="p-2">
                                            <DropdownMenuItem
                                                onClick={handleSignOut}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-red-50 focus:bg-red-50 data-[highlighted]:bg-red-50 data-[highlighted]:text-red-500 transition-colors group"
                                            >
                                                <div className="h-7 w-7 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                                                    <LogOut className="h-3.5 w-3.5 text-red-500" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-xs font-bold text-red-500">Sign Out</p>
                                                    <p className="text-[10px] text-red-400/70 font-normal">See you next time</p>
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

                    {/* Mobile Header & Drawer */}
                    <div className="md:hidden fixed top-0 left-0 right-0 h-[var(--topbar-h)] bg-surface border-b border-border z-50 flex items-center justify-between px-4">
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" className="text-ink" onClick={() => setIsMobileMenuOpen(true)}>
                                <Menu className="h-5 w-5" />
                            </Button>
                            <Logo collapsed={true} />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="text-ink-muted">
                                <Search className="h-4 w-4" />
                            </Button>
                            <div className="h-7 w-7 rounded-md bg-teal p-[1px]">
                                <div className="h-full w-full rounded-[5px] bg-surface flex items-center justify-center font-display font-bold text-[10px] text-ink">
                                    {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "?"}
                                </div>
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
                                    className="fixed inset-0 bg-ink/40 z-[60] md:hidden"
                                />
                                <motion.div
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="fixed inset-y-0 left-0 w-[280px] bg-sidebar border-r border-white/5 z-70 md:hidden flex flex-col shadow-2xl"
                                >
                                    <div className="h-[var(--topbar-h)] flex items-center justify-between px-5 border-b border-sidebar-border/50">
                                        <Logo color="white" />
                                        <Button variant="ghost" size="icon" className="text-sidebar-text" onClick={() => setIsMobileMenuOpen(false)}>
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </div>

                                    <div className="p-4">
                                        <WorkspaceSwitcher isCollapsed={false} />
                                    </div>

                                    <nav className="flex-1 px-3 space-y-6 overflow-y-auto scrollbar-hide pt-2">
                                        {navGroups.map((group) => (
                                            <div key={group.name} className="space-y-1">
                                                <h4 className="px-3 text-[9px] font-mono font-medium uppercase tracking-[0.15em] text-[#FDFCFA] mb-2">
                                                    {group.name}
                                                </h4>
                                                {group.items.map((item) => {
                                                    const isActive = pathname === item.href
                                                    return (
                                                        <Link key={item.href} href={item.href} className="block" onClick={() => setIsMobileMenuOpen(false)}>
                                                            <div className={`flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 ${isActive
                                                                ? "bg-white/10 text-white font-medium"
                                                                : "text-sidebar-text active:bg-white/5"
                                                                }`}>
                                                                <item.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-teal" : "text-sidebar-text"}`} />
                                                                <span className="text-[14px] truncate flex-1">{item.name}</span>
                                                                {item.badge && (
                                                                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#0E6E6A]/10 text-[#0E6E6A] border border-[#0E6E6A]/20 uppercase tracking-wider">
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

                                    <div className="p-4 border-t border-sidebar-border/30 bg-sidebar/50 mt-auto">
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start text-sidebar-text hover:text-white hover:bg-white/5 gap-3"
                                            onClick={handleSignOut}
                                        >
                                            <LogOut className="h-4 w-4" />
                                            <span className="text-sm font-medium">Sign out</span>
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
