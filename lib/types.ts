// Core database types matching Supabase schema

export type SubscriptionTier =
  | 'free' | 'trial' | 'starter' | 'pro' | 'agency'
  | 'starter_ltd' | 'pro_ltd' | 'agency_ltd'

export type SubscriptionStatus = 'active' | 'cancelled' | 'expired'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  subscription_tier: SubscriptionTier
  subscription_status: SubscriptionStatus
  subscription_start: string | null
  subscription_end: string | null
  credits_remaining: number
  credits_monthly_limit: number | null
  onboarding_completed: boolean
  is_admin: boolean
  created_at: string
  updated_at: string
}

export type DraftStatus = 'draft' | 'generating' | 'editing' | 'published' | 'failed'

export interface Draft {
  id: string
  user_id: string
  title: string
  topic: string | null
  research_data: Record<string, unknown> | null
  status: DraftStatus
  target_platform: string | null
  platform_post_id: string | null
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
  published_at: string | null
}

export interface Connection {
  id: string
  user_id: string
  platform: 'wordpress' | 'medium' | 'ghost' | 'webflow'
  credentials: string // AES-256-GCM encrypted string
  created_at: string
  updated_at: string
}

export interface Workspace {
  id: string
  user_id: string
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

export interface ContentItem {
  id: string
  title: string
  status: DraftStatus
  topic: string | null
  slug: string
  seoScore: number
  targetKeyword: string
  wordCount: number
  tags: string[]
  scheduledDate: string | null
  publishedDate: string | null
  createdAt: string
  updatedAt: string
  userId: string
}
