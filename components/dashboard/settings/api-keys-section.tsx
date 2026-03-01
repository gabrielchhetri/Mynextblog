"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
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
import { Key, Plus, Copy, Trash2, Eye, EyeOff, Clock, Activity, Palette, Globe, FileText, Moon, Sun, Monitor, Check, RefreshCcw, Shield, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface ApiKey {
    id: string
    name: string
    key: string
    createdAt: Date
    lastUsed?: Date
    scopes: string[]
}

// Mock API keys
const mockApiKeys: ApiKey[] = [
    {
        id: "1",
        name: "Production App",
        key: "ab_live_sk_1234567890abcdef",
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        lastUsed: new Date(Date.now() - 2 * 60 * 60 * 1000),
        scopes: ["read", "write"],
    },
    {
        id: "2",
        name: "Development",
        key: "ab_test_sk_0987654321fedcba",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        lastUsed: new Date(Date.now() - 24 * 60 * 60 * 1000),
        scopes: ["read"],
    },
]

export function ApiKeysSection() {
    const [apiKeys, setApiKeys] = useState<ApiKey[]>(mockApiKeys)
    const [newKeyName, setNewKeyName] = useState("")
    const [showCreateDialog, setShowCreateDialog] = useState(false)
    const [newKey, setNewKey] = useState<string | null>(null)
    const [keyToRevoke, setKeyToRevoke] = useState<string | null>(null)
    const [showRevokeDialog, setShowRevokeDialog] = useState(false)
    const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())

    const generateKey = () => {
        const key = `ab_live_sk_${Math.random().toString(36).substring(2, 18)}`
        const newApiKey: ApiKey = {
            id: Math.random().toString(),
            name: newKeyName || "Untitled Key",
            key,
            createdAt: new Date(),
            scopes: ["read", "write"],
        }
        setApiKeys([...apiKeys, newApiKey])
        setNewKey(key)
        setNewKeyName("")
        toast.success("API key created!")
    }

    const copyToClipboard = (key: string) => {
        navigator.clipboard.writeText(key)
        toast.success("API key copied to clipboard!")
    }

    const revokeKey = () => {
        if (keyToRevoke) {
            setApiKeys(apiKeys.filter(k => k.id !== keyToRevoke))
            setKeyToRevoke(null)
            setShowRevokeDialog(false)
            toast.success("API key revoked!")
        }
    }

    const toggleKeyVisibility = (id: string) => {
        const newVisible = new Set(visibleKeys)
        if (newVisible.has(id)) {
            newVisible.delete(id)
        } else {
            newVisible.add(id)
        }
        setVisibleKeys(newVisible)
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
            <div className="rounded-3xl border border-muted/30 bg-card overflow-hidden group">
                <div className="p-8 border-b border-muted/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                            <Key className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Programmatic Access</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Generate secure API keys to integrate with external workflows.</p>
                        </div>
                    </div>
                    <Button onClick={() => setShowCreateDialog(true)} className="rounded-xl font-bold text-xs h-10 px-6 shadow-lg shadow-primary/20">
                        <Plus className="w-4 h-4 mr-2" />
                        Provision Key
                    </Button>
                </div>

                <div className="p-4">
                    {apiKeys.length === 0 ? (
                        <div className="py-12 flex flex-col items-center text-center">
                            <div className="h-16 w-16 rounded-full bg-muted/20 flex items-center justify-center mb-4">
                                <Key className="h-8 w-8 text-muted-foreground/40" />
                            </div>
                            <h4 className="font-bold tracking-tight text-muted-foreground">No active keys found</h4>
                            <p className="text-[11px] text-muted-foreground/60 max-w-[200px] mt-2">Generate your first key to start using the API.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-muted/10">
                            {apiKeys.map((apiKey) => (
                                <div key={apiKey.id} className="p-6 hover:bg-muted/5 transition-colors group">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div className="space-y-2 flex-grow max-w-2xl">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-black tracking-tight">{apiKey.name}</span>
                                                <Badge variant="secondary" className="bg-muted/20 text-muted-foreground border-none text-[8px] font-black tracking-widest px-1.5 py-0">v1.2</Badge>
                                            </div>
                                            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground border-y border-muted/30 py-6 bg-background rounded-xl">
                                                <code className="text-xs font-mono text-muted-foreground truncate">
                                                    {visibleKeys.has(apiKey.id) ? apiKey.key : apiKey.key.replace(/./g, "*").substring(0, 32)}
                                                </code>
                                                <div className="flex items-center gap-1 shrink-0">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-lg hover:bg-background"
                                                        onClick={() => toggleKeyVisibility(apiKey.id)}
                                                    >
                                                        {visibleKeys.has(apiKey.id) ? (
                                                            <EyeOff className="h-3.5 w-3.5" />
                                                        ) : (
                                                            <Eye className="h-3.5 w-3.5" />
                                                        )}
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 rounded-lg hover:bg-background"
                                                        onClick={() => copyToClipboard(apiKey.key)}
                                                    >
                                                        <Copy className="h-3.5 w-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-medium">
                                                <span className="flex items-center gap-1">
                                                    <Shield className="w-3 h-3" />
                                                    Full Access
                                                </span>
                                                <span className="w-1 h-1 rounded-full bg-muted/40" />
                                                <span>Created {new Date(apiKey.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-9 px-4 rounded-lg font-bold text-[10px] text-destructive hover:bg-destructive/10"
                                                onClick={() => {
                                                    setKeyToRevoke(apiKey.id)
                                                    setShowRevokeDialog(true)
                                                }}
                                            >
                                                REVOKE
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <CardFooter className="border-t bg-muted">
                    <p className="text-xs text-muted-foreground">
                        API keys provide full access to your account via the API. Keep them secure and never share them publicly.
                    </p>
                </CardFooter>
            </div>

            {/* API Documentation Link */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">API Documentation</CardTitle>
                    <CardDescription>
                        Learn how to use our API to automate content creation and publishing.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" onClick={() => window.open('/docs/api', '_blank')}>
                        View API Docs
                    </Button>
                </CardContent>
            </Card>

            {/* Create API Key Dialog */}
            <Dialog open={showCreateDialog} onOpenChange={(open) => { setShowCreateDialog(open); if (!open) setNewKey(null); }}>
                <DialogContent className="rounded-3xl border-muted/20 bg-card">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold tracking-tight">{newKey ? "Secret Key Provisioned" : "Provision New Access Key"}</DialogTitle>
                        <DialogDescription className="text-xs font-medium text-muted-foreground">
                            {newKey
                                ? "This is your only chance to capture this key. Store it securely."
                                : "Define a unique identifier for this programmatic connection."}
                        </DialogDescription>
                    </DialogHeader>
                    {newKey ? (
                        <div className="space-y-6">
                            <div className="p-4 bg-muted border border-muted/20 rounded-2xl font-mono text-xs break-all leading-relaxed shadow-inner-sm">
                                {newKey}
                            </div>
                            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
                                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                <p className="text-[11px] text-amber-600 font-bold leading-tight">
                                    CRITICAL: Once you close this window, the secret key will be hashed and hidden forever.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Key Identifier</Label>
                                <Input
                                    placeholder="e.g. Analytics Pipeline v2"
                                    value={newKeyName}
                                    onChange={(e) => setNewKeyName(e.target.value)}
                                    className="h-12 rounded-xl bg-muted/20 border-muted-foreground/5 font-medium"
                                />
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        {newKey ? (
                            <Button onClick={() => { copyToClipboard(newKey); setShowCreateDialog(false); }} className="w-full h-12 rounded-xl font-black text-xs shadow-lg shadow-primary/20">
                                <Copy className="w-3.5 h-3.5 mr-2" />
                                SYNC & SECURE
                            </Button>
                        ) : (
                            <Button onClick={generateKey} disabled={!newKeyName.trim()} className="w-full h-12 rounded-xl font-black text-xs shadow-lg shadow-primary/20">
                                GENERATE CREDENTIALS
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Revoke Confirmation Dialog */}
            <AlertDialog open={showRevokeDialog} onOpenChange={setShowRevokeDialog}>
                <AlertDialogContent className="rounded-3xl border-destructive/20 bg-card">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-bold tracking-tight text-destructive">Termination Protocol</AlertDialogTitle>
                        <AlertDialogDescription className="text-sm font-medium text-muted-foreground">
                            Proceeding will permanently invalidate this key. Any active integrations using these credentials will fail immediately.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2">
                        <AlertDialogCancel className="rounded-xl font-bold text-xs h-11 border-muted/30">ABORT</AlertDialogCancel>
                        <AlertDialogAction onClick={revokeKey} className="rounded-xl font-bold text-xs h-11 bg-destructive hover:bg-destructive/90 shadow-lg shadow-destructive/20">
                            CONFIRM REVOCATION
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
