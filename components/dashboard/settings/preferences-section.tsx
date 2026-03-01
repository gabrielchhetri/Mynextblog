"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Sun, Moon, Monitor, Globe, Clock, FileText, Palette, Check, RefreshCcw } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const themes = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
]

const timezones = [
    { value: "UTC", label: "UTC (Coordinated Universal Time)" },
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "Europe/London", label: "London (GMT)" },
    { value: "Europe/Paris", label: "Paris (CET)" },
    { value: "Asia/Tokyo", label: "Tokyo (JST)" },
    { value: "Asia/Shanghai", label: "Shanghai (CST)" },
    { value: "Asia/Kolkata", label: "India (IST)" },
    { value: "Australia/Sydney", label: "Sydney (AEDT)" },
]

const languages = [
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "de", label: "Deutsch" },
    { value: "pt", label: "Português" },
    { value: "ja", label: "日本語" },
    { value: "zh", label: "中文" },
]

const dateFormats = [
    { value: "MM/DD/YYYY", label: "MM/DD/YYYY (US)" },
    { value: "DD/MM/YYYY", label: "DD/MM/YYYY (EU)" },
    { value: "YYYY-MM-DD", label: "YYYY-MM-DD (ISO)" },
]

export function PreferencesSection() {
    const [theme, setTheme] = useState("system")
    const [timezone, setTimezone] = useState("UTC")
    const [language, setLanguage] = useState("en")
    const [dateFormat, setDateFormat] = useState("MM/DD/YYYY")
    const [defaultEditor, setDefaultEditor] = useState("rich")
    const [compactMode, setCompactMode] = useState(false)
    const [autoSave, setAutoSave] = useState(true)

    const handleSave = () => {
        toast.success("Preferences saved successfully!")
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
            {/* Appearance */}
            <div className="rounded-3xl border border-muted/30 bg-card/40 overflow-hidden group">
                <div className="p-8 border-b border-muted/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                            <Palette className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Visual Identity</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Customize the interface appearance to match your workflow.</p>
                        </div>
                    </div>
                </div>
                <div className="p-8 space-y-8">
                    {/* Theme Selection */}
                    <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Color Protocol</Label>
                        <div className="grid grid-cols-3 gap-4">
                            {themes.map((t) => {
                                const Icon = t.icon
                                return (
                                    <button
                                        key={t.value}
                                        onClick={() => setTheme(t.value)}
                                        className={cn(
                                            "flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden",
                                            theme === t.value
                                                ? 'border-primary/30 bg-primary/[0.03] shadow-inner-sm scale-[0.98]'
                                                : 'border-muted/30 bg-muted/5 hover:border-muted-foreground/20'
                                        )}
                                    >
                                        <Icon className={cn("w-6 h-6 transition-transform duration-500", theme === t.value ? 'text-primary scale-110' : 'text-muted-foreground/40')} />
                                        <span className={cn("text-[10px] font-black uppercase tracking-widest", theme === t.value ? 'text-primary' : 'text-muted-foreground/60')}>
                                            {t.label}
                                        </span>
                                        {theme === t.value && (
                                            <div className="absolute top-1 right-1">
                                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            </div>
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-6 rounded-2xl border border-muted/10 bg-muted/5 hover:bg-muted/10 transition-colors">
                        <div className="space-y-1">
                            <Label className="text-sm font-black tracking-tight">Compact Interface</Label>
                            <p className="text-[11px] text-muted-foreground font-medium">
                                Reduce vertical spacing for maximum content density.
                            </p>
                        </div>
                        <Switch checked={compactMode} onCheckedChange={setCompactMode} />
                    </div>
                </div>
            </div>

            {/* Regional */}
            <div className="rounded-3xl border border-muted/30 bg-card overflow-hidden group">
                <div className="p-8 border-b border-muted/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                            <Globe className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Regional Protocol</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Configure localization, timezone syncing, and date formatting.</p>
                        </div>
                    </div>
                </div>
                <div className="p-8 space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                        {/* Language */}
                        <div className="space-y-3">
                            <Label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">System Language</Label>
                            <Select value={language} onValueChange={setLanguage}>
                                <SelectTrigger className="h-12 rounded-xl bg-muted/20 border-muted-foreground/5 font-medium">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-muted/20">
                                    {languages.map((lang) => (
                                        <SelectItem key={lang.value} value={lang.value} className="rounded-lg">
                                            {lang.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Timezone */}
                        <div className="space-y-3">
                            <Label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Active Timezone</Label>
                            <Select value={timezone} onValueChange={setTimezone}>
                                <SelectTrigger className="h-12 rounded-xl bg-muted/20 border-muted-foreground/5 font-medium">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-muted/20">
                                    {timezones.map((tz) => (
                                        <SelectItem key={tz.value} value={tz.value} className="rounded-lg">
                                            {tz.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Date Format */}
                    <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Date Format Pattern</Label>
                        <div className="flex flex-wrap gap-3">
                            {dateFormats.map((df) => (
                                <Button
                                    key={df.value}
                                    variant={dateFormat === df.value ? "secondary" : "outline"}
                                    onClick={() => setDateFormat(df.value)}
                                    className={cn(
                                        "rounded-xl font-bold text-[10px] h-9 px-4 transition-all",
                                        dateFormat === df.value ? "bg-background shadow-sm border-muted/20" : "border-muted/30 hover:bg-muted/50"
                                    )}
                                >
                                    {df.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Editor Preferences */}
            <div className="rounded-3xl border border-muted/30 bg-card/40 overflow-hidden group">
                <div className="p-8 border-b border-muted/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner-sm transition-transform duration-500 group-hover:scale-110">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Editor Configuration</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Optimize your content creation environment.</p>
                        </div>
                    </div>
                </div>
                <div className="p-8 space-y-8">
                    {/* Default Editor */}
                    <div className="space-y-4">
                        <Label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">Default Engine</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button
                                onClick={() => setDefaultEditor("rich")}
                                className={cn(
                                    "p-6 rounded-2xl border transition-all text-left group/btn relative overflow-hidden",
                                    defaultEditor === "rich"
                                        ? 'border-primary/30 bg-primary/[0.03] shadow-inner-sm'
                                        : 'border-muted/30 bg-muted/5 hover:border-muted-foreground/20'
                                )}
                            >
                                <div className="flex justify-between items-start mb-2 relative z-10">
                                    <div className={cn("font-bold text-sm tracking-tight", defaultEditor === "rich" ? "text-primary" : "text-foreground")}>Intelligent Rich Text</div>
                                    {defaultEditor === "rich" && <Check className="w-4 h-4 text-primary" />}
                                </div>
                                <p className="text-[11px] text-muted-foreground font-medium relative z-10">
                                    Full WYSIWYG experience with semantic block support.
                                </p>
                                {defaultEditor === "rich" && <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary/5 rounded-full blur-xl" />}
                            </button>
                            <button
                                onClick={() => setDefaultEditor("markdown")}
                                className={cn(
                                    "p-6 rounded-2xl border transition-all text-left group/btn relative overflow-hidden",
                                    defaultEditor === "markdown"
                                        ? 'border-primary/30 bg-primary/[0.03] shadow-inner-sm'
                                        : 'border-muted/30 bg-muted/5 hover:border-muted-foreground/20'
                                )}
                            >
                                <div className="flex justify-between items-start mb-2 relative z-10">
                                    <div className={cn("font-bold text-sm tracking-tight", defaultEditor === "markdown" ? "text-primary" : "text-foreground")}>Native Markdown</div>
                                    {defaultEditor === "markdown" && <Check className="w-4 h-4 text-primary" />}
                                </div>
                                <p className="text-[11px] text-muted-foreground font-medium relative z-10">
                                    High-performance plain text with MDX extensions.
                                </p>
                                {defaultEditor === "markdown" && <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary/5 rounded-full blur-xl" />}
                            </button>
                        </div>
                    </div>

                    {/* Auto Save */}
                    <div className="flex items-center justify-between p-6 rounded-2xl border border-muted/10 bg-muted/5 hover:bg-muted/10 transition-colors">
                        <div className="space-y-1">
                            <Label className="text-sm font-black tracking-tight">Persistent Auto-save</Label>
                            <p className="text-[11px] text-muted-foreground font-medium">
                                Background synchronization every 30 seconds.
                            </p>
                        </div>
                        <Switch checked={autoSave} onCheckedChange={setAutoSave} />
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
                <Button onClick={handleSave} size="lg" className="rounded-xl font-bold text-xs h-12 px-10 shadow-lg shadow-primary/20">
                    Sync All Preferences
                    <RefreshCcw className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    )
}
