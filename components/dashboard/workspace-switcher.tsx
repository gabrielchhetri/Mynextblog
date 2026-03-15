"use client"

import * as React from "react"
import { ChevronDown, Plus, Loader2, Trash2, X } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useWorkspace } from "@/lib/workspace-context"

const WORKSPACE_COLORS = [
    'linear-gradient(135deg,#8B5CF6,#6D28D9)',
    'linear-gradient(135deg,#6366F1,#4338CA)',
    'linear-gradient(135deg,#3B82F6,#2563EB)',
    'linear-gradient(135deg,#0EA5E9,#0284C7)',
    'linear-gradient(135deg,#EC4899,#DB2777)',
    'linear-gradient(135deg,#F97316,#EA580C)',
]

// Hex values from old palette that should be migrated
const OLD_COLOR_HEX_MAP: [RegExp, string][] = [
    [/#14B8A6|#0D9488|#10B981|#059669|#0E6E6A|#0A4F4D/i, WORKSPACE_COLORS[0]],       // teal/green → violet
    [/#EF4444|#DC2626|#B91C1C/i, 'linear-gradient(135deg,#EC4899,#DB2777)'],  // red → pink
    [/#F59E0B|#D97706|#B45309/i, 'linear-gradient(135deg,#F97316,#EA580C)'],  // amber → orange
    [/#7C3AED|#5B21B6|#4C1D95/i, 'linear-gradient(135deg,#6366F1,#4338CA)'],  // old purple → indigo
    [/#DB2777|#9D174D|#831843/i, 'linear-gradient(135deg,#EC4899,#DB2777)'],  // old pink → new pink
]

function normalizeColor(color: string | undefined): string {
    if (!color) return WORKSPACE_COLORS[0]
    // Check if the color already uses new palette hex values
    if (WORKSPACE_COLORS.includes(color.replace(/\s/g, ''))) return color
    // Check against old hex patterns
    for (const [pattern, replacement] of OLD_COLOR_HEX_MAP) {
        if (pattern.test(color)) return replacement
    }
    return color
}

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
                        className={`w-full flex items-center gap-3 px-3 py-2.5 h-auto border border-border/60 rounded-xl hover:bg-surface-2 transition-all duration-200 group ${isCollapsed ? "justify-center px-0.5" : "justify-start"}`}
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin text-ink-faint" />
                        ) : (
                            <>
                                <div
                                    className="h-7 w-7 rounded-lg flex items-center justify-center text-sm shrink-0 shadow-sm"
                                    style={{ background: normalizeColor(activeWorkspace?.color) }}
                                >
                                    {activeWorkspace?.emoji || activeWorkspace?.name?.charAt(0) || 'W'}
                                </div>
                                {!isCollapsed && (
                                    <>
                                        <span className="text-[13px] font-semibold text-ink truncate flex-1 text-left">
                                            {activeWorkspace?.name || 'Select Workspace'}
                                        </span>
                                        <ChevronDown className={`h-3.5 w-3.5 text-ink-faint transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                                    </>
                                )}
                            </>
                        )}
                    </Button>
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                className="w-72 rounded-2xl p-2 bg-white border border-border shadow-lg"
                align="start"
                side="bottom"
                sideOffset={6}
            >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted px-3 py-2">
                    Your Workspaces
                </p>

                <div className="space-y-0.5">
                    {workspaces.map((workspace) => (
                        <div
                            key={workspace.id}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && switchWorkspace(workspace)}
                            onClick={() => switchWorkspace(workspace)}
                            className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-xl group transition-all duration-200 ${
                                workspace.is_active
                                    ? "bg-violet/5"
                                    : "hover:bg-surface-2"
                            }`}
                        >
                            <div
                                className="h-8 w-8 rounded-lg flex items-center justify-center text-sm shrink-0 shadow-sm"
                                style={{ background: normalizeColor(workspace.color) }}
                            >
                                {workspace.emoji || workspace.name.charAt(0)}
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                                <span className="text-[13px] font-semibold text-ink truncate">
                                    {workspace.name}
                                </span>
                                <span className="text-[11px] text-ink-muted leading-none mt-0.5">
                                    {workspace.post_count} posts · {workspace.language}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                {workspace.is_active && (
                                    <div className="h-2 w-2 rounded-full bg-teal" />
                                )}
                                {!workspace.is_active && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            deleteWorkspace(workspace)
                                        }}
                                        aria-label={`Delete ${workspace.name} workspace`}
                                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-50 text-ink-faint hover:text-red-500 transition-all"
                                    >
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <DropdownMenuSeparator className="my-1.5" />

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
                                className="h-9 text-xs rounded-lg"
                                autoFocus
                            />
                            <div className="space-y-1.5">
                                <p className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider">Icon</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {EMOJIS.map(emoji => (
                                        <button
                                            key={emoji}
                                            onClick={() => setNewEmoji(emoji)}
                                            className={`h-7 w-7 rounded-lg text-sm flex items-center justify-center transition-all ${newEmoji === emoji
                                                ? 'bg-violet/10 ring-2 ring-violet/30 scale-110'
                                                : 'bg-surface-2 hover:bg-surface-3'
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
                                        className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all border ${newLanguage === lang
                                            ? 'bg-teal/10 border-teal/30 text-teal'
                                            : 'bg-surface-2 border-border text-ink-muted hover:bg-surface-3'
                                        }`}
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
                                        className={`h-6 w-6 rounded-md shadow-sm transition-transform ${newColor === color ? 'scale-125 ring-2 ring-violet/40' : 'hover:scale-110'}`}
                                        style={{ background: color }}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    className="flex-1 h-8 text-xs font-semibold bg-violet hover:bg-violet/90 text-white"
                                    onClick={handleCreate}
                                    disabled={!newName.trim() || isSaving}
                                >
                                    {isSaving ? <Loader2 className="h-3 w-3 animate-spin" /> : 'Create'}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    aria-label="Cancel"
                                    className="h-8 w-8 p-0"
                                    onClick={() => setShowCreateForm(false)}
                                >
                                    <X className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </motion.div>
                    ) : (
                        <div
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    setShowCreateForm(true)
                                }
                            }}
                            onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setShowCreateForm(true)
                            }}
                            className="flex items-center gap-2.5 px-3 py-2.5 cursor-pointer text-ink-muted hover:text-violet hover:bg-surface-2 rounded-xl text-[12px] font-semibold transition-all duration-200"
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
