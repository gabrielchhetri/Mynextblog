import { create } from 'zustand'
import type {
    ContentItem,
    ContentFilters,
    SavedView,
    SortConfig,
    ViewMode,
    ContentStatus
} from './content-types'
import { DEFAULT_SAVED_VIEWS } from './content-types'

interface ContentStore {
    // Data
    items: ContentItem[]
    isLoading: boolean
    error: string | null

    // Selection
    selectedIds: Set<number>

    // Views & Filters
    activeViewId: string
    savedViews: SavedView[]
    filters: ContentFilters

    // Sorting
    sortConfig: SortConfig

    // View Mode
    viewMode: ViewMode

    // Preview Panel
    previewItemId: number | null

    // Actions
    setItems: (items: ContentItem[]) => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void

    // Selection Actions
    toggleSelection: (id: number) => void
    selectAll: (ids: number[]) => void
    clearSelection: () => void
    isSelected: (id: number) => boolean

    // View Actions
    setActiveView: (viewId: string) => void
    setFilters: (filters: ContentFilters) => void
    clearFilters: () => void

    // Sort Actions
    setSortConfig: (config: SortConfig) => void
    toggleSort: (field: SortConfig['field']) => void

    // View Mode Actions
    setViewMode: (mode: ViewMode) => void

    // Preview Actions
    openPreview: (id: number) => void
    closePreview: () => void

    // Computed
    getFilteredItems: () => ContentItem[]
    getSelectedItems: () => ContentItem[]
}

export const useContentStore = create<ContentStore>((set, get) => ({
    // Initial State
    items: [],
    isLoading: true,
    error: null,

    selectedIds: new Set(),

    activeViewId: 'all',
    savedViews: DEFAULT_SAVED_VIEWS,
    filters: {},

    sortConfig: { field: 'updatedAt', direction: 'desc' },

    viewMode: 'table',

    previewItemId: null,

    // Actions
    setItems: (items) => set({ items }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    // Selection Actions
    toggleSelection: (id) => set((state) => {
        const newSet = new Set(state.selectedIds)
        if (newSet.has(id)) {
            newSet.delete(id)
        } else {
            newSet.add(id)
        }
        return { selectedIds: newSet }
    }),

    selectAll: (ids) => set({ selectedIds: new Set(ids) }),

    clearSelection: () => set({ selectedIds: new Set() }),

    isSelected: (id) => get().selectedIds.has(id),

    // View Actions
    setActiveView: (viewId) => {
        const view = get().savedViews.find(v => v.id === viewId)
        if (view) {
            set({
                activeViewId: viewId,
                filters: view.filters,
                selectedIds: new Set() // Clear selection on view change
            })
        }
    },

    setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters },
        selectedIds: new Set() // Clear selection on filter change
    })),

    clearFilters: () => set({
        filters: {},
        activeViewId: 'all',
        selectedIds: new Set()
    }),

    // Sort Actions
    setSortConfig: (sortConfig) => set({ sortConfig }),

    toggleSort: (field) => set((state) => ({
        sortConfig: {
            field,
            direction: state.sortConfig.field === field && state.sortConfig.direction === 'asc'
                ? 'desc'
                : 'asc'
        }
    })),

    // View Mode Actions
    setViewMode: (viewMode) => set({ viewMode }),

    // Preview Actions
    openPreview: (id) => set({ previewItemId: id }),
    closePreview: () => set({ previewItemId: null }),

    // Computed Functions
    getFilteredItems: () => {
        const { items, filters, sortConfig } = get()

        let filtered = [...items]

        // Apply filters
        if (filters.search) {
            const search = filters.search.toLowerCase()
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(search) ||
                item.targetKeyword?.toLowerCase().includes(search) ||
                item.tags?.some(tag => tag.toLowerCase().includes(search))
            )
        }

        if (filters.status && filters.status.length > 0) {
            filtered = filtered.filter(item =>
                filters.status!.includes(item.status as ContentStatus)
            )
        }

        if (filters.seoScoreMin !== undefined) {
            filtered = filtered.filter(item => item.seoScore >= filters.seoScoreMin!)
        }

        if (filters.seoScoreMax !== undefined) {
            filtered = filtered.filter(item => item.seoScore <= filters.seoScoreMax!)
        }

        if (filters.tags && filters.tags.length > 0) {
            filtered = filtered.filter(item =>
                filters.tags!.some(tag => item.tags?.includes(tag))
            )
        }

        if (filters.dateFrom) {
            const fromDate = new Date(filters.dateFrom)
            filtered = filtered.filter(item => new Date(item.updatedAt) >= fromDate)
        }

        if (filters.dateTo) {
            const toDate = new Date(filters.dateTo)
            filtered = filtered.filter(item => new Date(item.updatedAt) <= toDate)
        }

        // Apply sorting
        filtered.sort((a, b) => {
            let comparison = 0

            switch (sortConfig.field) {
                case 'title':
                    comparison = a.title.localeCompare(b.title)
                    break
                case 'status':
                    comparison = a.status.localeCompare(b.status)
                    break
                case 'seoScore':
                    comparison = a.seoScore - b.seoScore
                    break
                case 'wordCount':
                    comparison = a.wordCount - b.wordCount
                    break
                case 'createdAt':
                    comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                    break
                case 'updatedAt':
                default:
                    comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
                    break
            }

            return sortConfig.direction === 'asc' ? comparison : -comparison
        })

        return filtered
    },

    getSelectedItems: () => {
        const { items, selectedIds } = get()
        return items.filter(item => selectedIds.has(item.id))
    },
}))
