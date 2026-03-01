"use client"

import * as React from "react"
import { ChevronDown, Plus, Loader2, Trash2, X } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useWorkspace } from "@/lib/workspace-context"
import { toast } from "sonner"

const WORKSPACE_COLORS = [
    'linear-gradient(135deg,#0E6E6A,#0A4F4D)',
    'linear-gradient(135deg,#E8321A,#C01A06)',
    'linear-gradient(135deg,#C8921A,#9E6E10)',
    'linear-gradient(135deg,#2B4FBF,#1A3399)',
    'linear-gradient(135deg,#7C3AED,#5B21B6)',
    'linear-gradient(135deg,#DB2777,#9D174D)',
]

const LANGUAGES = ['EN', 'ES', 'FR', 'DE', 'PT-BR', 'HI']

const EMOJIS = ['✦', '🚀', '💡', '🎯', '🌍', '✍️', '📈', '🔥', '💼', '🎨', '🤖', '⚡']

export function WorkspaceSwitcher({ isCollapsed }: { isCollapsed?: boolean }) {
    const [isOpen, setIsOpen] = useState(false)
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [newName, setNewName] = useState('')
    const [newLanguage, setNewLanguage] = useState('EN')
    const [newEmoji, setNewEmoji] = useState('✦')
    const [newColor, setNewColor] = useState(WORKSPACE_COLORS[0])
    const [isSaving, setIsSaving] = useState(false)

    const { workspaces, activeWorkspace, isLoading, switchWorkspace, createWorkspace, deleteWorkspace } = useWorkspace()

    const handleCreate = async () => {
        if (!newName.trim()) return
        setIsSaving(true)
        await createWorkspace(newName, newLanguage, newColor, newEmoji)
        setNewName('')
        setNewLanguage('EN')
        setNewColor(WORKSPACE_COLORS[0])
        setNewEmoji('✦')
        setShowCreateForm(false)
        setIsSaving(false)
    }

    return (
        <DropdownMenu onOpenChange={(open) => {
            setIsOpen(open)
            if (!open) setShowCreateForm(false)
        }}>
            <DropdownMenuTrigger asChild>
                <div className="px-3 mb-4">
                    <Button
                        variant="ghost"
                        className={`w-full flex items-center gap-3 px-3 py-3 h-auto bg-sidebar border border-white/10 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all duration-300 group ${isCollapsed ? "justify-center px-0.5" : "justify-start"}`}
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin text-white/40" />
                        ) : (
                            <>
                                <div
                                    className="h-7 w-7 rounded-lg flex items-center justify-center text-base shrink-0 shadow-lg"
                                    style={{ background: activeWorkspace?.color }}
                                >
                                    {activeWorkspace?.emoji || activeWorkspace?.name?.charAt(0) || 'W'}
                                </div>
                                {!isCollapsed && (
                                    <>
                                        <span className="text-[13px] font-bold text-white truncate flex-1 text-left tracking-tight">
                                            {activeWorkspace?.name || 'Select Workspace'}
                                        </span>
                                        <ChevronDown className={`h-3.5 w-3.5 text-white/40 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                                    </>
                                )}
                            </>
                        )}
                    </Button>
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                className="w-72 shadow-2xl rounded-xl p-1.5 !bg-[#0F1219] border border-white/10"
                align="start"
                side="right"
                sideOffset={14}
            >
                <DropdownMenuLabel className="font-mono text-[9px] font-black tracking-[0.2em] uppercase !text-white/40 px-3 py-3">
                    Your Workspaces
                </DropdownMenuLabel>

                <div className="space-y-1">
                    {workspaces.map((workspace) => (
                        <div
                            key={workspace.id}
                            onClick={() => switchWorkspace(workspace)}
                            className="flex items-center gap-3 px-3 py-3 cursor-pointer rounded-lg hover:bg-white/[0.08] group transition-all duration-200"
                        >
                            <div
                                className="h-8 w-8 rounded-lg flex items-center justify-center text-base shrink-0 shadow-md"
                                style={{ background: workspace.color }}
                            >
                                {workspace.emoji || workspace.name.charAt(0)}
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                                <span className="text-[13px] font-bold text-white truncate">
                                    {workspace.name}
                                </span>
                                <span className="text-[10px] font-medium text-white/50 leading-none mt-1">
                                    {workspace.post_count} posts · {workspace.language}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                {workspace.is_active && (
                                    <div className="h-2 w-2 rounded-full bg-teal shadow-[0_0_12px_rgba(14,110,106,0.6)]" />
                                )}
                                {!workspace.is_active && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            deleteWorkspace(workspace)
                                        }}
                                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all"
                                    >
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <DropdownMenuSeparator className="!bg-white/10 my-1.5" />

                <AnimatePresence>
                    {showCreateForm ? (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="px-3 py-2 space-y-3 overflow-hidden"
                        >
                            <Input
                                placeholder="Workspace name..."
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                                className="h-8 text-xs !bg-white/10 !border-white/20 !text-white placeholder:!text-white/30 rounded-lg"
                                autoFocus
                            />
                            <div className="space-y-1.5">
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Icon</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {EMOJIS.map(emoji => (
                                        <button
                                            key={emoji}
                                            onClick={() => setNewEmoji(emoji)}
                                            className={`h-7 w-7 rounded-lg text-sm flex items-center justify-center transition-all ${newEmoji === emoji
                                                ? 'bg-white/20 ring-2 ring-white/30 scale-110'
                                                : 'bg-white/10 hover:bg-white/20'
                                                }`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-1 flex-wrap">
                                {LANGUAGES.map(lang => (
                                    <button
                                        key={lang}
                                        onClick={() => setNewLanguage(lang)}
                                        className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${newLanguage === lang ? 'bg-teal text-white' : 'bg-white/10 text-white/50 hover:bg-white/20'}`}
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                {WORKSPACE_COLORS.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setNewColor(color)}
                                        className={`h-6 w-6 rounded-md shadow-md transition-transform ${newColor === color ? 'scale-125 ring-2 ring-white/50' : 'hover:scale-110'}`}
                                        style={{ background: color }}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    className="flex-1 h-8 text-xs font-bold bg-teal hover:bg-teal/80 text-white"
                                    onClick={handleCreate}
                                    disabled={!newName.trim() || isSaving}
                                >
                                    {isSaving ? <Loader2 className="h-3 w-3 animate-spin" /> : 'Create'}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-8 w-8 p-0 !text-white/40 hover:!text-white hover:!bg-white/10"
                                    onClick={() => setShowCreateForm(false)}
                                >
                                    <X className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </motion.div>
                    ) : (
                        <div
                            onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setShowCreateForm(true)
                            }}
                            className="flex items-center gap-2.5 px-3 py-3 cursor-pointer text-white hover:bg-white/[0.08] rounded-lg text-[12px] font-bold transition-all duration-200"
                        >
                            <Plus className="h-4 w-4" />
                            New Workspace
                        </div>
                    )}
                </AnimatePresence>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
