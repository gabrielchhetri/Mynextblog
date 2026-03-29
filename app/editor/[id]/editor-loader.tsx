"use client"

import dynamic from "next/dynamic"
import { Loader2 } from "lucide-react"

const Editor = dynamic(() => import("@/components/editor/editor"), {
    ssr: false,
    loading: () => (
        <div className="flex items-center justify-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin text-ink-muted" />
        </div>
    ),
})

interface EditorLoaderProps {
    draftId: string
    userId: string
}

export function EditorLoader({ draftId, userId }: EditorLoaderProps) {
    return <Editor draftId={draftId} userId={userId} />
}
