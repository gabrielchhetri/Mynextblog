"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase-client"
import {
    Loader2, CheckCircle2, AlertCircle, Globe,
    ArrowLeft, ArrowRight, ExternalLink, Eye, EyeOff, Copy
} from "lucide-react"
import {
    SiWordpress, SiWebflow,
    SiSubstack, SiDevdotto, SiX,
} from "@icons-pack/react-simple-icons"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface ConnectionDialogProps {
    platform: string
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    onSuccess: () => void
}

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
    WordPress: <SiWordpress className="w-6 h-6" />,
    Ghost: <span className="text-lg font-black">G</span>,
    Webflow: <SiWebflow className="w-6 h-6" />,
    Hashnode: <span className="text-lg font-black">#</span>,
    Substack: <SiSubstack className="w-6 h-6" />,
    "Dev.to": <SiDevdotto className="w-6 h-6" />,
    LinkedIn: <span className="text-lg font-black">in</span>,
    "Twitter/X": <SiX className="w-6 h-6" />,
}

const PLATFORM_INSTRUCTIONS: Record<string, {
    steps: Array<{ title: string; description: string; link?: { label: string; url: string } }>
    color: string
    icon?: string
}> = {
    WordPress: {
        color: "bg-[#21759b]",
        steps: [
            {
                title: "Find your Site URL",
                description: "Your WordPress site URL is the address of your blog, e.g. https://yourblog.com. Make sure it includes https://.",
            },
            {
                title: "Generate an Application Password",
                description: "Go to WP Admin → Users → Your Profile → scroll to Application Passwords. Enter 'MyNextBlog' as the name and click Add New.",
                link: { label: "Open WP Admin", url: "/wp-admin/profile.php" }
            },
            {
                title: "Paste credentials below",
                description: "Enter your WordPress username (not email) and the generated application password exactly as shown.",
            }
        ]
    },
    Ghost: {
        color: "bg-[#15171a]",
        icon: "G",
        steps: [
            {
                title: "Open Ghost Admin",
                description: "Log into your Ghost admin panel at yourblog.ghost.io/ghost or your custom domain.",
            },
            {
                title: "Create an Admin API Key",
                description: "Go to Settings → Integrations → Add custom integration. Name it 'MyNextBlog' and copy the Admin API Key.",
                link: { label: "Ghost Integration Docs", url: "https://ghost.org/docs/admin-api/" }
            },
            {
                title: "Paste credentials below",
                description: "Enter your Ghost site URL and the Admin API Key you just generated.",
            }
        ]
    },
    LinkedIn: {
        color: "bg-[#0077b5]",
        icon: "in",
        steps: [
            {
                title: "Create a LinkedIn App",
                description: "Go to LinkedIn Developer Portal and create a new app for MyNextBlog.",
                link: { label: "LinkedIn Developer Portal", url: "https://www.linkedin.com/developers/apps" }
            },
            {
                title: "Get your Access Token",
                description: "Under your app's Auth tab, generate an access token with r_liteprofile and w_member_social permissions.",
            },
            {
                title: "Paste your token below",
                description: "Copy and paste your LinkedIn access token. It will be stored securely.",
            }
        ]
    },
    "Twitter/X": {
        color: "bg-black",
        steps: [
            {
                title: "Create a Twitter Developer App",
                description: "Go to the Twitter Developer Portal and create a new project and app.",
                link: { label: "Twitter Developer Portal", url: "https://developer.twitter.com/en/portal/dashboard" }
            },
            {
                title: "Generate a Bearer Token",
                description: "Under your app's Keys and Tokens tab, generate a Bearer Token with read and write permissions.",
            },
            {
                title: "Paste your token below",
                description: "Copy and paste your Bearer Token. It will be encrypted and stored securely.",
            }
        ]
    },
    Webflow: {
        color: "bg-[#4353ff]",
        icon: "Wf",
        steps: [
            {
                title: "Open Webflow Dashboard",
                description: "Log into your Webflow account and go to Account Settings → Integrations.",
                link: { label: "Webflow Dashboard", url: "https://webflow.com/dashboard" }
            },
            {
                title: "Generate an API Token",
                description: "Under Integrations, click Generate API Token. Give it a name like 'MyNextBlog' and copy the token.",
            },
            {
                title: "Find your Site ID",
                description: "Go to your site's Project Settings → General. Your Site ID is listed there. Paste both below.",
            }
        ]
    },
    Hashnode: {
        color: "bg-[#2962FF]",
        icon: "H",
        steps: [
            {
                title: "Get your Hashnode API Key",
                description: "Log into Hashnode and go to Account Settings → Developer. Click 'Generate New Token' and give it a name like 'MyNextBlog'.",
                link: { label: "Hashnode Developer Settings", url: "https://hashnode.com/settings/developer" }
            },
            {
                title: "Find your Publication ID",
                description: "Go to your Hashnode blog dashboard. Your Publication ID is in the URL: hashnode.com/[publication-id]/dashboard.",
            },
            {
                title: "Paste credentials below",
                description: "Enter your Hashnode API token and Publication ID. Posts will be published to your Hashnode blog automatically.",
            }
        ]
    },
    Substack: {
        color: "bg-[#FF6719]",
        icon: "S",
        steps: [
            {
                title: "Note: Substack has no public API",
                description: "Substack doesn't currently offer an official API for third-party publishing. MyNextBlog uses email-to-post integration as a workaround.",
            },
            {
                title: "Enable email publishing",
                description: "In your Substack dashboard, go to Settings → Email. Enable 'Publish via email' and copy your unique publishing email address.",
                link: { label: "Substack Settings", url: "https://substack.com/publish/settings" }
            },
            {
                title: "Paste your publishing email",
                description: "Enter the unique email address Substack gave you. MyNextBlog will send posts to this address to publish them.",
            }
        ]
    },
    "Dev.to": {
        color: "bg-[#0a0a0a]",
        steps: [
            {
                title: "Generate a Dev.to API Key",
                description: "Log into Dev.to and go to Settings → Extensions → DEV API Keys. Click 'Generate API Key' and name it 'MyNextBlog'.",
                link: { label: "Dev.to API Settings", url: "https://dev.to/settings/extensions" }
            },
            {
                title: "Copy your API key",
                description: "Copy the generated API key. It will only be shown once so make sure to copy it before closing the page.",
            },
            {
                title: "Paste your API key below",
                description: "Enter your Dev.to API key. MyNextBlog will publish articles to your Dev.to account automatically.",
            }
        ]
    }
}

