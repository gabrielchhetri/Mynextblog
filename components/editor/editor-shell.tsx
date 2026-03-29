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
        <div className="flex flex-col overflow-hidden relative" style={{ height: '100dvh' }}>
            {editor && <EditorDragHandle editor={editor} />}
            {children}
        </div>
    )
}
