// Content Library Types
// Based on best practices from Jasper, Frase, Scalenut, MarketMuse

export type ContentStatus =
    | 'draft'
    | 'writing'
    | 'reviewing'
    | 'scheduled'
    | 'published'
    | 'failed'

export interface ContentItem {
    id: number
    title: string
    slug?: string
    status: ContentStatus
    seoScore: number // 0-100
    targetKeyword: string
    wordCount: number
    tags: string[]
    scheduledDate: string | null
    publishedDate: string | null
    createdAt: string
    updatedAt: string
    userId?: string
    workspace_id?: string
    language?: string
    languageCode?: string
    excerpt?: string
    content?: string
}

export interface SavedView {
    id: string
    name: string
    filters: ContentFilters
    isDefault?: boolean
    order: number
}

export interface ContentFilters {
    status?: ContentStatus[]
    seoScoreMin?: number
    seoScoreMax?: number
    tags?: string[]
    dateFrom?: string
    dateTo?: string
    search?: string
}

export type SortField =
    | 'title'
    | 'status'
    | 'seoScore'
    | 'updatedAt'
    | 'createdAt'
    | 'wordCount'

export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
    field: SortField
    direction: SortDirection
}

export type ViewMode = 'table' | 'grid'

export type BulkAction =
    | 'changeStatus'
    | 'delete'
    | 'addTags'
    | 'removeTags'
    | 'export'

// Status configuration with colors matching industry standards
export const STATUS_CONFIG: Record<ContentStatus, {
    label: string
    bgColor: string
    textColor: string
    darkBgColor: string
    darkTextColor: string
}> = {
    draft: {
        label: 'Draft',
        bgColor: 'bg-surface-2',
        textColor: 'text-ink-muted',
        darkBgColor: 'dark:bg-ink-soft/20',
        darkTextColor: 'dark:text-ink-faint',
    },
    writing: {
        label: 'Writing',
        bgColor: 'bg-primary/10',
        textColor: 'text-primary',
        darkBgColor: 'dark:bg-primary/20',
        darkTextColor: 'dark:text-primary',
    },
    reviewing: {
        label: 'Reviewing',
        bgColor: 'bg-gold-light',
        textColor: 'text-gold',
        darkBgColor: 'dark:bg-gold-dim',
        darkTextColor: 'dark:text-gold-light',
    },
    scheduled: {
        label: 'Scheduled',
        bgColor: 'bg-teal-light',
        textColor: 'text-teal',
        darkBgColor: 'dark:bg-teal-dim',
        darkTextColor: 'dark:text-teal-light',
    },
    published: {
        label: 'Published',
        bgColor: 'bg-teal',
        textColor: 'text-white',
        darkBgColor: 'dark:bg-teal-dim',
        darkTextColor: 'dark:text-white',
    },
    failed: {
        label: 'Failed',
        bgColor: 'bg-red-light',
        textColor: 'text-red',
        darkBgColor: 'dark:bg-red-dim',
        darkTextColor: 'dark:text-red-light',
    },
}

// Default saved views
export const DEFAULT_SAVED_VIEWS: SavedView[] = [
    {
        id: 'all',
        name: 'All Content',
        filters: {},
        isDefault: true,
        order: 0,
    },
    {
        id: 'drafts',
        name: 'Drafts',
        filters: { status: ['draft', 'writing'] },
        order: 1,
    },
    {
        id: 'published',
        name: 'Published',
        filters: { status: ['published'] },
        order: 2,
    },
    {
        id: 'scheduled',
        name: 'Scheduled',
        filters: { status: ['scheduled'] },
        order: 3,
    },
    {
        id: 'needs-review',
        name: 'Needs Review',
        filters: { status: ['reviewing'] },
        order: 4,
    },
    {
        id: 'needs-optimization',
        name: 'Needs Optimization',
        filters: { seoScoreMax: 70 },
        order: 5,
    },

]

export interface PublishHistory {
    id: string
    draft_id: string
    platform: string
    platform_post_id: string | null
    published_url: string | null
    status: 'success' | 'failed'
    error_message: string | null
    published_at: string
}
