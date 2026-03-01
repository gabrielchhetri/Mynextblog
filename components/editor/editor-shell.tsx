"use client"

import * as React from "react"

import { EditorDragHandle } from "./extensions/drag-handle"

interface EditorShellProps {
    children: React.ReactNode
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    editor?: any
}

export function EditorShell({ children, editor }: EditorShellProps) {
    return (
        <div className="flex-1 flex flex-col h-[calc(100vh-65px)] overflow-hidden relative">
            {editor && <EditorDragHandle editor={editor} />}
            {children}
        </div>
    )
}
