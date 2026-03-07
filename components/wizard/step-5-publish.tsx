"use client"

import * as React from "react"
import { useWizardStore } from "@/lib/store/wizard-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Globe, Mail, Share2, Twitter, Linkedin, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase-client"

export function Step5Publish() {
    const { generatedContent, setGeneratedContent, metrics } = useWizardStore()
    const [date, setDate] = React.useState<Date>()
    const [isPublishing, setIsPublishing] = React.useState(false)
    const [publishMode, setPublishMode] = React.useState<'now' | 'schedule'>('now')
    const router = useRouter()
    const supabase = createClient()

    const handlePublish = async () => {
        setIsPublishing(true)
        try {
            const response = await fetch("/api/publish", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: generatedContent?.title,
                    content: generatedContent?.content,
                    metaDescription: generatedContent?.metaDescription,
                    status: publishMode === 'schedule' ? 'scheduled' : 'published',
                    scheduledAt: publishMode === 'schedule' ? date : null,
                    settings: {
                        platforms: ['blog'] // Expand later
                    }
                })
            })

            if (!response.ok) throw new Error("Failed to publish")

            // Simulate success for now
            await new Promise(r => setTimeout(r, 1000))

            // Redirect
            router.push("/dashboard/content")
        } catch (error) {
            console.error("Publishing error:", error)
        } finally {
            setIsPublishing(false)
        }
    }

    if (!generatedContent) return null

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Ready to Launch?</h1>
                    <p className="text-muted-foreground">Finalize your SEO and scheduling before going live.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => { }}>Save as Draft</Button>
                    <Button
                        onClick={handlePublish}
                        disabled={isPublishing}
                        className={cn(
                            "min-w-35",
                            publishMode === 'now' ? "bg-teal hover:bg-teal/90" : "bg-blue-600 hover:bg-blue-700"
                        )}
                    >
                        {isPublishing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {publishMode === 'now' ? "Publish Now" : "Schedule Post"}
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Settings */}
                <div className="lg:col-span-2 space-y-6">
                    {/* SEO Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="w-5 h-5 text-blue-500" />
                                SEO Settings
                            </CardTitle>
                            <CardDescription>Optimize how your post appears in search results.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Meta Title</Label>
                                <Input
                                    value={generatedContent.title}
                                    onChange={(e) => setGeneratedContent({ ...generatedContent, title: e.target.value })}
                                />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Recommended: 50-60 characters</span>
                                    <span className={generatedContent.title.length > 60 ? "text-red-500" : "text-green-500"}>
                                        {generatedContent.title.length} chars
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Meta Description</Label>
                                <Textarea
                                    value={generatedContent.metaDescription}
                                    onChange={(e) => setGeneratedContent({ ...generatedContent, metaDescription: e.target.value })}
                                    rows={3}
                                />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Recommended: 150-160 characters</span>
                                    <span className={generatedContent.metaDescription.length > 160 ? "text-red-500" : "text-green-500"}>
                                        {generatedContent.metaDescription.length} chars
                                    </span>
                                </div>
                            </div>

                            {/* Search Preview */}
                            <div className="mt-4 p-4 bg-white/4 rounded-lg border border-white/6">
                                <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Google Search Preview</h4>
                                <div className="space-y-1 max-w-150">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-[10px]">L</div>
                                        <span>mynextblog.com › blog › {generatedContent.title.toLowerCase().replace(/\s+/g, '-')}</span>
                                    </div>
                                    <div className="text-xl text-blue-600 hover:underline cursor-pointer truncate">
                                        {generatedContent.title}
                                    </div>
                                    <div className="text-sm text-foreground/80 line-clamp-2">
                                        {new Date().toDateString()} : {generatedContent.metaDescription}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Social Previews */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Share2 className="w-5 h-5 text-purple-500" />
                                Social Previews
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="twitter">
                                <TabsList className="mb-4">
                                    <TabsTrigger value="twitter"><Twitter className="w-4 h-4 mr-2" /> Twitter (X)</TabsTrigger>
                                    <TabsTrigger value="linkedin"><Linkedin className="w-4 h-4 mr-2" /> LinkedIn</TabsTrigger>
                                </TabsList>
                                <TabsContent value="twitter" className="space-y-4">
                                    <div className="border rounded-xl max-w-125 overflow-hidden bg-black text-white p-4">
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-700" />
                                            <div>
                                                <div className="font-bold">Gabriel A. <span className="text-gray-500 font-normal">@gabriel_ai • 1m</span></div>
                                                <div className="mt-1">Just published a new deep dive on {generatedContent.title}. Check it out! 👇</div>
                                            </div>
                                        </div>
                                        <div className="mt-3 border border-gray-800 rounded-xl overflow-hidden">
                                            <div className="h-48 bg-gray-800 flex items-center justify-center text-gray-500">Featured Image</div>
                                            <div className="p-3 bg-black">
                                                <div className="text-gray-500 text-sm">mynextblog.com</div>
                                                <div className="font-bold truncate">{generatedContent.title}</div>
                                                <div className="text-gray-500 text-sm truncate">{generatedContent.metaDescription}</div>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                                <TabsContent value="linkedin">
                                    <div className="border rounded-lg max-w-125 overflow-hidden bg-white text-black">
                                        <div className="p-4 flex gap-2">
                                            <div className="w-10 h-10 bg-gray-200 rounded" />
                                            <div className="text-sm">
                                                <div className="font-semibold">Gabriel A.</div>
                                                <div className="text-gray-500">AI Enthusiast</div>
                                                <div className="text-gray-500 text-xs">1m • 🌐</div>
                                            </div>
                                        </div>
                                        <div className="px-4 pb-2 text-sm">
                                            Excited to share my latest thoughts on {generatedContent.title}. Read the full article below! hashtags...
                                        </div>
                                        <div className="bg-gray-100 h-60 flex items-center justify-center text-gray-400">Image</div>
                                        <div className="p-3 bg-gray-50 border-t">
                                            <div className="font-semibold text-sm truncate">{generatedContent.title}</div>
                                            <div className="text-gray-500 text-xs">mynextblog.com</div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Publishing Options */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-3 border border-white/6 rounded-lg bg-white/3 cursor-pointer hover:bg-white/6 transition-colors"
                                onClick={() => setPublishMode('now')}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", publishMode === 'now' ? "border-primary" : "border-muted-foreground")}>
                                        {publishMode === 'now' && <div className="w-2 h-2 rounded-full bg-primary" />}
                                    </div>
                                    <span className="font-medium">Publish Immediately</span>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 border border-white/6 rounded-lg bg-white/3 cursor-pointer hover:bg-white/6 transition-colors"
                                    onClick={() => setPublishMode('schedule')}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", publishMode === 'schedule' ? "border-primary" : "border-muted-foreground")}>
                                            {publishMode === 'schedule' && <div className="w-2 h-2 rounded-full bg-primary" />}
                                        </div>
                                        <span className="font-medium">Schedule for Later</span>
                                    </div>
                                </div>

                                {publishMode === 'schedule' && (
                                    <div className="animate-in slide-in-from-top-2 pt-2">
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full justify-start text-left font-normal",
                                                        !date && "text-muted-foreground"
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0">
                                                <Calendar
                                                    mode="single"
                                                    selected={date}
                                                    onSelect={setDate}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Destinations</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-muted-foreground" />
                                    <Label>Primary Blog</Label>
                                </div>
                                <Switch checked disabled />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                    <Label>Newsletter</Label>
                                </div>
                                <Switch />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Twitter className="w-4 h-4 text-muted-foreground" />
                                    <Label>Auto-tweet</Label>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>

                    {metrics && (
                        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex gap-3 text-sm text-yellow-600 dark:text-yellow-400">
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <div>
                                <p className="font-medium">AI Detection Warning</p>
                                <p className="opacity-90 mt-1">Your content is 92% readable but has detectable AI patterns. Consider enabling &quot;Humanize&quot; mode.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
