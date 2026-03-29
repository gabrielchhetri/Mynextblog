"use client"

import * as React from "react"
import type { Editor } from "@tiptap/react"
import {
    Bold, Italic, Underline, Strikethrough,
    Code, Link, Unlink, Highlighter,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface InlineToolbarProps {
    editor: Editor
}

interface Pos {
    top: number
    left: number
}

function Btn({
    active,
    onMouseDown,
    children,
    title,
}: {
    active?: boolean
    onMouseDown: (e: React.MouseEvent) => void
    children: React.ReactNode
    title: string
}) {
    return (
        <button
            type="button"
            onMouseDown={onMouseDown}
            title={title}
            className={cn(
                "flex items-center justify-center w-8 h-8 rounded-md text-white/80 transition-colors",
                "hover:bg-white/15 hover:text-white active:scale-95",
                active && "bg-violet-500/30 text-violet-300"
            )}
        >
            {children}
        </button>
    )
}

export function InlineToolbar({ editor }: InlineToolbarProps) {
    const [pos, setPos] = React.useState<Pos | null>(null)
    const [linkMode, setLinkMode] = React.useState(false)
    const [linkValue, setLinkValue] = React.useState("")
    const inputRef = React.useRef<HTMLInputElement>(null)
    const barRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const recalc = () => {
            const { state, view } = editor
            const { from, to, empty } = state.selection

            if (empty) {
                setPos(null)
                setLinkMode(false)
                return
            }

            // Use native Selection API for accurate bounding rect
            const domSelection = window.getSelection()
            if (!domSelection || domSelection.rangeCount === 0) {
                setPos(null)
                return
            }

            const range = domSelection.getRangeAt(0)
            const rect = range.getBoundingClientRect()

            if (!rect || rect.width === 0) {
                // Fall back to coordsAtPos
                const coords = view.coordsAtPos(from)
                setPos({
                    top: coords.top + window.scrollY - 52,
                    left: coords.left + window.scrollX,
                })
                return
            }

            // Position above the selection, horizontally centered
            setPos({
                top: rect.top + window.scrollY - 52,
                left: rect.left + window.scrollX + rect.width / 2,
            })
        }

        editor.on("selectionUpdate", recalc)
        editor.on("transaction", recalc)

        return () => {
            editor.off("selectionUpdate", recalc)
            editor.off("transaction", recalc)
        }
    }, [editor])

    // Focus link input when switching to link mode
    React.useEffect(() => {
        if (linkMode && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 10)
        }
    }, [linkMode])

    // Close on Escape
    React.useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setLinkMode(false)
                setPos(null)
            }
        }
        document.addEventListener("keydown", onKey)
        return () => document.removeEventListener("keydown", onKey)
    }, [])

    if (!pos) return null

    const prevent = (e: React.MouseEvent) => e.preventDefault()

    const applyLink = () => {
        if (linkValue.trim()) {
            let href = linkValue.trim()
            if (!/^https?:\/\//i.test(href)) href = `https://${href}`
            editor.chain().focus().extendMarkRange("link").setLink({ href }).run()
        } else {
            editor.chain().focus().unsetLink().run()
        }
        setLinkMode(false)
        setLinkValue("")
    }

    const openLinkMode = (e: React.MouseEvent) => {
        e.preventDefault()
        setLinkValue(editor.getAttributes("link").href || "")
        setLinkMode(true)
    }

    // Clamp horizontal position so toolbar never goes off-screen
    const barWidth = linkMode ? 280 : 272
    const clampedLeft = Math.max(
        barWidth / 2 + 8,
        Math.min(pos.left, window.innerWidth - barWidth / 2 - 8)
    )

    return (
        <div
            ref={barRef}
            className="fixed z-[200] rounded-xl border border-white/10 shadow-2xl shadow-black/40"
            style={{
                top: pos.top,
                left: clampedLeft,
                transform: "translateX(-50%)",
                background: "rgba(15, 15, 25, 0.96)",
                backdropFilter: "blur(12px)",
            }}
        >
            {linkMode ? (
                <form
                    className="flex items-center gap-1.5 px-2 py-1.5"
                    onSubmit={(e) => { e.preventDefault(); applyLink() }}
                >
                    <Link className="h-3.5 w-3.5 text-violet-400 shrink-0 ml-1" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={linkValue}
                        onChange={(e) => setLinkValue(e.target.value)}
                        placeholder="Paste or type a URL..."
                        className="h-7 w-48 bg-transparent text-sm text-white placeholder:text-white/35 border-none outline-none"
                    />
                    <button
                        type="submit"
                        className="h-7 px-2.5 rounded-md bg-violet-500/25 text-xs font-bold text-violet-300 hover:bg-violet-500/40 shrink-0"
                    >
                        Apply
                    </button>
                    <button
                        type="button"
                        onMouseDown={prevent}
                        onClick={() => setLinkMode(false)}
                        className="h-7 px-2 rounded-md text-white/40 hover:text-white/70 text-xs shrink-0"
                    >
                        ✕
                    </button>
                </form>
            ) : (
                <div className="flex items-center gap-0 px-1 py-1">
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleBold().run() }}
                        active={editor.isActive("bold")}
                        title="Bold"
                    >
                        <Bold className="h-4 w-4" />
                    </Btn>
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleItalic().run() }}
                        active={editor.isActive("italic")}
                        title="Italic"
                    >
                        <Italic className="h-4 w-4" />
                    </Btn>
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleUnderline().run() }}
                        active={editor.isActive("underline")}
                        title="Underline"
                    >
                        <Underline className="h-4 w-4" />
                    </Btn>
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleStrike().run() }}
                        active={editor.isActive("strike")}
                        title="Strikethrough"
                    >
                        <Strikethrough className="h-4 w-4" />
                    </Btn>
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleHighlight().run() }}
                        active={editor.isActive("highlight")}
                        title="Highlight"
                    >
                        <Highlighter className="h-4 w-4" />
                    </Btn>
                    <Btn
                        onMouseDown={(e) => { prevent(e); editor.chain().focus().toggleCode().run() }}
                        active={editor.isActive("code")}
                        title="Code"
                    >
                        <Code className="h-4 w-4" />
                    </Btn>

                    <div className="w-px h-5 bg-white/10 mx-0.5 shrink-0" />

                    {editor.isActive("link") ? (
                        <Btn
                            onMouseDown={(e) => { prevent(e); editor.chain().focus().unsetLink().run() }}
                            active
                            title="Remove link"
                        >
                            <Unlink className="h-4 w-4" />
                        </Btn>
                    ) : (
                        <Btn onMouseDown={openLinkMode} title="Add link">
                            <Link className="h-4 w-4" />
                        </Btn>
                    )}
                </div>
            )}
        </div>
    )
}
