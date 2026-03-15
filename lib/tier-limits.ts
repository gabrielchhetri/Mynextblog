// lib/tier-limits.ts
// Centralized feature gating per tier — single source of truth for what each tier can access.

import type { SubscriptionTier } from './types'

export interface TierLimits {
    maxWorkspaces: number
    maxUsers: number
    maxBrandVoices: number
    maxBulkPosts: number
    maxWordCount: number
    imageModel: 'flux-schnell' | 'flux-dev' | 'flux-pro' | 'none'
    hasCustomTemplates: boolean
    hasAdvancedAnalytics: boolean
    hasTeamCollaboration: boolean
    hasWhiteLabel: boolean
    hasApiAccess: boolean
    hasContentRepurposing: boolean
    hasSectionRegeneration: boolean
    hasContentScheduling: boolean
    hasPriorityProcessing: boolean
    hasDedicatedOnboarding: boolean
}

// Default limits for users with no active plan (expired or not yet subscribed)
// Note: There is no "free" tier — the cheapest plan is the $1 Trial.
const NO_PLAN_LIMITS: TierLimits = {
    maxWorkspaces: 0,
    maxUsers: 1,
    maxBrandVoices: 0,
    maxBulkPosts: 0,
    maxWordCount: 800,
    imageModel: 'none',
    hasCustomTemplates: false,
    hasAdvancedAnalytics: false,
    hasTeamCollaboration: false,
    hasWhiteLabel: false,
    hasApiAccess: false,
    hasContentRepurposing: false,
    hasSectionRegeneration: false,
    hasContentScheduling: false,
    hasPriorityProcessing: false,
    hasDedicatedOnboarding: false,
}

const TIER_LIMITS: Record<string, TierLimits> = {
    // $1 Trial — limited preview plan, NOT a subscription tier
    // Enough to test core features (1 full post) but not full Pro access
    trial: {
        maxWorkspaces: 1,
        maxUsers: 1,
        maxBrandVoices: 0,
        maxBulkPosts: 0,
        maxWordCount: 800,
        imageModel: 'flux-schnell',
        hasCustomTemplates: false,
        hasAdvancedAnalytics: false,
        hasTeamCollaboration: false,
        hasWhiteLabel: false,
        hasApiAccess: false,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: false,
        hasPriorityProcessing: false,
        hasDedicatedOnboarding: false,
    },
    starter: {
        maxWorkspaces: 2,
        maxUsers: 1,
        maxBrandVoices: 0,
        maxBulkPosts: 0,
        maxWordCount: 800,
        imageModel: 'flux-schnell',
        hasCustomTemplates: false,
        hasAdvancedAnalytics: false,
        hasTeamCollaboration: false,
        hasWhiteLabel: false,
        hasApiAccess: false,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: false,
        hasDedicatedOnboarding: false,
    },
    starter_ltd: {
        maxWorkspaces: 2,
        maxUsers: 1,
        maxBrandVoices: 0,
        maxBulkPosts: 0,
        maxWordCount: 800,
        imageModel: 'flux-schnell',
        hasCustomTemplates: false,
        hasAdvancedAnalytics: false,
        hasTeamCollaboration: false,
        hasWhiteLabel: false,
        hasApiAccess: false,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: false,
        hasDedicatedOnboarding: false,
    },
    pro: {
        maxWorkspaces: 5,
        maxUsers: 5,
        maxBrandVoices: 3,
        maxBulkPosts: 5,
        maxWordCount: 1200,
        imageModel: 'flux-dev',
        hasCustomTemplates: true,
        hasAdvancedAnalytics: true,
        hasTeamCollaboration: true,
        hasWhiteLabel: false,
        hasApiAccess: false,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: false,
        hasDedicatedOnboarding: false,
    },
    pro_ltd: {
        maxWorkspaces: 5,
        maxUsers: 5,
        maxBrandVoices: 3,
        maxBulkPosts: 5,
        maxWordCount: 1200,
        imageModel: 'flux-dev',
        hasCustomTemplates: true,
        hasAdvancedAnalytics: true,
        hasTeamCollaboration: true,
        hasWhiteLabel: false,
        hasApiAccess: false,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: false,
        hasDedicatedOnboarding: false,
    },
    agency: {
        maxWorkspaces: 25,
        maxUsers: 25,
        maxBrandVoices: 10,
        maxBulkPosts: 25,
        maxWordCount: 1500,
        imageModel: 'flux-pro',
        hasCustomTemplates: true,
        hasAdvancedAnalytics: true,
        hasTeamCollaboration: true,
        hasWhiteLabel: true,
        hasApiAccess: true,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: true,
        hasDedicatedOnboarding: true,
    },
    agency_ltd: {
        maxWorkspaces: 25,
        maxUsers: 25,
        maxBrandVoices: 10,
        maxBulkPosts: 25,
        maxWordCount: 1500,
        imageModel: 'flux-pro',
        hasCustomTemplates: true,
        hasAdvancedAnalytics: true,
        hasTeamCollaboration: true,
        hasWhiteLabel: true,
        hasApiAccess: true,
        hasContentRepurposing: true,
        hasSectionRegeneration: true,
        hasContentScheduling: true,
        hasPriorityProcessing: true,
        hasDedicatedOnboarding: true,
    },
}

/**
 * Get the feature limits for a given subscription tier.
 * Falls back to NO_PLAN_LIMITS (zero access) for unknown/missing tiers.
 */
export function getTierLimits(tier: SubscriptionTier | string | null | undefined): TierLimits {
    if (!tier) return NO_PLAN_LIMITS
    return TIER_LIMITS[tier] ?? NO_PLAN_LIMITS
}

/**
 * Check if a user can create another workspace based on their tier.
 */
export function canCreateWorkspace(tier: SubscriptionTier | string | null | undefined, currentCount: number): boolean {
    const limits = getTierLimits(tier)
    return currentCount < limits.maxWorkspaces
}

/**
 * Check if a user has access to Brand Voice feature.
 */
export function hasBrandVoice(tier: SubscriptionTier | string | null | undefined): boolean {
    return getTierLimits(tier).maxBrandVoices > 0
}

/**
 * Check if a user has access to Bulk Generation.
 */
export function hasBulkGeneration(tier: SubscriptionTier | string | null | undefined): boolean {
    return getTierLimits(tier).maxBulkPosts > 0
}

/**
 * Get the max word count for a given subscription tier.
 * Trial: 800, Starter: 800, Pro: 1200, Agency: 1500.
 */
export function getMaxWordCount(tier: SubscriptionTier | string | null | undefined): number {
    return getTierLimits(tier).maxWordCount
}

/**
 * Get a human-readable label for a workspace limit.
 */
export function getWorkspaceLimitLabel(tier: SubscriptionTier | string | null | undefined): string {
    const limits = getTierLimits(tier)
    return `${limits.maxWorkspaces}`
}

/**
 * Get the required tier name for a feature that's gated.
 */
export function getRequiredTierForFeature(feature: keyof TierLimits): string {
    // Return the cheapest tier that has this feature
    if (feature === 'maxBrandVoices' || feature === 'maxBulkPosts' || feature === 'hasCustomTemplates' ||
        feature === 'hasAdvancedAnalytics' || feature === 'hasTeamCollaboration') {
        return 'Pro'
    }
    if (feature === 'hasWhiteLabel' || feature === 'hasApiAccess' || feature === 'hasDedicatedOnboarding' ||
        feature === 'hasPriorityProcessing') {
        return 'Agency'
    }
    return 'Starter'
}
