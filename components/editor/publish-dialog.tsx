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
    draftId: string
    articleValues: { title: string, content: string }
}

const SUPPORTED_EDITOR_PLATFORMS = new Set(["wordpress", "ghost"])

export function PublishDialog({ isOpen, onOpenChange, draftId, articleValues }: PublishDialogProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [connections, setConnections] = useState<{ platform: string }[]>([])
    const [selectedPlatform, setSelectedPlatform] = useState<string>("")
    const [error, setError] = useState<string | null>(null)
    const [successUrl, setSuccessUrl] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const supabase = createClient()
    const router = useRouter()

    useEffect(() => {
        if (isOpen) {
            fetchConnections()
            setSuccessUrl(null)
            setSuccessMessage(null)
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

            const publishableConnections = (data || []).filter((connection) =>
                SUPPORTED_EDITOR_PLATFORMS.has(connection.platform)
            )

            setConnections(publishableConnections)
            if (publishableConnections.length > 0) {
                setSelectedPlatform(publishableConnections[0].platform)
            } else {
                setSelectedPlatform("")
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
                    draftId,
                    platform: selectedPlatform,
                    title: articleValues.title,
                    content: articleValues.content,
                    status: "published"
                })
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.error || "Failed to publish")

            setSuccessUrl(data.url ?? null)
            setSuccessMessage(`Published to ${selectedPlatform}.`)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Publishing failed')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>Publish Article</DialogTitle>
                    <DialogDescription>
                        Deploy your content to your connected platforms.
                    </DialogDescription>
                </DialogHeader>

                {!successMessage ? (
                    <div className="grid gap-4 py-4">
                        {connections.length === 0 ? (
                            <div className="text-center py-4 space-y-4">
                                <p className="text-ink-muted">No publishable platforms connected yet. Connect WordPress or Ghost to publish from the editor.</p>
                                <Button variant="outline" onClick={() => {
                                    onOpenChange(false)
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
                                <div className="text-sm text-ink-muted bg-white/2 p-3 rounded-md">
                                    <p>Ready to publish <strong>&quot;{articleValues.title}&quot;</strong>.</p>
                                </div>
                            </div>
                        )}

                        {error && <div className="text-sm text-rose">{error}</div>}
                    </div>
                ) : (
                    <div className="py-6 text-center space-y-4">
                        <div className="h-12 w-12 rounded-full bg-teal/10 text-teal flex items-center justify-center mx-auto">
                            <Globe className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Published Successfully!</h3>
                            <p className="text-sm text-ink-muted">{successMessage}</p>
                            {successUrl && (
                                <a href={successUrl} target="_blank" rel="noopener noreferrer" className="text-violet hover:underline text-sm break-all">
                                    {successUrl}
                                </a>
                            )}
                        </div>
                    </div>
                )}

                <DialogFooter>
                    {!successMessage ? (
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
