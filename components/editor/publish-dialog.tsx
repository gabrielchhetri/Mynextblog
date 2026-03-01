"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase-client"
import { Loader2, Globe } from "lucide-react"
import { useRouter } from "next/navigation"

interface PublishDialogProps {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    articleValues: { title: string, content: string }
}

export function PublishDialog({ isOpen, onOpenChange, articleValues }: PublishDialogProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [connections, setConnections] = useState<{ platform: string }[]>([])
    const [selectedPlatform, setSelectedPlatform] = useState<string>("")
    const [error, setError] = useState<string | null>(null)
    const [successUrl, setSuccessUrl] = useState<string | null>(null)
    const supabase = createClient()
    const router = useRouter()

    useEffect(() => {
        if (isOpen) {
            fetchConnections()
            setSuccessUrl(null)
            setError(null)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen])

    const fetchConnections = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
            const { data } = await supabase
                .from("connections")
                .select("platform")
                .eq("user_id", user.id)

            setConnections(data || [])
            if (data && data.length > 0) {
                setSelectedPlatform(data[0].platform) // Default first one
            }
        }
    }

    const handlePublish = async () => {
        if (!selectedPlatform) return
        setIsLoading(true)
        setError(null)

        try {
            const res = await fetch("/api/publish", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    platform: selectedPlatform,
                    title: articleValues.title,
                    content: articleValues.content, // This should be markdown
                    status: 'publish'
                })
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.error || "Failed to publish")

            setSuccessUrl(data.url)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Publishing failed')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Publish Article</DialogTitle>
                    <DialogDescription>
                        Deploy your content to your connected platforms.
                    </DialogDescription>
                </DialogHeader>

                {!successUrl ? (
                    <div className="grid gap-4 py-4">
                        {connections.length === 0 ? (
                            <div className="text-center py-4 space-y-4">
                                <p className="text-muted-foreground">No platforms connected.</p>
                                <Button variant="outline" onClick={() => {
                                    onOpenChange(false)
                                    // In a real app navigate to connections
                                    router.push("/dashboard/connections")
                                }}>
                                    Go to Connections
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Select Platform</label>
                                    <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select platform" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {connections.map((c, i) => (
                                                <SelectItem key={i} value={c.platform} className="capitalize">
                                                    {c.platform}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                                    <p>Ready to publish <strong>&quot;{articleValues.title}&quot;</strong>.</p>
                                </div>
                            </div>
                        )}

                        {error && <div className="text-sm text-red-500">{error}</div>}
                    </div>
                ) : (
                    <div className="py-6 text-center space-y-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                            <Globe className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Published Successfully!</h3>
                            <a href={successUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm break-all">
                                {successUrl}
                            </a>
                        </div>
                    </div>
                )}

                <DialogFooter>
                    {!successUrl ? (
                        <>
                            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                            <Button onClick={handlePublish} disabled={isLoading || connections.length === 0}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Publish Now
                            </Button>
                        </>
                    ) : (
                        <Button onClick={() => onOpenChange(false)}>Close</Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
