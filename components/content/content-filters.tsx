"use client"

import { useState } from "react"
import { Search, X, Filter, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { useContentStore } from "@/lib/content-store"
import { STATUS_CONFIG, type ContentStatus } from "@/lib/content-types"

interface ContentFiltersProps {
    totalCount: number
    filteredCount: number
}

export function ContentFilters({ totalCount, filteredCount }: ContentFiltersProps) {
    const { filters, setFilters, clearFilters } = useContentStore()
    const [searchValue, setSearchValue] = useState(filters.search || '')

    const handleSearchChange = (value: string) => {
        setSearchValue(value)
        setFilters({ search: value || undefined })
    }

    const handleStatusToggle = (status: ContentStatus, checked: boolean) => {
        const currentStatuses = filters.status || []
        const newStatuses = checked
            ? [...currentStatuses, status]
            : currentStatuses.filter(s => s !== status)
        setFilters({ status: newStatuses.length > 0 ? newStatuses : undefined })
    }

    const handleSeoRangeChange = (min?: number, max?: number) => {
        setFilters({
            seoScoreMin: min,
            seoScoreMax: max
        })
    }

    const activeFilterCount = [
        filters.status?.length ? 1 : 0,
        filters.seoScoreMin !== undefined || filters.seoScoreMax !== undefined ? 1 : 0,
        filters.dateFrom || filters.dateTo ? 1 : 0,
        filters.tags?.length ? 1 : 0,
    ].reduce((a, b) => a + b, 0)

    const hasActiveFilters = activeFilterCount > 0 || filters.search

    return (
        <div className="space-y-3">
            {/* Main filter row */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by title, keyword, or tag..."
                        className="pl-11 h-11 bg-muted border-muted-foreground/5 focus:bg-background focus:ring-1 focus:ring-primary/20 transition-all rounded-xl"
                        value={searchValue}
                        onChange={(e) => handleSearchChange(e.target.value)}
                    />
                    {searchValue && (
                        <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 hover:bg-muted/50 rounded-lg transition-colors"
                            onClick={() => handleSearchChange('')}
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* Filter dropdowns */}
                <div className="flex items-center gap-2">
                    {/* Status filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                className={cn(
                                    "gap-1.5",
                                    filters.status?.length && "border-primary text-primary"
                                )}
                            >
                                Status
                                {filters.status?.length ? (
                                    <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                                        {filters.status.length}
                                    </span>
                                ) : (
                                    <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                                )}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48">
                            <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {(Object.keys(STATUS_CONFIG) as ContentStatus[]).map((status) => (
                                <DropdownMenuCheckboxItem
                                    key={status}
                                    checked={filters.status?.includes(status)}
                                    onCheckedChange={(checked) => handleStatusToggle(status, checked)}
                                >
                                    <span className="flex items-center gap-2">
                                        <span
                                            className={cn(
                                                "w-2 h-2 rounded-full",
                                                STATUS_CONFIG[status].bgColor.replace('-100', '-500')
                                            )}
                                        />
                                        {STATUS_CONFIG[status].label}
                                    </span>
                                </DropdownMenuCheckboxItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* SEO Score filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                className={cn(
                                    "gap-1.5",
                                    (filters.seoScoreMin !== undefined || filters.seoScoreMax !== undefined) &&
                                    "border-primary text-primary"
                                )}
                            >
                                SEO Score
                                <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48">
                            <DropdownMenuLabel>Filter by SEO score</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem
                                checked={filters.seoScoreMin === 70}
                                onCheckedChange={(checked) => handleSeoRangeChange(checked ? 70 : undefined)}
                            >
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500" />
                                    Good (70+)
                                </span>
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                                checked={filters.seoScoreMin === 40 && filters.seoScoreMax === 69}
                                onCheckedChange={(checked) => handleSeoRangeChange(
                                    checked ? 40 : undefined,
                                    checked ? 69 : undefined
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                                    Fair (40-69)
                                </span>
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                                checked={filters.seoScoreMax === 39}
                                onCheckedChange={(checked) => handleSeoRangeChange(
                                    undefined,
                                    checked ? 39 : undefined
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-red-500" />
                                    Needs Work (&lt;40)
                                </span>
                            </DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* More filters button */}
                    <Button variant="outline" size="sm" className="gap-1.5">
                        <Filter className="h-3.5 w-3.5" />
                        More
                        {activeFilterCount > 0 && (
                            <span className="ml-1 px-1.5 py-0.5 text-xs bg-muted rounded-full">
                                {activeFilterCount}
                            </span>
                        )}
                    </Button>
                </div>

                {/* Results count */}
                <div className="text-sm text-muted-foreground ml-auto">
                    {filteredCount === totalCount
                        ? `${totalCount} items`
                        : `${filteredCount} of ${totalCount} items`
                    }
                </div>
            </div>

            {/* Active filter pills */}
            {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2">
                    {filters.search && (
                        <FilterPill
                            label={`Search: "${filters.search}"`}
                            onRemove={() => handleSearchChange('')}
                        />
                    )}
                    {filters.status?.map(status => (
                        <FilterPill
                            key={status}
                            label={STATUS_CONFIG[status].label}
                            onRemove={() => handleStatusToggle(status, false)}
                        />
                    ))}
                    {(filters.seoScoreMin !== undefined || filters.seoScoreMax !== undefined) && (
                        <FilterPill
                            label={
                                filters.seoScoreMin && filters.seoScoreMax
                                    ? `SEO: ${filters.seoScoreMin}-${filters.seoScoreMax}`
                                    : filters.seoScoreMin
                                        ? `SEO: ${filters.seoScoreMin}+`
                                        : `SEO: ≤${filters.seoScoreMax}`
                            }
                            onRemove={() => handleSeoRangeChange(undefined, undefined)}
                        />
                    )}
                    <button
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                        onClick={clearFilters}
                    >
                        Clear all
                    </button>
                </div>
            )}
        </div>
    )
}

function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
    return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-muted rounded-full">
            {label}
            <button
                className="hover:text-foreground transition-colors"
                onClick={onRemove}
            >
                <X className="h-3 w-3" />
            </button>
        </span>
    )
}
