"use client"

import { FloatingMenu, FloatingMenuProps } from "@tiptap/react"
import { Sparkles, Heading1, Heading2, List, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type EditorFloatingMenuProps = Omit<FloatingMenuProps, "children">

export const EditorFloatingMenu = (props: EditorFloatingMenuProps) => {
    const { editor } = props

    if (!editor) {
        return null
    }

    return (
        <FloatingMenu
            {...props}
            className="flex w-fit items-center rounded-md border border-white/6 bg-white/3 backdrop-blur-xl shadow-md p-1 gap-1"
            tippyOptions={{ duration: 100 }}
        >
            <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                onClick={() => {
                    // Trigger AI action (to be implemented more fully)
                    editor.chain().focus().insertContent("✨ Generative AI placeholder...").run()
                }}
            >
                <Sparkles className="h-4 w-4" />
                AI Write
            </Button>

            <Separator orientation="vertical" className="h-6" />

            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                data-active={editor.isActive("heading", { level: 1 })}
            >
                <Heading1 className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                data-active={editor.isActive("heading", { level: 2 })}
            >
                <Heading2 className="h-4 w-4" />
            </Button>
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                data-active={editor.isActive("bulletList")}
            >
                <List className="h-4 w-4" />
            </Button>
        </FloatingMenu>
    )
}
