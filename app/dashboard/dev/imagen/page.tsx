"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Download, Copy, ImageIcon, Sparkles } from "lucide-react"

interface GeneratedImage {
    base64: string
    mimeType: string
}

interface Generation {
    id: string
    prompt: string
    images: GeneratedImage[]
    timestamp: Date
    model: string
    aspectRatio: string
}

export default function ImagenDevPage() {
    const [prompt, setPrompt] = useState("")
    const [negativePrompt, setNegativePrompt] = useState("")
    const [aspectRatio, setAspectRatio] = useState<string>("16:9")
    const [numberOfImages, setNumberOfImages] = useState<string>("1")
    const [model, setModel] = useState<string>("standard")
    const [isGenerating, setIsGenerating] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [generations, setGenerations] = useState<Generation[]>([])

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim() || isGenerating) return
        setError(null)
        setIsGenerating(true)

        try {
            const res = await fetch("/api/ai/imagen", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: prompt.trim(),
                    aspectRatio,
                    numberOfImages: parseInt(numberOfImages),
                    negativePrompt: negativePrompt.trim() || undefined,
                    model,
                }),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || `HTTP ${res.status}`)
            }

            const data = await res.json()

            const generation: Generation = {
                id: crypto.randomUUID(),
                prompt: prompt.trim(),
                images: data.images,
                timestamp: new Date(),
                model,
                aspectRatio,
            }

            setGenerations((prev) => [generation, ...prev])
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to generate")
        } finally {
            setIsGenerating(false)
        }
    }, [prompt, negativePrompt, aspectRatio, numberOfImages, model, isGenerating])

    const handleDownload = useCallback((base64: string, mimeType: string, index: number) => {
        const ext = mimeType.includes("png") ? "png" : "jpg"
        const link = document.createElement("a")
        link.href = `data:${mimeType};base64,${base64}`
        link.download = `imagen-${Date.now()}-${index}.${ext}`
        link.click()
    }, [])

    const handleCopyBase64 = useCallback(async (base64: string) => {
        await navigator.clipboard.writeText(base64)
    }, [])

    return (
        <div className="mx-auto max-w-6xl space-y-6 p-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Imagen 4 Studio</h1>
                    <p className="text-sm text-muted-foreground">
                        Developer tool — Generate production assets for the redesign
                    </p>
                </div>
                <Badge variant="outline" className="ml-auto">
                    Dev Only
                </Badge>
            </div>

            {/* Controls */}
            <Card>
                <CardContent className="space-y-4 pt-6">
                    {/* Prompt */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Prompt</label>
                        <Textarea
                            placeholder="A futuristic 3D laptop floating at a slight angle, screen showing a glowing blog post..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={4}
                            className="resize-none"
                        />
                    </div>

                    {/* Negative Prompt */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                            Negative Prompt (optional)
                        </label>
                        <Textarea
                            placeholder="blurry, low quality, text, watermark..."
                            value={negativePrompt}
                            onChange={(e) => setNegativePrompt(e.target.value)}
                            rows={2}
                            className="resize-none"
                        />
                    </div>

                    {/* Settings Row */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Aspect Ratio</label>
                            <Select value={aspectRatio} onValueChange={setAspectRatio}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1:1">1:1 (Square)</SelectItem>
                                    <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                                    <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                                    <SelectItem value="4:3">4:3 (Standard)</SelectItem>
                                    <SelectItem value="3:4">3:4 (Tall)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Images</label>
                            <Select value={numberOfImages} onValueChange={setNumberOfImages}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1 image</SelectItem>
                                    <SelectItem value="2">2 images</SelectItem>
                                    <SelectItem value="3">3 images</SelectItem>
                                    <SelectItem value="4">4 images</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Model</label>
                            <Select value={model} onValueChange={setModel}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="standard">Standard (5-15s)</SelectItem>
                                    <SelectItem value="fast">Fast (2-5s)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                            {error}
                        </div>
                    )}

                    {/* Generate Button */}
                    <Button
                        onClick={handleGenerate}
                        disabled={!prompt.trim() || isGenerating}
                        size="lg"
                        className="w-full"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <ImageIcon className="mr-2 h-4 w-4" />
                                Generate with Imagen 4
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            {/* Results */}
            {generations.length > 0 && (
                <div className="space-y-6">
                    <h2 className="text-lg font-semibold">Generated Images</h2>

                    {generations.map((gen) => (
                        <Card key={gen.id}>
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <CardTitle className="text-sm font-medium leading-snug">
                                            {gen.prompt.length > 120
                                                ? gen.prompt.slice(0, 120) + "..."
                                                : gen.prompt}
                                        </CardTitle>
                                        <div className="mt-1 flex items-center gap-2">
                                            <Badge variant="secondary" className="text-xs">
                                                {gen.model}
                                            </Badge>
                                            <Badge variant="outline" className="text-xs">
                                                {gen.aspectRatio}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">
                                                {gen.timestamp.toLocaleTimeString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4">
                                    {gen.images.map((img, i) => (
                                        <div key={i} className="group relative">
                                            <img
                                                src={`data:${img.mimeType};base64,${img.base64}`}
                                                alt={`Generated ${i + 1}`}
                                                className="w-full rounded-lg border border-border"
                                            />
                                            <div className="absolute bottom-2 right-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    onClick={() =>
                                                        handleDownload(img.base64, img.mimeType, i)
                                                    }
                                                >
                                                    <Download className="mr-1 h-3 w-3" />
                                                    Save
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    onClick={() => handleCopyBase64(img.base64)}
                                                >
                                                    <Copy className="mr-1 h-3 w-3" />
                                                    Copy
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Empty state */}
            {generations.length === 0 && !isGenerating && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                        <ImageIcon className="mb-4 h-12 w-12 text-muted-foreground/50" />
                        <h3 className="text-lg font-medium">No images yet</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Enter a prompt above to generate production assets with Imagen 4
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