function PasswordInput({ value, onChange, placeholder, id }: {
    value: string
    onChange: (v: string) => void
    placeholder?: string
    id?: string
}) {
    const [show, setShow] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(value)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="relative">
            <Input
                id={id}
                type={show ? "text" : "password"}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="pr-20 font-mono text-xs"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                    type="button"
                    onClick={handleCopy}
                    className="p-1.5 rounded hover:bg-muted transition-colors"
                >
                    {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-teal" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
                </button>
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="p-1.5 rounded hover:bg-muted transition-colors"
                >
                    {show ? <EyeOff className="h-3.5 w-3.5 text-muted-foreground" /> : <Eye className="h-3.5 w-3.5 text-muted-foreground" />}
                </button>
            </div>
        </div>
    )
}

export function ConnectionDialog({ platform, isOpen, onOpenChange, onSuccess }: ConnectionDialogProps) {
    const [step, setStep] = useState(0) // 0 = instructions, 1 = credentials, 2 = test
    const [isLoading, setIsLoading] = useState(false)
    const [isTesting, setIsTesting] = useState(false)
    const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [formData, setFormData] = useState<any>({ authMethod: "app_password" })
    const [error, setError] = useState<string | null>(null)
    const [selectedPlatformInternal, setSelectedPlatformInternal] = useState(platform)
    const supabase = createClient()

    // Sync prop changes to state
    useEffect(() => {
        setSelectedPlatformInternal(platform)
    }, [platform])

    const activePlatform = selectedPlatformInternal || platform
    const info = PLATFORM_INSTRUCTIONS[activePlatform]
    const totalSteps = 3

    const handleClose = () => {
        setStep(0)
        setSelectedPlatformInternal(platform) // reset to prop value
        setFormData({ authMethod: "app_password" })
        setTestResult(null)
        setError(null)
        onOpenChange(false)
    }

    const handleTestConnection = async () => {
        setIsTesting(true)
        setTestResult(null)
        setError(null)
        try {
            const response = await fetch("/api/publish/test", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    platform: activePlatform,
                    credentials: {
                        url: formData.url,
                        username: formData.username,
                        password: formData.password,
                        authMethod: formData.authMethod,
                        apiKey: formData.apiKey,
                        token: formData.token,
                        siteId: formData.siteId
                    }
                })
            })
            const result = await response.json()
            setTestResult(result)
            if (!result.success) setError(result.message)
        } catch {
            setError("Failed to reach connection test service")
        } finally {
            setIsTesting(false)
        }
    }

    const handleSave = async () => {
        setIsLoading(true)
        setError(null)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Not authenticated")

            let credentials = {}
            let site_url = ""
            let display_name = ""



            if (activePlatform === "WordPress") {
                if (!formData.url) throw new Error("Site URL is required")
                site_url = formData.url
                display_name = formData.url.replace(/https?:\/\//, '').replace(/\/$/, '')
                credentials = {
                    url: formData.url,
                    authMethod: formData.authMethod,
                    ...(formData.authMethod === "app_password"
                        ? { username: formData.username, password: formData.password }
                        : { apiKey: formData.apiKey })
                }
            } else if (activePlatform === "Ghost") {
                if (!formData.url || !formData.apiKey) throw new Error("URL and Admin API Key are required")
                site_url = formData.url
                display_name = formData.url.replace(/https?:\/\//, '').replace(/\/$/, '')
                credentials = { url: formData.url, apiKey: formData.apiKey }
            } else if (activePlatform === "LinkedIn") {
                if (!formData.token) throw new Error("Access Token is required")
                display_name = "LinkedIn Profile"
                credentials = { token: formData.token }
            } else if (activePlatform === "Twitter/X") {
                if (!formData.token) throw new Error("API Token is required")
                display_name = "Twitter/X Account"
                credentials = { token: formData.token }
            } else if (activePlatform === "Webflow") {
                if (!formData.token || !formData.siteId) throw new Error("API Token and Site ID are required")
                display_name = `Webflow ${formData.siteId}`
                credentials = { token: formData.token, siteId: formData.siteId }
            } else if (activePlatform === "Hashnode") {
                if (!formData.token || !formData.publicationId) throw new Error("API Token and Publication ID are required")
                display_name = formData.publicationId
                credentials = { token: formData.token, publicationId: formData.publicationId }
            } else if (activePlatform === "Substack") {
                if (!formData.email) throw new Error("Publishing email is required")
                display_name = formData.email
                credentials = { email: formData.email }
            } else if (activePlatform === "Dev.to") {
                if (!formData.token) throw new Error("API Key is required")
                display_name = "Dev.to Account"
                credentials = { token: formData.token }
            }

            // Save via server API (credentials encrypted server-side)
            const res = await fetch("/api/connections", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    platform: activePlatform.toLowerCase(),
                    site_url,
                    display_name,
                    credentials,
                }),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || "Failed to save connection")
            }

            toast.success(`${activePlatform} connected successfully!`)
            onSuccess()
            handleClose()
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    const canProceed = () => {
        if (step === 0 && !activePlatform) return false
        if (step === 0) return true
        if (step === 1) {
            if (activePlatform === "WordPress") return !!formData.url
            if (activePlatform === "Ghost") return !!formData.url && !!formData.apiKey
            if (activePlatform === "LinkedIn" || activePlatform === "Twitter/X") return !!formData.token
            if (activePlatform === "Webflow") return !!formData.token && !!formData.siteId
            if (activePlatform === "Hashnode") return !!formData.token && !!formData.publicationId
            if (activePlatform === "Substack") return !!formData.email
            if (activePlatform === "Dev.to") return !!formData.token
        }
        return true
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden rounded-2xl">
                {/* Header */}
                <div className={cn("p-6 text-white relative overflow-hidden", info?.color || "bg-zinc-800")}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="relative flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center text-white">
                            {PLATFORM_ICONS[activePlatform] || <span className="text-lg font-black">{activePlatform?.charAt(0) || "+"}</span>}
                        </div>
                        <div>
                            <DialogTitle className="text-white text-lg font-black">
                                Connect {activePlatform || "Platform"}
                            </DialogTitle>
                            <p className="text-white/60 text-xs font-medium mt-0.5">
                                Step {step + 1} of {totalSteps}
                            </p>
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div className="relative mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white rounded-full transition-all duration-500"
                            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Step 0: Platform Picker */}
                    {step === 0 && !activePlatform && (
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground font-medium">
                                Choose a platform to connect:
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { name: "WordPress", color: "bg-[#21759b]", icon: "W" },
                                    { name: "Ghost", color: "bg-[#15171a]", icon: "G" },
                                    { name: "Webflow", color: "bg-[#4353ff]", icon: "Wf" },
                                    { name: "Hashnode", color: "bg-[#2962FF]", icon: "H" },
                                    { name: "Substack", color: "bg-[#FF6719]", icon: "S" },
                                    { name: "Dev.to", color: "bg-[#0a0a0a]", icon: "DEV" },
                                    { name: "LinkedIn", color: "bg-[#0077b5]", icon: "in" },
                                    { name: "Twitter/X", color: "bg-black", icon: "X" },
                                ].map((p) => (
                                    <button
                                        key={p.name}
                                        onClick={() => {
                                            setSelectedPlatformInternal(p.name)
                                            setStep(0)
                                        }}
                                        className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/50 transition-all text-left group"
                                    >
                                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-white shrink-0 ${p.color}`}>
                                            {PLATFORM_ICONS[p.name] || <span className="text-[11px] font-black">{p.icon}</span>}
                                        </div>
                                        <span className="text-xs font-bold text-ink group-hover:text-primary transition-colors">
                                            {p.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 0: Instructions */}
                    {step === 0 && info && (
                        <div className="space-y-4">
                            <p className="text-xs text-muted-foreground font-medium">
                                Follow these steps to connect your {activePlatform} account to MyNextBlog.
                            </p>
                            {info.steps.map((s, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="h-7 w-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-black text-primary shrink-0 mt-0.5">
                                        {i + 1}
                                    </div>
                                    <div className="space-y-1 flex-1">
                                        <p className="text-sm font-bold text-foreground">{s.title}</p>
                                        <p className="text-xs text-muted-foreground leading-relaxed">{s.description}</p>
                                        {s.link && (
                                            <a
                                                href={s.link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-xs text-primary font-bold hover:underline mt-1"
                                            >
                                                <ExternalLink className="h-3 w-3" />
                                                {s.link.label}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Step 1: Credentials */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <p className="text-xs text-muted-foreground font-medium">
                                Enter your {activePlatform} credentials. They are encrypted before being stored.
                            </p>

                            {activePlatform === "WordPress" && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="url" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Site URL
                                        </Label>
                                        <Input
                                            id="url"
                                            placeholder="https://yourblog.com"
                                            value={formData.url || ""}
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                        />
                                    </div>
                                    <Tabs value={formData.authMethod} onValueChange={(v) => setFormData({ ...formData, authMethod: v })}>
                                        <TabsList className="grid w-full grid-cols-2">
                                            <TabsTrigger value="app_password">App Password</TabsTrigger>
                                            <TabsTrigger value="native_plugin">Native Plugin</TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="app_password" className="space-y-4 pt-4">
                                            <div className="space-y-2">
                                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Username</Label>
                                                <Input
                                                    placeholder="your-wp-username"
                                                    value={formData.username || ""}
                                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Application Password</Label>
                                                <PasswordInput
                                                    value={formData.password || ""}
                                                    onChange={(v) => setFormData({ ...formData, password: v })}
                                                    placeholder="xxxx xxxx xxxx xxxx xxxx xxxx"
                                                />
                                                <p className="text-[10px] text-muted-foreground">
                                                    WP Admin → Users → Profile → Application Passwords
                                                </p>
                                            </div>
                                        </TabsContent>
                                        <TabsContent value="native_plugin" className="space-y-4 pt-4">
                                            <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
                                                <p className="text-xs font-bold flex items-center gap-1.5">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                                                    Recommended method
                                                </p>
                                                <ul className="text-[11px] text-muted-foreground space-y-1 list-disc pl-4">
                                                    <li>One-click automated setup</li>
                                                    <li>Full content refresh data syncing</li>
                                                    <li>More reliable image uploads</li>
                                                </ul>
                                                <Button variant="outline" size="sm" className="w-full mt-2 text-xs">
                                                    Download Plugin (.zip)
                                                </Button>
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Plugin API Key</Label>
                                                <PasswordInput
                                                    value={formData.apiKey || ""}
                                                    onChange={(v) => setFormData({ ...formData, apiKey: v })}
                                                    placeholder="Paste key from plugin settings"
                                                />
                                            </div>
                                        </TabsContent>
                                    </Tabs>
                                </div>
                            )}

                            {activePlatform === "Ghost" && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Ghost Site URL</Label>
                                        <Input
                                            placeholder="https://yourblog.ghost.io"
                                            value={formData.url || ""}
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Admin API Key</Label>
                                        <PasswordInput
                                            value={formData.apiKey || ""}
                                            onChange={(v) => setFormData({ ...formData, apiKey: v })}
                                            placeholder="Paste Admin API Key"
                                        />
                                        <p className="text-[10px] text-muted-foreground">
                                            Ghost Admin → Settings → Integrations → Add custom integration
                                        </p>
                                    </div>
                                </div>
                            )}

                            {(activePlatform === "LinkedIn" || activePlatform === "Twitter/X") && (
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                        {activePlatform} Access Token
                                    </Label>
                                    <PasswordInput
                                        value={formData.token || ""}
                                        onChange={(v) => setFormData({ ...formData, token: v })}
                                        placeholder={`Paste your ${activePlatform} access token`}
                                    />
                                </div>
                            )}

                            {activePlatform === "Webflow" && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">API Token</Label>
                                        <PasswordInput
                                            value={formData.token || ""}
                                            onChange={(v) => setFormData({ ...formData, token: v })}
                                            placeholder="Paste Webflow API Token"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Site ID</Label>
                                        <Input
                                            placeholder="Enter Webflow Site ID"
                                            value={formData.siteId || ""}
                                            onChange={(e) => setFormData({ ...formData, siteId: e.target.value })}
                                        />
                                        <p className="text-[10px] text-muted-foreground">
                                            Webflow Dashboard → Project Settings → General
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activePlatform === "Hashnode" && (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">API Token</Label>
                                        <PasswordInput
                                            value={formData.token || ""}
                                            onChange={(v) => setFormData({ ...formData, token: v })}
                                            placeholder="Paste your Hashnode API token"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Publication ID</Label>
                                        <Input
                                            placeholder="e.g. yourname.hashnode.dev"
                                            value={formData.publicationId || ""}
                                            onChange={(e) => setFormData({ ...formData, publicationId: e.target.value })}
                                        />
                                        <p className="text-[10px] text-muted-foreground">
                                            Found in your Hashnode dashboard URL
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activePlatform === "Substack" && (
                                <div className="space-y-4">
                                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                                        <p className="text-xs font-bold text-amber-600">Email-to-post method</p>
                                        <p className="text-[11px] text-amber-600/80 mt-1">
                                            Substack doesn&apos;t have a public API. Posts are sent via your unique publishing email.
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Publishing Email</Label>
                                        <Input
                                            placeholder="publish-xxxx@substack.com"
                                            value={formData.email || ""}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                        <p className="text-[10px] text-muted-foreground">
                                            Substack Dashboard → Settings → Email → Publish via email
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activePlatform === "Dev.to" && (
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">API Key</Label>
                                    <PasswordInput
                                        value={formData.token || ""}
                                        onChange={(v) => setFormData({ ...formData, token: v })}
                                        placeholder="Paste your Dev.to API key"
                                    />
                                    <p className="text-[10px] text-muted-foreground">
                                        Dev.to Settings → Extensions → DEV API Keys
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 2: Test & Save */}
                    {step === 2 && (
                        <div className="space-y-4">
                            <p className="text-xs text-muted-foreground font-medium">
                                Test your connection before saving to make sure everything is working.
                            </p>

                            {!testResult ? (
                                <div className="flex flex-col items-center gap-4 py-6">
                                    <div className={cn(
                                        "h-20 w-20 rounded-2xl flex items-center justify-center text-white shadow-xl",
                                        info?.color || "bg-zinc-800"
                                    )}>
                                        {PLATFORM_ICONS[activePlatform] || <span className="text-2xl font-black">{activePlatform.charAt(0)}</span>}
                                    </div>
                                    <div className="text-center space-y-1">
                                        <p className="text-sm font-bold">Ready to test</p>
                                        <p className="text-xs text-muted-foreground">
                                            Click below to verify your {activePlatform} credentials
                                        </p>
                                    </div>
                                    <Button
                                        className="w-full h-11 rounded-xl font-bold text-xs"
                                        onClick={handleTestConnection}
                                        disabled={isTesting}
                                    >
                                        {isTesting
                                            ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Testing Connection...</>
                                            : <><Globe className="w-4 h-4 mr-2" /> Test Connection</>
                                        }
                                    </Button>
                                </div>
                            ) : (
                                <div className={cn(
                                    "p-5 rounded-2xl border flex items-start gap-4",
                                    testResult.success
                                        ? "bg-emerald-500/10 border-emerald-500/20"
                                        : "bg-red-500/10 border-red-500/20"
                                )}>
                                    {testResult.success
                                        ? <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                                        : <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                                    }
                                    <div>
                                        <p className={cn(
                                            "text-sm font-bold",
                                            testResult.success ? "text-emerald-600" : "text-red-600"
                                        )}>
                                            {testResult.success ? "Connection Successful!" : "Connection Failed"}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">{testResult.message}</p>
                                        {!testResult.success && (
                                            <button
                                                onClick={() => setTestResult(null)}
                                                className="text-xs text-primary font-bold hover:underline mt-2"
                                            >
                                                Try again
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Error */}
                    {error && !testResult && (
                        <div className="p-3 rounded-xl bg-red-500/10 text-red-600 text-xs flex items-center gap-2 border border-red-500/20">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center gap-3 pt-2">
                        {step > 0 && (
                            <Button
                                variant="outline"
                                onClick={() => setStep(s => s - 1)}
                                className="h-11 px-5 rounded-xl font-bold text-xs"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back
                            </Button>
                        )}
                        {step < 2 ? (
                            <Button
                                className="flex-1 h-11 rounded-xl font-bold text-xs"
                                onClick={() => setStep(s => s + 1)}
                                disabled={!canProceed()}
                            >
                                Continue
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        ) : (
                            <Button
                                className="flex-1 h-11 rounded-xl font-bold text-xs"
                                onClick={handleSave}
                                disabled={isLoading || testResult?.success === false}
                            >
                                {isLoading
                                    ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Saving...</>
                                    : <><CheckCircle2 className="w-4 h-4 mr-2" /> Save Connection</>
                                }
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
