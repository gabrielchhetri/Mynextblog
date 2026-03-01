"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Image as ImageIcon, Download } from "lucide-react"

interface ImageDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function ImageDialog({ open, onOpenChange }: ImageDialogProps) {
    const [prompt, setPrompt] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [imageUrl, setImageUrl] = useState("")

    const handleGenerate = async () => {
        if (!prompt) return
        setIsLoading(true)
        setImageUrl("")

        try {
            const res = await fetch("/api/ai/image", {
                method: "POST",
                body: JSON.stringify({ prompt }),
            })
            const data = await res.json()
            if (res.ok) {
                setImageUrl(data.url)
            } else {
                console.error(data.error)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Image Generator</DialogTitle>
                    <DialogDescription>
                        Create stunning visuals with Chroma-XL.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="prompt">Image Prompt</Label>
                        <Input
                            id="prompt"
                            placeholder="A futuristic city on Mars, cinematic lighting..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    {imageUrl && (
                        <div className="relative aspect-video rounded-lg overflow-hidden border bg-muted/50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={imageUrl} alt={prompt} className="object-cover w-full h-full" />
                        </div>
                    )}
                </div>

                <DialogFooter>
                    {imageUrl && (
                        <Button variant="outline" className="mr-auto" onClick={() => window.open(imageUrl, '_blank')}>
                            <Download className="mr-2 h-4 w-4" /> Download
                        </Button>
                    )}
                    <Button onClick={handleGenerate} disabled={!prompt || isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
                            </>
                        ) : (
                            <>
                                <ImageIcon className="mr-2 h-4 w-4" /> Generate
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
