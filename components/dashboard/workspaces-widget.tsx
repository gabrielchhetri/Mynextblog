"use client"

import { useState, useEffect } from "react"
import { Plus, Loader2, Trash2, X, Check, Pencil, Zap, BarChart3, FileText, Copy, TrendingUp } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useWorkspace, Workspace, WorkspaceAnalytics } from "@/lib/workspace-context"
import { useRouter } from "next/navigation"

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

    // Fetch analytics when workspace is active
    useEffect(() => {
        if (!workspace.is_active) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsLoadingAnalytics(true)
        getWorkspaceAnalytics(workspace.id)
            .then(data => setAnalytics(data))
            .catch(err => console.error('Analytics fetch failed:', err))
            .finally(() => setIsLoadingAnalytics(false))
    }, [workspace.is_active, workspace.id, workspace.post_count])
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
                className="p-3 rounded-xl border border-primary/20 bg-primary/5 space-y-3"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-xs font-bold text-ink">Edit Workspace</p>

                {/* Emoji picker */}
                <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-ink-muted uppercase tracking-wider">Icon</p>
                    <div className="flex flex-wrap gap-1.5">
                        {EMOJIS.map(emoji => (
                            <button
                                key={emoji}
                                onClick={() => setEditEmoji(emoji)}
                                className={`h-8 w-8 rounded-lg text-base flex items-center justify-center transition-all ${editEmoji === emoji
                                    ? 'bg-primary/10 ring-2 ring-primary/30 scale-110'
                                    : 'bg-bg border border-border hover:bg-muted'
                                    }`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Name */}
                <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="h-9 text-xs rounded-lg"
                    placeholder="Workspace name..."
                />

                {/* Language */}
                <div className="flex gap-1 flex-wrap">
                    {LANGUAGES.map(lang => (
                        <button
                            key={lang}
                            onClick={() => setEditLanguage(lang)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all border ${editLanguage === lang
                                ? 'bg-teal/10 border-teal/30 text-teal'
                                : 'bg-bg border-border text-ink-muted hover:border-border/60'
                                }`}
                        >
                            {lang}
                        </button>
                    ))}
                </div>

                {/* Color */}
                <div className="flex gap-2">
                    {WORKSPACE_COLORS.map(color => (
                        <button
                            key={color}
                            onClick={() => setEditColor(color)}
                            className={`h-6 w-6 rounded-md shadow-sm transition-transform ${editColor === color ? 'scale-125 ring-2 ring-primary/50' : 'hover:scale-110'
                                }`}
                            style={{ background: color }}
                        />
                    ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                    <Button
                        size="sm"
                        className="flex-1 h-8 text-xs font-bold"
                        onClick={handleSave}
                        disabled={!editName.trim() || isSaving}
                        style={{ background: '#E8321A' }}
                    >
                        {isSaving
                            ? <Loader2 className="h-3 w-3 animate-spin" />
                            : <><Check className="h-3 w-3 mr-1" />Save</>
                        }
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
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
        <motion.div
            onClick={onSwitch}
            className={`rounded-xl cursor-pointer transition-all group border ${workspace.is_active
                ? 'bg-teal/5 border-teal/20'
                : 'border-transparent hover:bg-bg hover:border-border'
                }`}
        >
            {/* Main Row */}
            <div className="flex items-center gap-3 p-3">
                <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center text-lg shrink-0 shadow-md relative"
                    style={{ background: workspace.color }}
                >
                    <span>{workspace.emoji || workspace.name.charAt(0)}</span>
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink truncate">{workspace.name}</p>
                    <p className="text-[11px] text-ink-muted">
                        {workspace.post_count} posts · {workspace.language} · {getLastActivity(workspace.last_activity_at)}
                    </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                    {workspace.is_active ? (
                        <>
                            <span className="text-[9px] font-mono font-black uppercase tracking-widest text-teal">
                                Active
                            </span>
                            <button
                                onClick={handleEditClick}
                                className="p-1.5 rounded-lg hover:bg-muted text-ink-muted hover:text-ink transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Pencil className="h-3 w-3" />
                            </button>
                        </>
                    ) : (
                        <>
                            <span className="text-[10px] font-bold text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity">
                                Switch
                            </span>
                            <button
                                onClick={handleEditClick}
                                className="p-1.5 rounded-lg hover:bg-muted text-ink-muted hover:text-ink transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Pencil className="h-3 w-3" />
                            </button>
                            <button
                                onClick={onDelete}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-ink-muted hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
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
                            {/* Stats grid */}
                            <div className="grid grid-cols-3 gap-2">
                                <div className="bg-bg rounded-lg p-2 text-center border border-border/50">
                                    <p className="text-sm font-black text-ink">{analytics.totalPosts}</p>
                                    <p className="text-[9px] text-ink-muted font-bold uppercase tracking-wide">Posts</p>
                                </div>
                                <div className="bg-bg rounded-lg p-2 text-center border border-border/50">
                                    <p className="text-sm font-black text-ink">{analytics.publishedPosts}</p>
                                    <p className="text-[9px] text-ink-muted font-bold uppercase tracking-wide">Live</p>
                                </div>
                                <div className="bg-bg rounded-lg p-2 text-center border border-border/50">
                                    <p className="text-sm font-black text-ink">{analytics.avgSeoScore || '-'}</p>
                                    <p className="text-[9px] text-ink-muted font-bold uppercase tracking-wide">SEO</p>
                                </div>
                            </div>

                            {/* Words stat */}
                            <div className="bg-bg rounded-lg px-3 py-2 border border-border/50 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="h-3.5 w-3.5 text-teal" />
                                    <span className="text-xs font-bold text-ink-muted">Total Words Written</span>
                                </div>
                                <span className="text-xs font-black text-ink">
                                    {analytics.totalWords.toLocaleString()}
                                </span>
                            </div>
                        </>
                    ) : null}

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2 mt-1">
                        <button
                            onClick={(e) => { e.stopPropagation(); onGenerate() }}
                            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-primary/5 border border-primary/20 text-primary text-xs font-bold hover:bg-primary/10 transition-colors"
                        >
                            <Zap className="h-3.5 w-3.5" />
                            Generate Post
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDuplicate() }}
                            className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-bg border border-border text-ink-muted text-xs font-bold hover:border-border/60 hover:text-ink transition-colors"
                        >
                            <Copy className="h-3.5 w-3.5" />
                            Duplicate
                        </button>
                    </div>
                </motion.div>
            )}
        </motion.div>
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
                <div className="h-12 w-12 rounded-xl bg-bg border border-border flex items-center justify-center mx-auto text-2xl">
                    ✦
                </div>
                <div>
                    <p className="text-xs font-bold text-ink">No workspaces yet</p>
                    <p className="text-[11px] text-ink-muted mt-0.5">Create your first workspace to get started</p>
                </div>
                <Button
                    size="sm"
                    className="h-8 text-xs font-bold"
                    style={{ background: '#E8321A' }}
                    onClick={() => setShowCreateForm(true)}
                >
                    <Plus className="h-3.5 w-3.5 mr-1.5" />
                    Create Workspace
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-2">
            {workspaces.map((workspace, i) => (
                <motion.div
                    key={workspace.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                >
                    <WorkspaceCard
                        workspace={workspace}
                        onSwitch={() => switchWorkspace(workspace)}
                        onDelete={(e) => { e.stopPropagation(); deleteWorkspace(workspace) }}
                        onUpdate={updateWorkspace}
                        onGenerate={() => router.push(`/dashboard/new?workspace=${workspace.id}`)}
                        onDuplicate={() => duplicateWorkspace(workspace)}
                    />
                </motion.div>
            ))}

            {/* Create Form */}
            <AnimatePresence>
                {showCreateForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 space-y-3 mt-2">
                            <p className="text-xs font-bold text-ink">New Workspace</p>

                            {/* Emoji picker */}
                            <div className="space-y-1.5">
                                <p className="text-[10px] font-bold text-ink-muted uppercase tracking-wider">Icon</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {EMOJIS.map(emoji => (
                                        <button
                                            key={emoji}
                                            onClick={() => setNewEmoji(emoji)}
                                            className={`h-8 w-8 rounded-lg text-base flex items-center justify-center transition-all ${newEmoji === emoji
                                                ? 'bg-primary/10 ring-2 ring-primary/30 scale-110'
                                                : 'bg-bg border border-border hover:bg-muted'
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
                                            : 'bg-bg border-border text-ink-muted hover:border-border/60'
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
                                        className={`h-6 w-6 rounded-md shadow-sm transition-transform ${newColor === color ? 'scale-125 ring-2 ring-primary/50' : 'hover:scale-110'
                                            }`}
                                        style={{ background: color }}
                                    />
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    className="flex-1 h-8 text-xs font-bold"
                                    onClick={handleCreate}
                                    disabled={!newName.trim() || isSaving}
                                    style={{ background: '#E8321A' }}
                                >
                                    {isSaving
                                        ? <Loader2 className="h-3 w-3 animate-spin" />
                                        : <><Check className="h-3 w-3 mr-1" />Create</>
                                    }
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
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
                    className="w-full flex items-center gap-2 p-3 rounded-xl border border-dashed border-border text-ink-muted hover:border-primary/30 hover:text-primary transition-all text-sm font-bold mt-2"
                >
                    <Plus className="h-4 w-4" />
                    New Workspace
                </button>
            )}
        </div>
    )
}
