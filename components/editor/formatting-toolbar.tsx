"use client"

import * as React from "react"
import type { Editor } from "@tiptap/react"
import {
    Bold, Italic, Underline, Strikethrough,
    List, ListOrdered, ListChecks,
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Undo2, Redo2, Quote, Code, Minus, Highlighter,
    Link, Unlink, ImageIcon, ChevronDown, Check, X,
    Upload, Globe, Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ── Inline popover for link/image inputs ──────────────────────────
function InputPopover({
    icon,
    placeholder,
    initialValue,
    onConfirm,
    onClose,
    confirmLabel = "Insert",
    align = "left",
}: {
    icon: React.ReactNode
    placeholder: string
    initialValue?: string
    onConfirm: (value: string) => void
    onClose: () => void
    confirmLabel?: string
    align?: "left" | "right"
}) {
    const [value, setValue] = React.useState(initialValue ?? "")
    const inputRef = React.useRef<HTMLInputElement>(null)

    React.useEffect(() => {
        setTimeout(() => inputRef.current?.focus(), 10)
    }, [])

    const submit = () => {
        if (value.trim()) onConfirm(value.trim())
        else onClose()
    }

    return (
        <div
            className={cn(
                "absolute top-full mt-1 z-50 flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-white/10 shadow-xl",
                align === "right" ? "right-0" : "left-0"
            )}
            style={{ background: "rgba(15,15,25,0.97)", backdropFilter: "blur(12px)", minWidth: 320 }}
            onMouseDown={(e) => e.stopPropagation()}
        >
            <span className="text-white/40 shrink-0">{icon}</span>
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); submit() }
                    if (e.key === "Escape") { e.preventDefault(); onClose() }
                }}
                placeholder={placeholder}
                className="flex-1 h-7 bg-transparent text-sm text-white placeholder:text-white/30 outline-none"
            />
            <button
                type="button"
                onClick={submit}
                className="h-7 px-2.5 rounded-md bg-violet-500/25 text-xs font-bold text-violet-300 hover:bg-violet-500/40 flex items-center gap-1 shrink-0"
            >
                <Check className="h-3 w-3" />
                {confirmLabel}
            </button>
            <button
                type="button"
                onClick={onClose}
                className="h-7 w-7 flex items-center justify-center rounded-md text-white/30 hover:text-white/70 shrink-0"
            >
                <X className="h-3.5 w-3.5" />
            </button>
        </div>
    )
}

// ── Image popover: upload from device OR paste URL ────────────────
function ImagePopover({ editor, onClose, anchorRect }: { editor: Editor; onClose: () => void; anchorRect?: DOMRect }) {
    const [tab, setTab] = React.useState<"upload" | "url">("upload")
    const [urlValue, setUrlValue] = React.useState("")
    const [uploading, setUploading] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const fileRef = React.useRef<HTMLInputElement>(null)

    const insertUrl = (src: string) => {
        editor.chain().focus().setImage({ src }).run()
        onClose()
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        setError(null)
        try {
            const form = new FormData()
            form.append("file", file)
            const res = await fetch("/api/upload", { method: "POST", body: form })
            const data = await res.json()
            if (!res.ok) throw new Error(data.error ?? "Upload failed")
            insertUrl(data.url)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed")
        } finally {
            setUploading(false)
        }
    }

    const top = anchorRect ? anchorRect.bottom + 6 : 90
    const right = anchorRect ? window.innerWidth - anchorRect.right : 8

    return (
        <div
            className="fixed z-[200] rounded-xl border border-white/10 shadow-xl overflow-hidden"
            style={{ background: "rgba(15,15,25,0.97)", backdropFilter: "blur(12px)", width: 320, top, right }}
            onMouseDown={(e) => e.stopPropagation()}
        >
            {/* Tabs */}
            <div className="flex border-b border-white/8">
                <button
                    type="button"
                    onClick={() => setTab("upload")}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold transition-colors",
                        tab === "upload" ? "text-violet-300 border-b-2 border-violet-400 -mb-px" : "text-white/40 hover:text-white/70"
                    )}
                >
                    <Upload className="h-3.5 w-3.5" />
                    Upload
                </button>
                <button
                    type="button"
                    onClick={() => setTab("url")}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold transition-colors",
                        tab === "url" ? "text-violet-300 border-b-2 border-violet-400 -mb-px" : "text-white/40 hover:text-white/70"
                    )}
                >
                    <Globe className="h-3.5 w-3.5" />
                    URL
                </button>
            </div>

            <div className="p-3">
                {tab === "upload" ? (
                    <div>
                        <input
                            ref={fileRef}
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/avif"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        <button
                            type="button"
                            onClick={() => fileRef.current?.click()}
                            disabled={uploading}
                            className={cn(
                                "w-full flex flex-col items-center justify-center gap-2 py-6 rounded-lg border-2 border-dashed transition-colors",
                                uploading
                                    ? "border-violet-400/40 text-violet-300/60 cursor-not-allowed"
                                    : "border-white/15 text-white/40 hover:border-violet-400/60 hover:text-violet-300 cursor-pointer"
                            )}
                        >
                            {uploading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span className="text-xs">Uploading…</span>
                                </>
                            ) : (
                                <>
                                    <Upload className="h-5 w-5" />
                                    <span className="text-xs font-medium">Click to choose image</span>
                                    <span className="text-[10px] text-white/25">PNG, JPG, GIF, WebP · max 5 MB</span>
                                </>
                            )}
                        </button>
                        {error && <p className="mt-2 text-[11px] text-red-400">{error}</p>}
                    </div>
                ) : (
                    <form
                        onSubmit={(e) => { e.preventDefault(); if (urlValue.trim()) insertUrl(urlValue.trim()) }}
                        className="flex items-center gap-1.5"
                    >
                        <Globe className="h-3.5 w-3.5 text-white/40 shrink-0" />
                        <input
                            type="text"
                            value={urlValue}
                            onChange={(e) => setUrlValue(e.target.value)}
                            placeholder="Paste image URL…"
                            autoFocus
                            className="flex-1 h-8 bg-transparent text-sm text-white placeholder:text-white/30 outline-none"
                        />
                        <button
                            type="submit"
                            disabled={!urlValue.trim()}
                            className="h-7 px-2.5 rounded-md bg-violet-500/25 text-xs font-bold text-violet-300 hover:bg-violet-500/40 disabled:opacity-40 flex items-center gap-1 shrink-0"
                        >
                            <Check className="h-3 w-3" />
                            Insert
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}

