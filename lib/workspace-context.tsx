"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import type { RealtimeChannel } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase-client"
import { toast } from "sonner"
import { canCreateWorkspace } from "@/lib/tier-limits"

export interface Workspace {
    id: string
    name: string
    emoji: string
    post_count: number
    language: string
    color: string
    is_active: boolean
    last_activity_at: string
    default_language: string
    default_style: string
    default_tone: string
}

export interface WorkspaceAnalytics {
    totalPosts: number
    publishedPosts: number
    draftPosts: number
    totalWords: number
    avgSeoScore: number
    avgWordCount: number
}

interface WorkspaceContextType {
    workspaces: Workspace[]
    activeWorkspace: Workspace | null
    isLoading: boolean
    switchWorkspace: (workspace: Workspace) => Promise<void>
    createWorkspace: (name: string, language: string, color: string, emoji: string) => Promise<void>
    updateWorkspace: (id: string, updates: Partial<Workspace>) => Promise<void>
    deleteWorkspace: (workspace: Workspace) => Promise<void>
    duplicateWorkspace: (workspace: Workspace) => Promise<void>
    getWorkspaceAnalytics: (workspaceId: string) => Promise<WorkspaceAnalytics>
    refreshWorkspaces: () => Promise<void>
}

const WorkspaceContext = createContext<WorkspaceContextType | null>(null)

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
    const [workspaces, setWorkspaces] = useState<Workspace[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const supabase = createClient()

    const refreshWorkspaces = useCallback(async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data, error } = await supabase
            .from('workspaces')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: true })

        if (!error && data) setWorkspaces(data as Workspace[])
        setIsLoading(false)
    }, [supabase])

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        refreshWorkspaces()

        // M-11: Fix async realtime cleanup — capture channels in outer scope so cleanup is synchronous
        let draftsChannel: RealtimeChannel | null = null
        let workspacesChannel: RealtimeChannel | null = null

        const setup = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            draftsChannel = supabase
                .channel('workspace-drafts-changes')
                .on(
                    'postgres_changes',
                    {
                        event: '*',
                        schema: 'public',
                        table: 'drafts',
                        filter: `user_id=eq.${user.id}`
                    },
                    () => {
                        refreshWorkspaces()
                    }
                )
                .subscribe()

            workspacesChannel = supabase
                .channel('workspaces-changes')
                .on(
                    'postgres_changes',
                    {
                        event: '*',
                        schema: 'public',
                        table: 'workspaces',
                        filter: `user_id=eq.${user.id}`
                    },
                    () => {
                        refreshWorkspaces()
                    }
                )
                .subscribe()
        }

        setup()

        return () => {
            if (draftsChannel) supabase.removeChannel(draftsChannel)
            if (workspacesChannel) supabase.removeChannel(workspacesChannel)
        }
    }, [refreshWorkspaces])

    const switchWorkspace = async (workspace: Workspace) => {
        if (workspace.is_active) return

        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        // Optimistic update
        setWorkspaces(prev => prev.map(w => ({
            ...w,
            is_active: w.id === workspace.id
        })))

        const { error: deactivateError } = await supabase
            .from('workspaces')
            .update({ is_active: false })
            .eq('user_id', user.id)

        if (deactivateError) {
            toast.error('Failed to switch workspace')
            refreshWorkspaces()
            return
        }

        const { error: activateError } = await supabase
            .from('workspaces')
            .update({ is_active: true })
            .eq('id', workspace.id)

        if (activateError) {
            toast.error('Failed to switch workspace')
            refreshWorkspaces()
        } else {
            toast.success(`Switched to ${workspace.name}`)
            refreshWorkspaces()
        }
    }

    const createWorkspace = async (name: string, language: string, color: string, emoji: string) => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        // Enforce tier-based workspace limits
        const { data: profile } = await supabase
            .from('profiles')
            .select('subscription_tier')
            .eq('id', user.id)
            .single()

        const tier = profile?.subscription_tier ?? null
        if (!canCreateWorkspace(tier, workspaces.length)) {
            toast.error(tier ? 'Workspace limit reached. Upgrade your plan to create more workspaces.' : 'Purchase a plan to create workspaces.')
            return
        }

        const { data, error } = await supabase
            .from('workspaces')
            .insert({
                user_id: user.id,
                name: name.trim(),
                language,
                color,
                emoji: emoji || '✦',
                is_active: false,
                post_count: 0,
                last_activity_at: new Date().toISOString(),
                default_language: language,
                default_style: 'professional',
                default_tone: 'neutral',
            })
            .select()
            .single()

        if (error) {
            toast.error('Failed to create workspace')
            console.error(error)
        } else {
            toast.success(`Workspace "${name}" created`)
            setWorkspaces(prev => [...prev, data as Workspace])
        }
    }

    const updateWorkspace = async (id: string, updates: Partial<Workspace>) => {
        const { error } = await supabase
            .from('workspaces')
            .update({ ...updates, updated_at: new Date().toISOString() })
            .eq('id', id)

        if (error) {
            toast.error('Failed to update workspace')
            console.error(error)
        } else {
            setWorkspaces(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w))
        }
    }

    const deleteWorkspace = async (workspace: Workspace) => {
        if (workspaces.length === 1) {
            toast.error('You must have at least one workspace')
            return
        }
        if (workspace.is_active) {
            toast.error('Cannot delete active workspace')
            return
        }

        const { error } = await supabase
            .from('workspaces')
            .delete()
            .eq('id', workspace.id)

        if (error) {
            toast.error('Failed to delete workspace')
        } else {
            toast.success(`Deleted "${workspace.name}"`)
            setWorkspaces(prev => prev.filter(w => w.id !== workspace.id))
        }
    }

    const duplicateWorkspace = async (workspace: Workspace) => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        // Enforce tier-based workspace limit (same as createWorkspace)
        const { data: profile } = await supabase
            .from('profiles')
            .select('subscription_tier')
            .eq('id', user.id)
            .single()

        const tier = profile?.subscription_tier ?? null
        if (!canCreateWorkspace(tier, workspaces.length)) {
            toast.error(tier ? 'Workspace limit reached. Upgrade your plan to create more workspaces.' : 'Purchase a plan to create workspaces.')
            return
        }

        const { data, error } = await supabase
            .from('workspaces')
            .insert({
                user_id: user.id,
                name: `${workspace.name} (Copy)`,
                language: workspace.language,
                color: workspace.color,
                emoji: workspace.emoji,
                is_active: false,
                post_count: 0,
                last_activity_at: new Date().toISOString(),
                default_language: workspace.default_language,
                default_style: workspace.default_style,
                default_tone: workspace.default_tone,
            })
            .select()
            .single()

        if (error) {
            console.error(error)
            toast.error('Failed to duplicate workspace')
        } else {
            toast.success(`Duplicated "${workspace.name}"`)
            setWorkspaces(prev => [...prev, data as Workspace])
        }
    }

    const getWorkspaceAnalytics = async (workspaceId: string): Promise<WorkspaceAnalytics> => {
        const { data, error } = await supabase
            .from('drafts')
            .select('status, metadata')
            .eq('workspace_id', workspaceId)

        if (error || !data) return {
            totalPosts: 0,
            publishedPosts: 0,
            draftPosts: 0,
            totalWords: 0,
            avgSeoScore: 0,
            avgWordCount: 0,
        }

        const totalPosts = data.length
        const publishedPosts = data.filter((d: { status: string }) => d.status === 'published').length
        const draftPosts = data.filter((d: { status: string }) => d.status === 'draft').length
        const totalWords = data.reduce((sum: number, d: { metadata?: Record<string, unknown> }) => sum + ((d.metadata?.word_count as number) || 0), 0)
        const avgSeoScore = totalPosts > 0
            ? Math.round(data.reduce((sum: number, d: { metadata?: Record<string, unknown> }) => sum + ((d.metadata?.quality_score as number) || 0), 0) / totalPosts)
            : 0
        const avgWordCount = totalPosts > 0 ? Math.round(totalWords / totalPosts) : 0

        return { totalPosts, publishedPosts, draftPosts, totalWords, avgSeoScore, avgWordCount }
    }

    const activeWorkspace = workspaces.find(w => w.is_active) || workspaces[0] || null

    return (
        <WorkspaceContext.Provider value={{
            workspaces,
            activeWorkspace,
            isLoading,
            switchWorkspace,
            createWorkspace,
            updateWorkspace,
            deleteWorkspace,
            duplicateWorkspace,
            getWorkspaceAnalytics,
            refreshWorkspaces
        }}>
            {children}
        </WorkspaceContext.Provider>
    )
}

export function useWorkspace() {
    const context = useContext(WorkspaceContext)
    if (!context) throw new Error('useWorkspace must be used within WorkspaceProvider')
    return context
}
