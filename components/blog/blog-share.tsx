"use client"

import { Button } from "@/components/ui/button"
import { Twitter, Linkedin, Link as LinkIcon, Check, Facebook } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface BlogShareProps {
    title: string
    horizontal?: boolean
}

export function BlogShare({ title, horizontal }: BlogShareProps) {
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const shareUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : ''
    const shareTitle = encodeURIComponent(title)

    return (
        <div className={`flex ${horizontal ? 'flex-row' : 'flex-col'} gap-4 items-center`}>
            {!horizontal && <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 text-center">Share</div>}

            <Button
                variant="outline"
                size="icon"
                className="rounded-full h-12 w-12 hover:bg-[#1DA1F2]/10 hover:text-[#1DA1F2] hover:border-[#1DA1F2]/30 transition-colors"
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`, '_blank')}
            >
                <Twitter className="h-5 w-5" />
            </Button>

            <Button
                variant="outline"
                size="icon"
                className="rounded-full h-12 w-12 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] hover:border-[#0A66C2]/30 transition-colors"
                onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank')}
            >
                <Linkedin className="h-5 w-5" />
            </Button>

            <Button
                variant="outline"
                size="icon"
                className="rounded-full h-12 w-12 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                onClick={handleCopy}
            >
                {copied ? <Check className="h-5 w-5" /> : <LinkIcon className="h-5 w-5" />}
            </Button>
        </div>
    )
}