interface FormattingToolbarProps {
    editor: Editor
}

function ToolbarButton({
    active,
    disabled,
    onClick,
    children,
    title,
}: {
    active?: boolean
    disabled?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onClick: (e?: any) => void
    children: React.ReactNode
    title: string
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            title={title}
            className={cn(
                "flex items-center justify-center h-8 w-8 rounded-md transition-colors",
                "hover:bg-white/8 active:bg-white/12",
                "disabled:opacity-30 disabled:cursor-not-allowed",
                active && "bg-violet-500/15 text-violet-400"
            )}
        >
            {children}
        </button>
    )
}

function Divider() {
    return <div className="w-px h-5 bg-white/8 mx-1 shrink-0" />
}

export function FormattingToolbar({ editor }: FormattingToolbarProps) {
    const [headingOpen, setHeadingOpen] = React.useState(false)
    const [linkOpen, setLinkOpen] = React.useState(false)
    const [imageOpen, setImageOpen] = React.useState(false)
    const [imageAnchor, setImageAnchor] = React.useState<DOMRect | undefined>()
    const headingRef = React.useRef<HTMLDivElement>(null)
    const linkRef = React.useRef<HTMLDivElement>(null)
    const imageRef = React.useRef<HTMLDivElement>(null)

    // Close dropdowns on outside click — use capture phase to fire before React handlers
    React.useEffect(() => {
        const handler = (e: MouseEvent) => {
            const t = e.target as Node
            if (headingRef.current && !headingRef.current.contains(t)) setHeadingOpen(false)
            if (linkRef.current && !linkRef.current.contains(t)) setLinkOpen(false)
            if (imageRef.current && !imageRef.current.contains(t)) setImageOpen(false)
        }
        // Use 'click' (not mousedown) so the button's own onClick fires first
        document.addEventListener("click", handler)
        return () => document.removeEventListener("click", handler)
    }, [])

    const currentHeading = (() => {
        for (let i = 1; i <= 4; i++) {
            if (editor.isActive("heading", { level: i })) return `H${i}`
        }
        return "Text"
    })()

    return (
        <div className="flex items-center gap-0.5 px-3 py-1.5 border-b border-white/6 bg-bg/60 backdrop-blur-sm overflow-x-auto scrollbar-hide">
            {/* Undo / Redo */}
            <ToolbarButton
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
                title="Undo (Ctrl+Z)"
            >
                <Undo2 className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
                title="Redo (Ctrl+Y)"
            >
                <Redo2 className="h-4 w-4" />
            </ToolbarButton>

            <Divider />

            {/* Heading Selector */}
            <div className="relative" ref={headingRef}>
                <button
                    type="button"
                    onClick={() => setHeadingOpen(!headingOpen)}
                    className={cn(
                        "flex items-center gap-1 h-8 px-2 rounded-md text-xs font-semibold transition-colors",
                        "hover:bg-white/8",
                        currentHeading !== "Text" && "text-violet-400"
                    )}
                >
                    {currentHeading}
                    <ChevronDown className="h-3 w-3 opacity-60" />
                </button>
                {headingOpen && (
                    <div className="absolute top-full left-0 mt-1 w-36 rounded-lg border border-white/10 bg-bg/95 backdrop-blur-md shadow-xl z-50 py-1">
                        <button
                            type="button"
                            onClick={() => {
                                editor.chain().focus().setParagraph().run()
                                setHeadingOpen(false)
                            }}
                            className={cn(
                                "w-full text-left px-3 py-1.5 text-sm hover:bg-white/8",
                                !editor.isActive("heading") && "text-violet-400"
                            )}
                        >
                            Paragraph
                        </button>
                        {[1, 2, 3, 4].map((level) => (
                            <button
                                key={level}
                                type="button"
                                onClick={() => {
                                    editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 | 4 }).run()
                                    setHeadingOpen(false)
                                }}
                                className={cn(
                                    "w-full text-left px-3 py-1.5 hover:bg-white/8",
                                    level === 1 && "text-lg font-bold",
                                    level === 2 && "text-base font-bold",
                                    level === 3 && "text-sm font-semibold",
                                    level === 4 && "text-sm font-medium",
                                    editor.isActive("heading", { level }) && "text-violet-400"
                                )}
                            >
                                Heading {level}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <Divider />

            {/* Text Formatting */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBold().run()}
                active={editor.isActive("bold")}
                title="Bold (Ctrl+B)"
            >
                <Bold className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleItalic().run()}
                active={editor.isActive("italic")}
                title="Italic (Ctrl+I)"
            >
                <Italic className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                active={editor.isActive("underline")}
                title="Underline (Ctrl+U)"
            >
                <Underline className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleStrike().run()}
                active={editor.isActive("strike")}
                title="Strikethrough"
            >
                <Strikethrough className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleHighlight().run()}
                active={editor.isActive("highlight")}
                title="Highlight"
            >
                <Highlighter className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleCode().run()}
                active={editor.isActive("code")}
                title="Inline Code"
            >
                <Code className="h-4 w-4" />
            </ToolbarButton>

            <Divider />

            {/* Lists */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                active={editor.isActive("bulletList")}
                title="Bullet List"
            >
                <List className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                active={editor.isActive("orderedList")}
                title="Numbered List"
            >
                <ListOrdered className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleTaskList().run()}
                active={editor.isActive("taskList")}
                title="Task List"
            >
                <ListChecks className="h-4 w-4" />
            </ToolbarButton>

            <Divider />

            {/* Alignment */}
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign("left").run()}
                active={editor.isActive({ textAlign: "left" })}
                title="Align Left"
            >
                <AlignLeft className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign("center").run()}
                active={editor.isActive({ textAlign: "center" })}
                title="Align Center"
            >
                <AlignCenter className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign("right").run()}
                active={editor.isActive({ textAlign: "right" })}
                title="Align Right"
            >
                <AlignRight className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setTextAlign("justify").run()}
                active={editor.isActive({ textAlign: "justify" })}
                title="Justify"
            >
                <AlignJustify className="h-4 w-4" />
            </ToolbarButton>

            <Divider />

            {/* Block Elements */}
            <ToolbarButton
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                active={editor.isActive("blockquote")}
                title="Blockquote"
            >
                <Quote className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
                onClick={() => editor.chain().focus().setHorizontalRule().run()}
                title="Horizontal Rule"
            >
                <Minus className="h-4 w-4" />
            </ToolbarButton>
            {/* Link button with inline popover */}
            <div className="relative" ref={linkRef}>
                {editor.isActive("link") ? (
                    <ToolbarButton
                        onClick={() => editor.chain().focus().unsetLink().run()}
                        active
                        title="Remove Link"
                    >
                        <Unlink className="h-4 w-4" />
                    </ToolbarButton>
                ) : (
                    <ToolbarButton
                        onClick={() => { setLinkOpen(!linkOpen); setImageOpen(false) }}
                        active={linkOpen}
                        title="Insert Link (Ctrl+K)"
                    >
                        <Link className="h-4 w-4" />
                    </ToolbarButton>
                )}
                {linkOpen && (
                    <InputPopover
                        icon={<Link className="h-3.5 w-3.5" />}
                        placeholder="Paste or type a URL…"
                        initialValue={editor.getAttributes("link").href ?? ""}
                        confirmLabel="Insert"
                        align="right"
                        onConfirm={(href) => {
                            const url = /^https?:\/\//i.test(href) ? href : `https://${href}`
                            editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
                            setLinkOpen(false)
                        }}
                        onClose={() => setLinkOpen(false)}
                    />
                )}
            </div>

            {/* Image button with upload + URL popover */}
            <div className="relative" ref={imageRef}>
                <ToolbarButton
                    onClick={(e) => {
                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
                        setImageAnchor(rect)
                        setLinkOpen(false)
                        setImageOpen(prev => !prev)
                    }}
                    active={imageOpen}
                    title="Insert Image"
                >
                    <ImageIcon className="h-4 w-4" />
                </ToolbarButton>
                {imageOpen && (
                    <ImagePopover
                        editor={editor}
                        onClose={() => setImageOpen(false)}
                        anchorRect={imageAnchor}
                    />
                )}
            </div>
        </div>
    )
}
