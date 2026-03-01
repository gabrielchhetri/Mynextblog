"use client"

import React, { useEffect, useState, useRef } from 'react'
import { Editor } from '@tiptap/react'
import { GripVertical, Plus, Trash, Copy } from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface EditorDragHandleProps {
    editor: Editor
}

export const EditorDragHandle = ({ editor }: EditorDragHandleProps) => {
    const [position, setPosition] = useState<number | null>(null)
    const menuRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!editor) return

        const updatePosition = () => {
            const { from } = editor.state.selection
            const dom = editor.view.domAtPos(from).node as HTMLElement

            // Find the direct child of the editor content
            let block = dom
            while (block && block.parentElement !== editor.view.dom) {
                if (!block.parentElement) break
                block = block.parentElement as HTMLElement
            }

            if (block && block.getBoundingClientRect) {
                const editorRect = editor.view.dom.getBoundingClientRect()
                const blockRect = block.getBoundingClientRect()
                // Position relative to the editor container
                // We assume the drag handle is in a relative container wrapping the editor
                const top = blockRect.top - editorRect.top
                setPosition(top)
                // Store node info for actions if needed (though selection usually tracks this)
            } else {
                setPosition(null)
            }
        }

        editor.on('selectionUpdate', updatePosition)
        editor.on('update', updatePosition)
        editor.on('blur', () => {
            // Optional: hide on blur
            // setPosition(null)
        })

        return () => {
            editor.off('selectionUpdate', updatePosition)
            editor.off('update', updatePosition)
        }
    }, [editor])

    if (position === null) return null

    return (
        <div
            className="absolute left-2 w-6 h-6 flex items-center justify-center cursor-grab text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-all duration-200 z-50"
            style={{
                top: position,
                transform: 'translateY(2px)' // Fine-tune alignment with text baseline
            }}
        >
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <GripVertical className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" side="left">
                    <DropdownMenuItem onClick={() => {
                        const { from, to } = editor.state.selection
                        editor.chain().deleteRange({ from, to }).run()
                    }}>
                        <Trash className="w-4 h-4 mr-2" /> Delete
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                        const { selection } = editor.state
                        const slice = selection.content()
                        editor.chain().insertContentAt(selection.to, slice.content).run()
                    }}>
                        <Copy className="w-4 h-4 mr-2" /> Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                        editor.chain().insertContentAt(editor.state.selection.to, { type: 'paragraph' }).focus().run()
                    }}>
                        <Plus className="w-4 h-4 mr-2" /> Insert Below
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
