"use client"

import { useState, useEffect } from "react"
import { Plus, Loader2, Trash2, X, Check, Pencil, Zap, Copy, TrendingUp } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useWorkspace, Workspace, WorkspaceAnalytics } from "@/lib/workspace-context"
import { useRouter } from "next/navigation"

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

function getLastActivity(dateStr: string) {
    if (!dateStr) return 'No activity'
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    if (mins < 60) return `${mins}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days === 1) return 'Yesterday'
    return `${days}d ago`
}

interface WorkspaceCardProps {
    workspace: Workspace
    onSwitch: () => void
    onDelete: (e: React.MouseEvent) => void
    onUpdate: (id: string, updates: Partial<Workspace>) => Promise<void>
    onGenerate: () => void
    onDuplicate: () => void
}

function WorkspaceCard({ workspace, onSwitch, onDelete, onUpdate, onGenerate, onDuplicate }: WorkspaceCardProps) {
    const [analytics, setAnalytics] = useState<WorkspaceAnalytics | null>(null)
    const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false)
    const { getWorkspaceAnalytics } = useWorkspace()

    useEffect(() => {
        if (!workspace.is_active) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsLoadingAnalytics(true)
        getWorkspaceAnalytics(workspace.id)
            .then(data => setAnalytics(data))
            .catch(err => console.error('Analytics fetch failed:', err))
            .finally(() => setIsLoadingAnalytics(false))
    }, [workspace.is_active, workspace.id, workspace.post_count, getWorkspaceAnalytics])

    const [isEditing, setIsEditing] = useState(false)
    const [editName, setEditName] = useState(workspace.name)
    const [editEmoji, setEditEmoji] = useState(workspace.emoji || '✦')
    const [editColor, setEditColor] = useState(workspace.color)
    const [editLanguage, setEditLanguage] = useState(workspace.language)
    const [isSaving, setIsSaving] = useState(false)

    const handleSave = async (e: React.MouseEvent) => {
        e.stopPropagation()
        if (!editName.trim()) return
        setIsSaving(true)
        await onUpdate(workspace.id, {
            name: editName.trim(),
            emoji: editEmoji,
            color: editColor,
            language: editLanguage,
        })
        setIsSaving(false)
        setIsEditing(false)
    }

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        setEditName(workspace.name)
        setEditEmoji(workspace.emoji || '✦')
        setEditColor(workspace.color)
        setEditLanguage(workspace.language)
        setIsEditing(true)
    }

    if (isEditing) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 rounded-xl border border-violet/20 bg-violet/[0.03] space-y-3"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-xs font-semibold text-ink">Edit Workspace</p>

                <div className="space-y-1.5">
                    <p className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider">Icon</p>
                    <div className="flex flex-wrap gap-1.5">
                        {EMOJIS.map(emoji => (
                            <button
                                key={emoji}
                                onClick={() => setEditEmoji(emoji)}
                                className={`h-7 w-7 rounded-lg text-sm flex items-center justify-center transition-all ${editEmoji === emoji
                                    ? 'bg-violet/10 ring-2 ring-violet/30 scale-110'
                                    : 'bg-surface-2 hover:bg-surface-3'
                                    }`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="h-9 text-xs rounded-lg"
                    placeholder="Workspace name..."
                />

                <div className="flex gap-1 flex-wrap">
                    {LANGUAGES.map(lang => (
                        <button
                            key={lang}
                            onClick={() => setEditLanguage(lang)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all border ${editLanguage === lang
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
                            onClick={() => setEditColor(color)}
                            className={`h-6 w-6 rounded-md shadow-sm transition-transform ${editColor === color ? 'scale-125 ring-2 ring-violet/40' : 'hover:scale-110'
                                }`}
                            style={{ background: color }}
                        />
                    ))}
                </div>

                <div className="flex gap-2">
                    <Button
                        size="sm"
                        className="flex-1 h-8 text-xs font-semibold bg-violet hover:bg-violet/90"
                        onClick={handleSave}
                        disabled={!editName.trim() || isSaving}
                    >
                        {isSaving
                            ? <Loader2 className="h-3 w-3 animate-spin" />
                            : <><Check className="h-3 w-3 mr-1" />Save</>
                        }
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        aria-label="Cancel editing"
                        className="h-8 w-8 p-0"
                        onClick={(e) => { e.stopPropagation(); setIsEditing(false) }}
                    >
                        <X className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </motion.div>
        )
    }

    return (
        <div
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSwitch()}
            onClick={onSwitch}
            className={`rounded-xl cursor-pointer transition-all group ${workspace.is_active
                ? 'bg-violet/[0.03] border border-violet/15'
                : 'border border-transparent hover:bg-surface-2/50 hover:border-border/40'
                }`}
        >
            {/* Main Row */}
            <div className="flex items-center gap-3 p-3">
                <div
                    className="h-9 w-9 rounded-lg flex items-center justify-center text-base shrink-0 shadow-sm"
                    style={{ background: normalizeColor(workspace.color) }}
                >
                    <span>{workspace.emoji || workspace.name.charAt(0)}</span>
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-ink truncate">{workspace.name}</p>
                    <p className="text-[11px] text-ink-muted">
                        {workspace.post_count} posts · {workspace.language} · {getLastActivity(workspace.last_activity_at)}
                    </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                    {workspace.is_active ? (
                        <>
                            <span className="text-[10px] font-bold text-teal">
                                Active
                            </span>
                            <button
                                onClick={handleEditClick}
                                aria-label={`Edit ${workspace.name}`}
                                className="p-1.5 rounded-lg hover:bg-surface-2 text-ink-faint hover:text-ink transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Pencil className="h-3 w-3" />
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleEditClick}
                                aria-label={`Edit ${workspace.name}`}
                                className="p-1.5 rounded-lg hover:bg-surface-2 text-ink-faint hover:text-ink transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Pencil className="h-3 w-3" />
                            </button>
                            <button
                                onClick={onDelete}
                                aria-label={`Delete ${workspace.name}`}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-ink-faint hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 className="h-3 w-3" />
                            </button>
                        </>
                    )}
                </div>
            </div>

            {workspace.is_active && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-3 pb-3 space-y-2"
                    onClick={(e) => e.stopPropagation()}
                >
                    {isLoadingAnalytics ? (
                        <div className="flex justify-center py-3">
                            <Loader2 className="h-4 w-4 animate-spin text-ink-muted" />
                        </div>
                    ) : analytics ? (
                        <>
                            <div className="grid grid-cols-3 gap-2">
                                <div className="bg-surface-2/50 rounded-lg p-2 text-center">
                                    <p className="text-sm font-bold text-ink">{analytics.totalPosts}</p>
                                    <p className="text-[9px] text-ink-muted font-medium uppercase tracking-wide">Posts</p>
                                </div>
                                <div className="bg-surface-2/50 rounded-lg p-2 text-center">
                                    <p className="text-sm font-bold text-ink">{analytics.publishedPosts}</p>
                                    <p className="text-[9px] text-ink-muted font-medium uppercase tracking-wide">Live</p>
                                </div>
                                <div className="bg-surface-2/50 rounded-lg p-2 text-center">
                                    <p className="text-sm font-bold text-ink">{analytics.avgSeoScore || '-'}</p>
                                    <p className="text-[9px] text-ink-muted font-medium uppercase tracking-wide">SEO</p>
                                </div>
                            </div>

                            <div className="bg-surface-2/50 rounded-lg px-3 py-2 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="h-3.5 w-3.5 text-teal" />
                                    <span className="text-[11px] font-medium text-ink-muted">Total Words</span>
                                </div>
                                <span className="text-[12px] font-bold text-ink">
                                    {analytics.totalWords.toLocaleString()}
                                </span>
                            </div>
                        </>
                    ) : null}

                    <div className="grid grid-cols-2 gap-2 mt-1">
                        <button
                            onClick={(e) => { e.stopPropagation(); onGenerate() }}
                            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-violet/5 border border-violet/15 text-violet text-[11px] font-semibold hover:bg-violet/10 transition-colors"
                        >
                            <Zap className="h-3.5 w-3.5" />
                            Generate
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDuplicate() }}
                            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-surface-2/50 border border-border/40 text-ink-muted text-[11px] font-semibold hover:bg-surface-2 transition-colors"
                        >
                            <Copy className="h-3.5 w-3.5" />
                            Duplicate
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    )
}

export function WorkspacesWidget() {
    const { workspaces, isLoading, switchWorkspace, createWorkspace, updateWorkspace, deleteWorkspace, duplicateWorkspace } = useWorkspace()
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [newName, setNewName] = useState('')
    const [newLanguage, setNewLanguage] = useState('EN')
    const [newColor, setNewColor] = useState(WORKSPACE_COLORS[0])
    const [newEmoji, setNewEmoji] = useState('✦')
    const [isSaving, setIsSaving] = useState(false)
    const router = useRouter()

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

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader2 className="h-5 w-5 animate-spin text-ink-muted" />
            </div>
        )
    }

    if (workspaces.length === 0) {
        return (
            <div className="py-8 text-center space-y-3">
                <div className="h-12 w-12 rounded-xl bg-surface-2 flex items-center justify-center mx-auto text-2xl">
                    ✦
                </div>
                <div>
                    <p className="text-xs font-semibold text-ink">No workspaces yet</p>
                    <p className="text-[11px] text-ink-muted mt-0.5">Create your first workspace to get started</p>
                </div>
                <Button
                    size="sm"
                    className="h-8 text-xs font-semibold bg-violet hover:bg-violet/90"
                    onClick={() => setShowCreateForm(true)}
                >
                    <Plus className="h-3.5 w-3.5 mr-1.5" />
                    Create Workspace
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-1">
            {workspaces.map((workspace, i) => (
                <WorkspaceCard
                    key={workspace.id}
                    workspace={workspace}
                    onSwitch={() => switchWorkspace(workspace)}
                    onDelete={(e) => { e.stopPropagation(); deleteWorkspace(workspace) }}
                    onUpdate={updateWorkspace}
                    onGenerate={() => router.push(`/dashboard/new?workspace=${workspace.id}`)}
                    onDuplicate={() => duplicateWorkspace(workspace)}
                />
            ))}

            <AnimatePresence>
                {showCreateForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 rounded-xl border border-violet/15 bg-violet/[0.03] space-y-3 mt-1">
                            <p className="text-xs font-semibold text-ink">New Workspace</p>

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

                            <Input
                                placeholder="Workspace name..."
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                                className="h-9 text-xs rounded-lg"
                                autoFocus
                            />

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
                                        className={`h-6 w-6 rounded-md shadow-sm transition-transform ${newColor === color ? 'scale-125 ring-2 ring-violet/40' : 'hover:scale-110'
                                            }`}
                                        style={{ background: color }}
                                    />
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    className="flex-1 h-8 text-xs font-semibold bg-violet hover:bg-violet/90"
                                    onClick={handleCreate}
                                    disabled={!newName.trim() || isSaving}
                                >
                                    {isSaving
                                        ? <Loader2 className="h-3 w-3 animate-spin" />
                                        : <><Check className="h-3 w-3 mr-1" />Create</>
                                    }
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    aria-label="Cancel"
                                    className="h-8 w-8 p-0"
                                    onClick={() => { setShowCreateForm(false); setNewName('') }}
                                >
                                    <X className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!showCreateForm && (
                <button
                    onClick={() => setShowCreateForm(true)}
                    className="w-full flex items-center gap-2 p-3 rounded-xl border border-dashed border-border/60 text-ink-muted hover:border-violet/30 hover:text-violet transition-all text-[12px] font-semibold mt-1"
                >
                    <Plus className="h-4 w-4" />
                    New Workspace
                </button>
            )}
        </div>
    )
}
