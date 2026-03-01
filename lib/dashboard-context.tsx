"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from "react"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase-client"
import type { Profile } from "@/lib/types"

interface DashboardContextType {
    user: User | null
    profile: Profile | null
    counts: {
        total: number
        drafts: number
        published: number
    }
    refreshCounts: () => Promise<void>
    isLoading: boolean
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
    const supabase = createClient()
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<Profile | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [counts, setCounts] = useState({ total: 0, drafts: 0, published: 0 })

    const fetchProfileData = async (userId: string) => {
        const { data } = await supabase
            .from('profiles')
            .select('id, full_name, avatar_url, subscription_tier, onboarding_completed, credits_remaining, credits_monthly_limit')
            .eq('id', userId)
            .single()
        if (data) setProfile(data as Profile)
    }

    const refreshCounts = useCallback(async (userId?: string) => {
        const uid = userId || user?.id
        if (!uid) return

        const { data } = await supabase
            .from('drafts')
            .select('status')
            .eq('user_id', uid)

        if (data) {
            setCounts({
                total: data.length,
                drafts: data.filter((d: { status: string }) => d.status === 'draft').length,
                published: data.filter((d: { status: string }) => d.status === 'published').length,
            })
        }
    }, [user?.id, supabase])

    useEffect(() => {
        let channel: ReturnType<typeof supabase.channel> | null = null

        const init = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser()
            if (authUser) {
                setUser(authUser)
                await Promise.all([
                    fetchProfileData(authUser.id),
                    refreshCounts(authUser.id)
                ])

                // Realtime subscription — auto-update counts on any draft change
                channel = supabase
                    .channel('drafts-changes')
                    .on(
                        'postgres_changes',
                        {
                            event: '*',
                            schema: 'public',
                            table: 'drafts',
                            filter: `user_id=eq.${authUser.id}`
                        },
                        () => {
                            refreshCounts(authUser.id)
                        }
                    )
                    .subscribe()
            }
            setIsLoading(false)
        }

        init()

        return () => {
            if (channel) supabase.removeChannel(channel)
        }
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <DashboardContext.Provider value={{ user, profile, counts, refreshCounts, isLoading }}>
            {children}
        </DashboardContext.Provider>
    )
}

export function useDashboard() {
    const context = useContext(DashboardContext)
    if (context === undefined) {
        throw new Error("useDashboard must be used within a DashboardProvider")
    }
    return context
}
