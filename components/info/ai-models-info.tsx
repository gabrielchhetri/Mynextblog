"use client"

import { Card } from "@/components/ui/card"
import { Sparkles, ImageIcon, Cpu, HelpCircle } from "lucide-react"
import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

export function AIModelsInfo() {
    const [open, setOpen] = useState(false)

    const models = [
        {
            name: "Claude Sonnet 4.6",
            icon: Sparkles,
            purpose: "Content Writing",
            description: "Anthropic's flagship model (October 2024) writes your blog posts. Best combination of speed and intelligence for long-form content.",
            features: ["Extended thinking", "200K context window", "Fast generation"],
            color: "text-primary"
        },
        {
            name: "FLUX AI Suite",
            icon: ImageIcon,
            purpose: "Image Generation",
            description: "State-of-the-art image models. Quality varies by tier: Schnell (Starter), Dev (Pro), Pro (Agency).",
            features: ["1-10s generation", "16:9 optimized", "WebP format"],
            color: "text-purple-600"
        },
        {
            name: "Claude Haiku 4.5",
            icon: Cpu,
            purpose: "Research & SEO",
            description: "Ultra-fast model handles topic research, SEO meta generation, and image prompt creation.",
            features: ["Fastest speed", "Cost-effective", "200K context"],
            color: "text-teal"
        },
        {
            name: "Ideogram v2",
            icon: ImageIcon,
            purpose: "Text in Images",
            description: "Specialized for generating images with readable text. Auto-selected for 'Top 10' lists, quotes, and statistics.",
            features: ["Typography support", "Smart detection", "Auto mode"],
            color: "text-orange-500"
        }
    ]

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
                <HelpCircle className="h-4 w-4" />
                <span>Which AI models does MyNextBlog use?</span>
            </button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-black">
                            AI Models Powering MyNextBlog
                        </DialogTitle>
                        <DialogDescription>
                            We use the latest AI technology for every step of content creation
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid md:grid-cols-2 gap-4 mt-6">
                        {models.map((model, index) => (
                            <Card key={index} className="p-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="h-12 w-12 rounded-xl bg-white/6 flex items-center justify-center shrink-0">
                                        <model.icon className={`h-6 w-6 ${model.color}`} />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-lg mb-1">{model.name}</h3>
                                        <p className={`text-sm font-bold ${model.color}`}>{model.purpose}</p>
                                    </div>
                                </div>

                                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                                    {model.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {model.features.map((feature, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 rounded-full bg-white/6 text-xs font-bold"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                        <p className="text-sm text-muted-foreground">
                            <strong className="text-foreground">Smart Model Selection:</strong> MyNextBlog automatically selects the best model for each task. Content uses Claude Sonnet 4.6, images use your tier&apos;s FLUX model, and we auto-switch to Ideogram v2 when text is needed in images.
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}
