"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, CreditCard, Bell, Shield, Mic, Plus, Mail, Lock, Camera, Globe, Loader2, RefreshCcw, Check, Sparkles as SparklesIcon, Settings as PreferenceIcon, Key, AlertTriangle, ChevronRight, Zap, ArrowUpRight, Mic2, Cpu } from "lucide-react"
import { cn } from "@/lib/utils"
import { SubscriptionPlans } from "@/components/dashboard/subscription-plans"
import { PreferencesSection } from "@/components/dashboard/settings/preferences-section"
import { ApiKeysSection } from "@/components/dashboard/settings/api-keys-section"
import { DangerZoneSection } from "@/components/dashboard/settings/danger-zone-section"
import { CreditPurchaseHistory } from "@/components/dashboard/settings/credit-purchase-history"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase-client"
import { toast } from "sonner"

import { useSearchParams } from "next/navigation"

function SettingsPage() {
    const [showPlans, setShowPlans] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [profile, setProfile] = useState<any>(null)
    const supabase = createClient()

    useEffect(() => {
        getProfile()
    }, [])

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [usage, setUsage] = useState<any>(null)

    const getProfile = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data: profileData, error: profileError } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (profileError) throw profileError
            setProfile(profileData)

            const periodStart = new Date()
            periodStart.setDate(1)
            periodStart.setHours(0, 0, 0, 0)

            const { data: usageData, error: usageError } = await supabase
                .from('usage_limits')
                .select('*')
                .eq('user_id', user.id)
                .gte('period_start', periodStart.toISOString())
                .order('period_start', { ascending: false })
                .limit(1)
                .single()

            if (usageData) setUsage(usageData)
            console.log("Fetched Usage:", usageData)

        } catch (error) {
            console.error('Error loading user data!', error)
        }
    }

    const updateProfile = async (field: string, value: string) => {
        try {
            setIsLoading(true)
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('No user')

            const updates = {
                id: user.id,
                [field]: value,
                updated_at: new Date().toISOString(),
            }

            const { error } = await supabase.from('profiles').upsert(updates)
            if (error) throw error

            setProfile({ ...profile, [field]: value })
            toast.success("Profile updated successfully")
        } catch (error) {
            toast.error('Error updating the data!')
        } finally {
            setIsLoading(false)
        }
    }

    const searchParams = useSearchParams()

    const tabMap: Record<string, string> = {
        'profile': 'profile',
        'billing': 'billing',
        'ai_models': 'ai_models',
        'general': 'preferences',
    }

    const [activeTab, setActiveTab] = useState(() => {
        const tab = searchParams.get('tab')
        return tabMap[tab || ''] || 'profile'
    })

    // Sync tab when URL param changes
    useEffect(() => {
        const tab = searchParams.get('tab')
        const mapped = tabMap[tab || ''] || 'profile'
        setActiveTab(mapped)
    }, [searchParams])

    const settingsTabs = [
        { id: "profile", label: "Profile", icon: User },
        { id: "billing", label: "Billing", icon: CreditCard },
        { id: "voice", label: "Persona", icon: Mic2 },
        { id: "ai_models", label: "AI Models", icon: Cpu },
        { id: "notifications", label: "Alerts", icon: Bell },
        { id: "preferences", label: "System", icon: PreferenceIcon },
        { id: "api", label: "API", icon: Key },
        { id: "danger", label: "Privacy", icon: AlertTriangle },
    ]

    return (
        <div className="flex-1 space-y-8 p-8 pt-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between py-2">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight">Settings</h1>
                    <p className="text-muted-foreground mt-1 font-medium">
                        Configure your account behavior and platform preferences.
                    </p>
                </div>
            </div>

            {/* Navigation Toggle */}
            <div className="flex items-center p-1 bg-muted rounded-xl border border-muted-foreground/5 overflow-x-auto no-scrollbar max-w-full">
                {settingsTabs.map((tab) => (
                    <Button
                        key={tab.id}
                        variant={activeTab === tab.id ? 'secondary' : 'ghost'}
                        size="sm"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "h-9 px-4 text-xs font-bold transition-all duration-200 gap-2 whitespace-nowrap rounded-lg",
                            activeTab === tab.id
                                ? 'bg-background shadow-sm text-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <tab.icon className="w-3.5 h-3.5" />
                        {tab.label}
                    </Button>
                ))}
            </div>

            <div className="space-y-6 pt-2">
                {activeTab === "profile" && (
                    <div className="grid gap-6 lg:grid-cols-[300px_1fr] animate-in slide-in-from-bottom-2 duration-500">
                        {/* Avatar Column */}
                        <div className="space-y-6">
                            <div className="p-8 rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl relative overflow-hidden group">
                                <div className="relative z-10 flex flex-col items-center">
                                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 self-start">Profile Image</h3>

                                    <div className="relative group/avatar">
                                        <Avatar className="h-40 w-40 border-8 border-muted/10 shadow-2xl transition-all duration-500 group-hover/avatar:border-primary/20 group-hover/avatar:scale-[1.02]">
                                            <AvatarImage src={profile?.avatar_url} />
                                            <AvatarFallback className="text-5xl font-bold text-muted-foreground/20 italic">
                                                {profile?.full_name?.[0]?.toUpperCase() || "U"}
                                            </AvatarFallback>
                                        </Avatar>
                                        <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-all duration-300 rounded-full cursor-pointer">
                                            <Camera className="h-10 w-10 text-white/90" />
                                        </button>
                                    </div>

                                    <div className="mt-8 w-full space-y-3">
                                        <Button variant="outline" size="sm" className="w-full rounded-xl h-10 font-bold border-muted/30 hover:bg-muted/50">
                                            Upload New
                                        </Button>
                                        <p className="text-[10px] text-center text-muted-foreground font-medium">
                                            Square image recommended. Max 2MB.
                                        </p>
                                    </div>
                                </div>

                                <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>

                            <div className="p-6 rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Account Health</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold">Security Level</span>
                                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none text-[9px] font-black tracking-tighter">SECURE</Badge>
                                    </div>
                                    <div className="h-1.5 w-full bg-muted/30 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[85%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Details Column */}
                        <div className="space-y-6">
                            <div className="rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden">
                                <div className="p-8 pb-4">
                                    <h3 className="text-xl font-bold tracking-tight">Personal Information</h3>
                                    <p className="text-xs text-muted-foreground font-medium mt-1">Configure how you appear across the platform.</p>
                                </div>
                                <div className="p-8 space-y-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="name" className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Full Name</Label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 transition-colors group-hover:text-primary" />
                                            <Input
                                                id="name"
                                                className="pl-12 h-12 bg-muted/20 border-muted-foreground/5 focus:bg-card transition-all rounded-xl font-medium"
                                                placeholder="Enter your name"
                                                value={profile?.full_name || ""}
                                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                                            <Input
                                                id="email"
                                                className="pl-12 h-12 bg-muted/10 border-muted-foreground/5 text-muted-foreground/60 rounded-xl cursor-not-allowed italic"
                                                value={profile?.email || ""}
                                                disabled
                                            />
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 flex items-center justify-center">
                                                <Lock className="h-3 w-3 text-muted-foreground/30" />
                                            </div>
                                        </div>
                                        <p className="text-[10px] text-muted-foreground font-medium">
                                            Managed via your secure login provider.
                                        </p>
                                    </div>
                                </div>
                                <div className="p-8 py-6 bg-muted/5 border-t border-muted/20 flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">
                                        Updated: {new Date(profile?.updated_at || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </p>
                                    <Button
                                        onClick={() => updateProfile('full_name', profile?.full_name)}
                                        disabled={isLoading}
                                        className="rounded-xl h-11 px-8 font-bold text-xs shadow-lg shadow-primary/20"
                                    >
                                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Update Profile
                                        <ChevronRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden group">
                                <div className="p-8 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                                            <Shield className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold tracking-tight text-foreground">Secure Credentials</h4>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Last active: 2 hours ago</p>
                                        </div>
                                    </div>
                                    <Button variant="secondary" className="rounded-xl h-10 px-6 font-bold text-xs hover:bg-muted/80">
                                        Upgrade Security
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "billing" && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                        {/* Current Plan Card */}
                        <div className={cn(
                            "relative overflow-hidden rounded-3xl border transition-all duration-500",
                            profile?.subscription_tier === 'enterprise'
                                ? 'border-amber-500/30 bg-linear-to-br from-amber-500/7 to-orange-500/3 shadow-[0_0_40px_rgba(245,158,11,0.05)]'
                                : 'border-white/6 bg-white/3 backdrop-blur-xl'
                        )}>
                            {profile?.subscription_tier === 'enterprise' && (
                                <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                                    <SparklesIcon className="h-32 w-32 text-amber-500 translate-x-12 -translate-y-12" />
                                </div>
                            )}

                            <div className="p-8 md:p-10">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "p-3 rounded-2xl shadow-inner-sm",
                                                profile?.subscription_tier === 'enterprise' ? 'bg-amber-500/10 text-amber-500' : 'bg-primary/10 text-primary'
                                            )}>
                                                <Zap className="w-6 h-6 fill-current" />
                                            </div>
                                            <div>
                                                <h3 className={cn(
                                                    "text-3xl font-black capitalize tracking-tight",
                                                    profile?.subscription_tier === 'enterprise' ? 'text-amber-500' : 'text-foreground'
                                                )}>
                                                    {profile?.subscription_tier === 'enterprise' ? 'Agency Elite' : (profile?.subscription_tier || 'Starter')}
                                                </h3>
                                                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mt-1">Current Membership Plan</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground">
                                            <span className="flex items-center gap-2">
                                                <Check className="w-4 h-4 text-emerald-500" />
                                                Active Status
                                            </span>
                                            <span className="w-1 h-1 rounded-full bg-muted" />
                                            <span>Next Billing: {new Date(new Date().setDate(new Date().getDate() + 30)).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        {profile?.subscription_tier !== 'enterprise' ? (
                                            <Button
                                                variant="default"
                                                onClick={() => setShowPlans(!showPlans)}
                                                className="rounded-xl h-12 px-8 font-extrabold text-xs shadow-xl shadow-primary/20"
                                            >
                                                Upgrade Now
                                                <SparklesIcon className="w-3.5 h-3.5 ml-2" />
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="outline"
                                                onClick={() => setShowPlans(!showPlans)}
                                                className="rounded-xl h-12 px-8 font-extrabold text-xs border-amber-500/20 hover:bg-amber-500/5 text-amber-600"
                                            >
                                                Exclusive Offers
                                            </Button>
                                        )}
                                        <Button
                                            variant="secondary"
                                            onClick={() => setShowPlans(!showPlans)}
                                            className="rounded-xl h-12 px-8 font-extrabold text-xs bg-muted hover:bg-muted"
                                        >
                                            Manage Billing
                                        </Button>
                                    </div>
                                </div>

                                {/* Deep Metrics */}
                                <div className="grid gap-4 md:grid-cols-3 mt-10">
                                    <div className="p-6 rounded-2xl border border-muted/20 bg-background hover:bg-muted transition-colors group/metric">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Fuel Your Growth</span>
                                            <Zap className="h-4 w-4 text-primary group-hover/metric:scale-110 transition-transform" />
                                        </div>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-3xl font-black">{usage?.posts_generated || 0}</span>
                                            <span className="text-sm font-bold text-muted-foreground/40">/ {usage?.posts_limit || 0}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-muted/20 rounded-full mt-4 overflow-hidden">
                                            <div
                                                className="h-full bg-primary transition-all duration-1000 shadow-[0_0_8px_rgba(var(--primary),0.5)]"
                                                style={{ width: `${Math.min(((usage?.posts_generated || 0) / (usage?.posts_limit || 1)) * 100, 100)}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="p-6 rounded-2xl border border-muted/20 bg-background hover:bg-muted transition-colors group/metric">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Monthly Output</span>
                                            <div className="flex items-center text-emerald-500 text-[10px] font-bold">
                                                <ArrowUpRight className="w-3 h-3 mr-0.5" />
                                                12%
                                            </div>
                                        </div>
                                        <div className="text-3xl font-black">{usage?.posts_generated || 0}</div>
                                        <p className="text-[10px] font-bold text-muted-foreground/50 mt-1 uppercase tracking-tight">Total Posts Published</p>
                                    </div>

                                    <div className="p-6 rounded-2xl border border-muted/20 bg-background hover:bg-muted transition-colors group/metric">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Visual Assets</span>
                                            <Camera className="h-4 w-4 text-muted-foreground/40 group-hover/metric:rotate-12 transition-transform" />
                                        </div>
                                        <div className="text-3xl font-black">0</div>
                                        <p className="text-[10px] font-bold text-muted-foreground/50 mt-1 uppercase tracking-tight">AI Images Generated</p>
                                    </div>
                                </div>
                            </div>

                            {showPlans && (
                                <div className="p-8 border-t border-muted/20 bg-muted animate-in slide-in-from-top-4 duration-500">
                                    <SubscriptionPlans activeTier={profile?.subscription_tier} />
                                </div>
                            )}
                        </div>

                        {/* History */}
                        <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden">
                            <div className="p-8 border-b border-muted/20 flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight">Billing History</h3>
                                    <p className="text-xs text-muted-foreground font-medium mt-1">Download and manage your past transaction receipts.</p>
                                </div>
                                <Button variant="outline" size="sm" className="rounded-xl font-bold text-xs h-9">
                                    Download CSV
                                </Button>
                            </div>
                            <div className="p-4">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 text-left border-b border-muted/10">
                                                <th className="px-6 py-4">Invoice Reference</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4">Transaction</th>
                                                <th className="px-6 py-4 text-right">Receipt</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-muted/10">
                                            {[1, 2, 3].map((i) => (
                                                <tr key={i} className="group hover:bg-muted/10 transition-colors border-none">
                                                    <td className="px-6 py-5">
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-black tracking-tight text-foreground">INV-00{2390 + i}</span>
                                                            <span className="text-[10px] text-muted-foreground font-bold">Jan {10 - i}, 2026</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none text-[9px] font-black tracking-widest px-2 py-0.5">PAID</Badge>
                                                    </td>
                                                    <td className="px-6 py-5 text-sm font-bold text-foreground/80">$49.00</td>
                                                    <td className="px-6 py-5 text-right">
                                                        <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-xl hover:bg-primary/10 hover:text-primary">
                                                            <Globe className="h-4 w-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Purchase History - Credit Top-Ups */}
                        <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden mt-6">
                            <div className="p-8 border-b border-muted/20 flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight">Credit Purchases</h3>
                                    <p className="text-xs text-muted-foreground font-medium mt-1">
                                        View your credit top-up transaction history
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl font-bold text-xs h-9"
                                    onClick={async () => {
                                        const { data: { user } } = await supabase.auth.getUser()
                                        if (!user) return

                                        const { data: purchases } = await supabase
                                            .from('purchases')
                                            .select('*')
                                            .eq('user_id', user.id)
                                            .order('created_at', { ascending: false })

                                        console.log('Purchases:', purchases)
                                        toast.success('Check console for purchases')
                                    }}
                                >
                                    Export History
                                </Button>
                            </div>
                            <CreditPurchaseHistory />
                        </div>
                    </div>
                )}

                {activeTab === "voice" && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-bold tracking-tight">Active Personas</h2>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Select the tone and style your AI should adopt for publishing.</p>
                            </div>
                            <Button className="rounded-xl font-bold text-xs h-10 px-6"><Plus className="w-4 h-4 mr-2" /> Create New Persona</Button>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Active Voice */}
                            <div className="rounded-3xl border border-primary/30 bg-primary/3 p-8 cursor-pointer hover:border-primary/50 transition-all group relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6">
                                    <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[9px] font-black tracking-widest px-2 py-0.5">ACTIVE</Badge>
                                </div>
                                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-inner-sm group-hover:scale-110 transition-transform duration-500">
                                    <Mic2 className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold tracking-tight">Professional Elite</h3>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Authoritative, data-driven, and highly sophisticated tone.</p>

                                <div className="mt-6 p-4 rounded-xl bg-background border border-primary/10 italic text-[11px] text-muted-foreground/80 leading-relaxed group-hover:text-foreground transition-colors">
                                    &quot;The data suggests a significant uptrend in Q4, indicating robust market health and systemic resilience.&quot;
                                </div>

                                <div className="mt-8 flex items-center justify-between">
                                    <Button variant="ghost" size="sm" className="h-8 px-4 rounded-lg font-bold text-[10px] text-primary hover:bg-primary/5">CONFIGURE</Button>
                                    <PreferenceIcon className="w-4 h-4 text-muted-foreground/20" />
                                </div>
                            </div>

                            {/* Secondary Voice */}
                            <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl p-8 cursor-pointer hover:border-orange-500/30 transition-all group">
                                <div className="h-14 w-14 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-6 shadow-inner-sm group-hover:scale-110 transition-transform duration-500">
                                    <SparklesIcon className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-bold tracking-tight">Viral & Witty</h3>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Engaging, lighthearted, and optimized for social traction.</p>

                                <div className="mt-6 p-4 rounded-xl bg-muted/20 border border-muted/10 italic text-[11px] text-muted-foreground/60 leading-relaxed">
                                    &quot;Who knew charts could be this sexy? Q4 is looking absolutely fire! &#x1F525; &#x1F680;&quot;
                                </div>

                                <div className="mt-8">
                                    <Button variant="outline" size="sm" className="w-full h-10 rounded-xl font-bold text-[10px] border-muted/30 hover:bg-muted/50">ACTIVATE PERSONA</Button>
                                </div>
                            </div>

                            {/* Add New Placeholder */}
                            <div className="rounded-3xl border-2 border-dashed border-muted/20 flex flex-col items-center justify-center text-center p-8 cursor-pointer hover:bg-muted/10 transition-all group">
                                <div className="h-16 w-16 rounded-full bg-muted/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary/10 group-hover:text-primary">
                                    <Plus className="h-8 w-8" />
                                </div>
                                <h3 className="font-bold tracking-tight">Train Custom AI</h3>
                                <p className="text-[11px] text-muted-foreground font-medium mt-2 max-w-40">Provide your own blog samples to clone your writing style.</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "notifications" && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
                        <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden">
                            <div className="p-8 border-b border-muted/20">
                                <h3 className="text-xl font-bold tracking-tight">Email Notifications</h3>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Choose which updates you want delivered to your inbox.</p>
                            </div>
                            <div className="divide-y divide-muted/10">
                                {[
                                    { title: "Product Innovations", desc: "Latest news, feature drops, and platform improvements.", checked: true, icon: SparklesIcon },
                                    { title: "Growth Insights", desc: "Tips, tricks, and strategic offers to scale your reach.", checked: false, icon: ArrowUpRight },
                                    { title: "Security Protocols", desc: "Critical alerts regarding your account security status.", checked: true, disabled: true, icon: Shield }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-8 hover:bg-muted/5 transition-colors group">
                                        <div className="flex items-start gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-muted/20 flex items-center justify-center text-muted-foreground/60 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="space-y-1">
                                                <Label className="text-sm font-black tracking-tight cursor-pointer">{item.title}</Label>
                                                <p className="text-[11px] text-muted-foreground font-medium max-w-[90%]">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                        <Switch defaultChecked={item.checked} disabled={item.disabled} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/6 bg-white/3 backdrop-blur-xl overflow-hidden">
                            <div className="p-8 border-b border-muted/20">
                                <h3 className="text-xl font-bold tracking-tight">Performance Alerts</h3>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Automated system triggers based on account activity.</p>
                            </div>
                            <div className="divide-y divide-muted/10">
                                {[
                                    { title: "Credit Depletion", desc: "Auto-notify when account falls below 10% credit threshold.", checked: true, icon: Zap },
                                    { title: "Publishing Success", desc: "Receive confirmation for every successful automated post.", checked: true, icon: Check }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-8 hover:bg-muted/5 transition-colors group">
                                        <div className="flex items-start gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-muted/20 flex items-center justify-center text-muted-foreground/60 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="space-y-1">
                                                <Label className="text-sm font-black tracking-tight cursor-pointer">{item.title}</Label>
                                                <p className="text-[11px] text-muted-foreground font-medium max-w-[90%]">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                        <Switch defaultChecked={item.checked} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "ai_models" && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500 max-w-3xl">
                        <div>
                            <h2 className="text-2xl font-black mb-2">AI Models & Usage</h2>
                            <p className="text-muted-foreground">
                                View which AI models are being used for your content generation
                            </p>
                        </div>

                        <Card className="p-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between pb-4 border-b border-muted/20">
                                    <div>
                                        <h3 className="font-bold">Content Generation</h3>
                                        <p className="text-sm text-muted-foreground">AI model for blog post writing</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">Claude Sonnet 4.6</div>
                                        <div className="text-xs text-muted-foreground">Anthropic</div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pb-4 border-b border-muted/20">
                                    <div>
                                        <h3 className="font-bold">Image Generation</h3>
                                        <p className="text-sm text-muted-foreground">AI model for featured images</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">
                                            {profile?.subscription_tier === 'starter' && 'FLUX Schnell'}
                                            {profile?.subscription_tier === 'pro' && 'FLUX Dev'}
                                            {profile?.subscription_tier === 'enterprise' && 'FLUX Pro'}
                                            {(!profile?.subscription_tier || profile?.subscription_tier === 'free') && 'Unsplash (Stock)'}
                                        </div>
                                        <div className="text-xs text-muted-foreground">Black Forest Labs</div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pb-4 border-b border-muted/20">
                                    <div>
                                        <h3 className="font-bold">Research & SEO</h3>
                                        <p className="text-sm text-muted-foreground">Topic research and optimization</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">Claude Haiku 4.5</div>
                                        <div className="text-xs text-muted-foreground">Anthropic</div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold">Text in Images</h3>
                                        <p className="text-sm text-muted-foreground">For lists, quotes, stats</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">Ideogram v2</div>
                                        <div className="text-xs text-muted-foreground">Ideogram AI</div>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <div className="p-4 bg-muted/50 rounded-xl border border-muted/20">
                            <p className="text-sm text-muted-foreground">
                                <strong className="text-foreground">Automatic Optimization:</strong> MyNextBlog intelligently selects the best AI model for each task. You get premium AI-generated content and images without thinking about model selection.
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === "preferences" && (
                    <div className="animate-in slide-in-from-bottom-2 duration-500">
                        <PreferencesSection />
                    </div>
                )}

                {activeTab === "api" && (
                    <div className="animate-in slide-in-from-bottom-2 duration-500">
                        <ApiKeysSection />
                    </div>
                )}

                {activeTab === "danger" && (
                    <div className="animate-in slide-in-from-bottom-2 duration-500">
                        <DangerZoneSection />
                    </div>
                )}
            </div>
        </div>
    )
}

import { Suspense } from "react"

export default function SettingsPageWrapper() {
    return (
        <Suspense fallback={null}>
            <SettingsPage />
        </Suspense>
    )
}
