"use client"

import * as React from "react"
import type { Editor } from "@tiptap/react"
import { FileText, Type, Clock } from "lucide-react"

interface EditorFooterProps {
    editor: Editor
}

export function EditorFooter({ editor }: EditorFooterProps) {
    const [stats, setStats] = React.useState({ characters: 0, words: 0 })

    React.useEffect(() => {
        const update = () => {
            setStats({
                characters: editor.storage.characterCount?.characters() ?? 0,
                words: editor.storage.characterCount?.words() ?? 0,
            })
        }

        update()
        editor.on("update", update)
        return () => { editor.off("update", update) }
    }, [editor])

    // Estimate reading time (avg 238 words/min)
    const readingTime = Math.max(1, Math.ceil(stats.words / 238))

    return (
        <div className="flex items-center justify-between px-4 py-1.5 border-t border-white/6 bg-bg/60 text-[11px] text-ink-faint font-medium select-none">
            <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                    <Type className="h-3 w-3 opacity-50" />
                    {stats.characters.toLocaleString()} chars
                </span>
                <span className="flex items-center gap-1.5">
                    <FileText className="h-3 w-3 opacity-50" />
                    {stats.words.toLocaleString()} words
                </span>
                <span className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3 opacity-50" />
                    {readingTime} min read
                </span>
            </div>
        </div>
    )
}
