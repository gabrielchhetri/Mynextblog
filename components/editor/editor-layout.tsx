"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { EditorDragHandle } from "./extensions/drag-handle"
import { TemplateSidebar } from "./template-sidebar"
import { SeoSidebar } from "./seo-sidebar"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface EditorLayoutProps {
    children: React.ReactNode
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    editor: any
    isTemplateSidebarOpen: boolean
    isSeoSidebarOpen: boolean
    onInsertTemplate: (id: string) => void
    deviceWidth: 'desktop' | 'tablet' | 'mobile'
    isMobileViewport?: boolean
    onCloseSeoSidebar?: () => void
    onCloseTemplateSidebar?: () => void
}

export function EditorLayout({
    children,
    editor,
    isTemplateSidebarOpen,
    isSeoSidebarOpen,
    onInsertTemplate,
    deviceWidth,
    isMobileViewport = false,
    onCloseSeoSidebar,
    onCloseTemplateSidebar,
}: EditorLayoutProps) {

    // Calculate width class based on device
    const containerClass = cn(
        "flex-1 overflow-y-auto bg-white/1 relative transition-all duration-300 ease-in-out flex flex-col items-center",
        {
            "p-8": deviceWidth === 'desktop',
            "p-4": deviceWidth === 'tablet' || deviceWidth === 'mobile'
        }
    )

    const contentWidthClass = cn(
        "bg-white/2 transition-all duration-300 shadow-sm border border-white/6 min-h-[calc(100vh-140px)]",
        {
            "w-full max-w-screen-lg": deviceWidth === 'desktop',
            "w-[768px]": deviceWidth === 'tablet',
            "w-[375px]": deviceWidth === 'mobile'
        }
    )

    return (
        <div className="flex flex-1 min-h-0 overflow-hidden relative">
            {/* Left Sidebar — overlay on mobile */}
            <AnimatePresence mode="wait">
                {isTemplateSidebarOpen && (
                    <>
                        {isMobileViewport && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 bg-black/40 z-40"
                                onClick={onCloseTemplateSidebar}
                            />
                        )}
                        <motion.div
                            initial={{ x: -300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -300, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className={cn(
                                "z-50 h-full",
                                isMobileViewport && "fixed left-0 top-[65px] bottom-0"
                            )}
                        >
                            {isMobileViewport && (
                                <button
                                    onClick={onCloseTemplateSidebar}
                                    className="absolute top-3 right-3 z-50 rounded-full bg-white dark:bg-surface p-1.5 shadow-md hover:bg-gray-100"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                            <TemplateSidebar
                                isOpen={isTemplateSidebarOpen}
                                onInsertTemplate={onInsertTemplate}
                            />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Main Canvas Area */}
            <div
                className={containerClass}
                onClick={() => editor?.chain().focus().run()}
            >
                <div className={contentWidthClass}>
                    {editor && <EditorDragHandle editor={editor} />}
                    <div className={cn("py-12 min-h-full", isMobileViewport ? "px-4" : "px-8")}>
                        {children}
                    </div>
                </div>
            </div>

            {/* Right Sidebar — overlay on mobile */}
            <AnimatePresence mode="wait">
                {isSeoSidebarOpen && (
                    <>
                        {isMobileViewport && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 bg-black/40 z-40"
                                onClick={onCloseSeoSidebar}
                            />
                        )}
                        <motion.div
                            initial={{ x: 300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 300, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className={cn(
                                "z-50 h-full",
                                isMobileViewport && "fixed right-0 top-[65px] bottom-0"
                            )}
                        >
                            {isMobileViewport && (
                                <button
                                    onClick={onCloseSeoSidebar}
                                    className="absolute top-3 left-3 z-50 rounded-full bg-white dark:bg-surface p-1.5 shadow-md hover:bg-gray-100"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                            <SeoSidebar editor={editor} isOpen={isSeoSidebarOpen} />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
