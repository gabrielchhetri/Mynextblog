"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EditorDragHandle } from "./extensions/drag-handle"
import { TemplateSidebar } from "./template-sidebar"
import { SeoSidebar } from "./seo-sidebar"
import { cn } from "@/lib/utils"

interface EditorLayoutProps {
    children: React.ReactNode
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    editor: any
    isTemplateSidebarOpen: boolean
    isSeoSidebarOpen: boolean
    onInsertTemplate: (id: string) => void
    deviceWidth: 'desktop' | 'tablet' | 'mobile'
}

export function EditorLayout({
    children,
    editor,
    isTemplateSidebarOpen,
    isSeoSidebarOpen,
    onInsertTemplate,
    deviceWidth
}: EditorLayoutProps) {

    // Calculate width class based on device
    const containerClass = cn(
        "flex-1 overflow-y-auto bg-white/2 relative transition-all duration-300 ease-in-out flex flex-col items-center",
        {
            "p-8": deviceWidth === 'desktop',
            "p-4": deviceWidth === 'tablet' || deviceWidth === 'mobile'
        }
    )

    const contentWidthClass = cn(
        "bg-white/3 backdrop-blur-xl transition-all duration-300 shadow-sm border border-white/6 min-h-[calc(100vh-140px)]",
        {
            "w-full max-w-screen-lg": deviceWidth === 'desktop',
            "w-[768px]": deviceWidth === 'tablet',
            "w-[375px]": deviceWidth === 'mobile'
        }
    )

    // ...inside component...
    return (
        <div className="flex flex-1 h-[calc(100vh-65px)] overflow-hidden">
            {/* Left Sidebar */}
            <AnimatePresence mode="wait">
                {isTemplateSidebarOpen && (
                    <motion.div
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="z-30 h-full"
                    >
                        <TemplateSidebar
                            isOpen={isTemplateSidebarOpen}
                            onInsertTemplate={onInsertTemplate}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Canvas Area */}
            <motion.div
                layout
                className={containerClass}
                onClick={() => editor?.chain().focus().run()}
            >
                <div className={contentWidthClass}>
                    {editor && <EditorDragHandle editor={editor} />}
                    <div className="py-12 px-8 min-h-full">
                        {children}
                    </div>
                </div>
            </motion.div>

            {/* Right Sidebar */}
            <AnimatePresence mode="wait">
                {isSeoSidebarOpen && (
                    <motion.div
                        initial={{ x: 300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 300, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="z-30 h-full"
                    >
                        <SeoSidebar editor={editor} isOpen={isSeoSidebarOpen} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
