"use client"

import { BubbleMenu, BubbleMenuProps, isNodeSelection } from "@tiptap/react"
import { Bold, Italic, Code, Heading1, Heading2 } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"
import { Separator } from "@/components/ui/separator"

type EditorBubbleMenuProps = Omit<BubbleMenuProps, "children">

export const EditorBubbleMenu = (props: EditorBubbleMenuProps) => {
  const { editor } = props

  if (!editor) {
    return null
  }

  return (
    <BubbleMenu
      {...props}
      className="flex w-fit items-center rounded-md border border-white/6 bg-white/2 shadow-md p-1 gap-1"
      tippyOptions={{ duration: 100 }}
      shouldShow={({ editor, view, state, from, to }) => {
        const { selection } = state
        const { empty } = selection

        // Don't show on empty selection
        if (empty) {
          return false
        }

        // Don't show on images or other node selections if desired
        if (isNodeSelection(selection)) {
          return false
        }

        return true
      }}
    >
      <Toggle
        size="sm"
        pressed={editor.isActive("bold")}
        onPressedChange={() => editor.chain().focus().toggleBold().run()}
        aria-label="Bold"
      >
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("italic")}
        onPressedChange={() => editor.chain().focus().toggleItalic().run()}
        aria-label="Italic"
      >
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("code")}
        onPressedChange={() => editor.chain().focus().toggleCode().run()}
        aria-label="Code"
      >
        <Code className="h-4 w-4" />
      </Toggle>

      <Separator orientation="vertical" className="h-6" />

      <Toggle
        size="sm"
        pressed={editor.isActive("heading", { level: 1 })}
        onPressedChange={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        aria-label="Heading 1"
      >
        <Heading1 className="h-4 w-4" />
      </Toggle>
      <Toggle
        size="sm"
        pressed={editor.isActive("heading", { level: 2 })}
        onPressedChange={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        aria-label="Heading 2"
      >
        <Heading2 className="h-4 w-4" />
      </Toggle>
    </BubbleMenu>
  )
}
