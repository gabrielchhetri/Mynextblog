"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import {
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    Search,
    AlertTriangle,
    CheckCircle2,
    Target,
    BookOpen,
    Download,
    Filter,
    Info,
    Lightbulb,
} from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { ContentItem } from "@/lib/content-types"

interface SeoReportsTableProps {
    items: ContentItem[]
}

type SortField = "title" | "seoScore" | "wordCount" | "status" | "updatedAt"
type ScoreFilter = "all" | "excellent" | "good" | "fair" | "poor"

function getScoreColor(score: number): string {
    if (score >= 80) return "text-emerald-500"
    if (score >= 60) return "text-violet"
    if (score >= 40) return "text-amber-500"
    return "text-red-400"
}

function getScoreBg(score: number): string {
    if (score >= 80) return "bg-emerald-500/10"
    if (score >= 60) return "bg-violet/10"
    if (score >= 40) return "bg-amber-500/10"
    return "bg-red-400/10"
}

function getScoreLabel(score: number): string {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Poor"
}

function getReadability(wordCount: number): { grade: string; label: string; color: string } {
    if (wordCount >= 2000) return { grade: "A+", label: "Comprehensive", color: "text-emerald-500" }
    if (wordCount >= 1200) return { grade: "A", label: "In-Depth", color: "text-emerald-500" }
    if (wordCount >= 800) return { grade: "B", label: "Standard", color: "text-blue-500" }
    if (wordCount >= 400) return { grade: "C", label: "Brief", color: "text-amber-500" }
    return { grade: "D", label: "Too Short", color: "text-red-400" }
}

function getIssues(item: ContentItem): string[] {
    const issues: string[] = []
    if (item.seoScore < 40) issues.push("Very low SEO score")
    else if (item.seoScore < 60) issues.push("Low SEO score")
    if (!item.targetKeyword) issues.push("No target keyword")
    if (item.wordCount < 500) issues.push("Content too short")
    if (item.wordCount < 300) issues.push("Critically short content")
    if (item.title.length < 20) issues.push("Title too short")
    if (item.title.length > 60) issues.push("Title too long for SEO")
    if (item.tags.length === 0) issues.push("No tags")
    return issues
}

function getRecommendations(item: ContentItem): string[] {
    const recs: string[] = []
    if (item.seoScore < 60) recs.push("Run SEO optimization to improve score")
    if (!item.targetKeyword) recs.push("Add a focus keyword for better rankings")
    if (item.wordCount < 800) recs.push("Expand content to 800+ words for better ranking")
    if (item.tags.length === 0) recs.push("Add relevant tags for categorization")
    if (item.title.length < 20) recs.push("Write a more descriptive title (30-60 chars)")
    if (item.title.length > 60) recs.push("Shorten title to under 60 characters")
    if (recs.length === 0) recs.push("Content is well-optimized")
    return recs
}

export function SeoReportsTable({ items }: SeoReportsTableProps) {
    const [search, setSearch] = useState("")
    const [sortField, setSortField] = useState<SortField>("seoScore")
    const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")
    const [scoreFilter, setScoreFilter] = useState<ScoreFilter>("all")

    const toggleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDir(d => d === "asc" ? "desc" : "asc")
        } else {
            setSortField(field)
            setSortDir(field === "seoScore" ? "asc" : "desc")
        }
    }

    const filteredItems = useMemo(() => {
        let result = [...items]

        // Search
        if (search) {
            const q = search.toLowerCase()
            result = result.filter(i =>
                i.title.toLowerCase().includes(q) ||
                i.targetKeyword?.toLowerCase().includes(q)
            )
        }

        // Score filter
        if (scoreFilter !== "all") {
            result = result.filter(i => {
                switch (scoreFilter) {
                    case "excellent": return i.seoScore >= 80
                    case "good": return i.seoScore >= 60 && i.seoScore < 80
                    case "fair": return i.seoScore >= 40 && i.seoScore < 60
                    case "poor": return i.seoScore < 40
                    default: return true
                }
            })
        }

        // Sort
        result.sort((a, b) => {
            const mul = sortDir === "asc" ? 1 : -1
            switch (sortField) {
                case "title": return mul * a.title.localeCompare(b.title)
                case "seoScore": return mul * (a.seoScore - b.seoScore)
                case "wordCount": return mul * (a.wordCount - b.wordCount)
                case "status": return mul * a.status.localeCompare(b.status)
                case "updatedAt": return mul * (new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime())
                default: return 0
            }
        })

        return result
    }, [items, search, scoreFilter, sortField, sortDir])

    // Summary stats
    const issueCount = items.filter(i => getIssues(i).length > 0).length
    const avgScore = items.length > 0
        ? Math.round(items.reduce((s, i) => s + i.seoScore, 0) / items.length)
        : 0

    const handleExportCsv = () => {
        const csv = [
            ["Title", "SEO Score", "Grade", "Word Count", "Readability", "Target Keyword", "Status", "Issues", "Recommendations"].join(","),
            ...filteredItems.map(item => [
                `"${item.title.replace(/"/g, '""')}"`,
                item.seoScore,
                getScoreLabel(item.seoScore),
                item.wordCount,
                getReadability(item.wordCount).label,
                `"${(item.targetKeyword || "").replace(/"/g, '""')}"`,
                item.status,
                `"${getIssues(item).join("; ")}"`,
                `"${getRecommendations(item).join("; ")}"`,
            ].join(","))
        ].join("\n")

        const blob = new Blob([csv], { type: "text/csv" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `seo-report-${new Date().toISOString().split("T")[0]}.csv`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <TooltipProvider>
            <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="border-border shadow-sm bg-white">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className={cn("p-2.5 rounded-lg", avgScore >= 60 ? "bg-emerald-500/10" : "bg-red-400/10")}>
                            <Target className={cn("h-5 w-5", avgScore >= 60 ? "text-emerald-500" : "text-red-400")} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">Avg Score</p>
                            <p className="text-2xl font-black">{avgScore}<span className="text-sm font-bold text-ink-muted">/100</span></p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border shadow-sm bg-white">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className="p-2.5 rounded-lg bg-violet/10">
                            <BookOpen className="h-5 w-5 text-violet" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">Posts Analyzed</p>
                            <p className="text-2xl font-black">{items.length}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border shadow-sm bg-white">
                    <CardContent className="p-5 flex items-center gap-4">
                        <div className={cn("p-2.5 rounded-lg", issueCount > 0 ? "bg-amber-500/10" : "bg-emerald-500/10")}>
                            {issueCount > 0 ? (
                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                            ) : (
                                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            )}
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">Posts with Issues</p>
                            <p className="text-2xl font-black">{issueCount}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
                    <Input
                        placeholder="Search by title or keyword..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 h-9 text-sm rounded-xl"
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="h-9 rounded-xl gap-2">
                            <Filter className="h-3.5 w-3.5" />
                            {scoreFilter === "all" ? "All Scores" : scoreFilter.charAt(0).toUpperCase() + scoreFilter.slice(1)}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="rounded-xl">
                        {(["all", "excellent", "good", "fair", "poor"] as ScoreFilter[]).map(f => (
                            <DropdownMenuItem key={f} onClick={() => setScoreFilter(f)} className="font-medium capitalize">
                                {f === "all" ? "All Scores" : f}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm" className="h-9 rounded-xl gap-2 ml-auto" onClick={handleExportCsv}>
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                </Button>
            </div>

            {/* Table */}
            <Card className="border-border shadow-sm bg-white overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-surface/50 hover:bg-surface/50">
                                <SortableHead field="title" current={sortField} dir={sortDir} onSort={toggleSort} className="min-w-[200px]">
                                    Title
                                </SortableHead>
                                <SortableHead field="seoScore" current={sortField} dir={sortDir} onSort={toggleSort} className="w-28">
                                    SEO Score
                                </SortableHead>
                                <TableHead className="w-24">Grade</TableHead>
                                <SortableHead field="wordCount" current={sortField} dir={sortDir} onSort={toggleSort} className="w-24">
                                    Words
                                </SortableHead>
                                <TableHead className="w-28">Readability</TableHead>
                                <TableHead className="w-36">Keyword</TableHead>
                                <SortableHead field="status" current={sortField} dir={sortDir} onSort={toggleSort} className="w-28">
                                    Status
                                </SortableHead>
                                <TableHead className="w-20">Issues</TableHead>
                                <TableHead className="w-28">Recommendations</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredItems.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={9} className="h-32 text-center text-sm text-ink-muted">
                                        {items.length === 0 ? "No posts to analyze yet." : "No posts match your filters."}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredItems.map((item, index) => {
                                    const issues = getIssues(item)
                                    const recs = getRecommendations(item)
                                    const readability = getReadability(item.wordCount)

                                    return (
                                        <motion.tr
                                            key={item.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.015 }}
                                            className="group border-b hover:bg-surface/30 transition-colors"
                                        >
                                            <TableCell>
                                                <span className="font-medium line-clamp-1 group-hover:text-violet transition-colors">
                                                    {item.title}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black", getScoreBg(item.seoScore), getScoreColor(item.seoScore))}>
                                                        {item.seoScore}
                                                    </div>
                                                    <div className="flex-1 h-1.5 bg-surface-2 rounded-full overflow-hidden max-w-12">
                                                        <div
                                                            className={cn("h-full rounded-full transition-all", item.seoScore >= 80 ? "bg-emerald-500" : item.seoScore >= 60 ? "bg-violet" : item.seoScore >= 40 ? "bg-amber-500" : "bg-red-400")}
                                                            style={{ width: `${item.seoScore}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span className={cn("text-xs font-bold", getScoreColor(item.seoScore))}>
                                                    {getScoreLabel(item.seoScore)}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="text-sm tabular-nums">{item.wordCount.toLocaleString()}</span>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1.5">
                                                    <span className={cn("text-xs font-black", readability.color)}>{readability.grade}</span>
                                                    <span className="text-xs text-ink-muted">{readability.label}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span className="text-sm text-ink-muted line-clamp-1">
                                                    {item.targetKeyword || <span className="text-red-400 text-xs italic">Missing</span>}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <span className={cn(
                                                    "text-xs font-bold px-2 py-0.5 rounded-full capitalize",
                                                    item.status === "published" ? "bg-emerald-500/10 text-emerald-600" :
                                                        item.status === "draft" ? "bg-surface-2 text-ink-muted" :
                                                            "bg-amber-500/10 text-amber-600"
                                                )}>
                                                    {item.status}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                {issues.length > 0 ? (
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <button className="flex items-center gap-1 text-xs font-bold text-amber-500">
                                                                <AlertTriangle className="h-3.5 w-3.5" />
                                                                {issues.length}
                                                            </button>
                                                        </TooltipTrigger>
                                                        <TooltipContent side="left" className="max-w-64 p-3 space-y-1.5">
                                                            <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60 mb-1">Issues</p>
                                                            {issues.map((issue, i) => (
                                                                <div key={i} className="flex items-start gap-2 text-xs">
                                                                    <span className="text-amber-500 mt-0.5 shrink-0">&#8226;</span>
                                                                    {issue}
                                                                </div>
                                                            ))}
                                                        </TooltipContent>
                                                    </Tooltip>
                                                ) : (
                                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <button className={cn(
                                                            "flex items-center gap-1 text-xs font-bold",
                                                            recs[0] === "Content is well-optimized" ? "text-emerald-500" : "text-violet"
                                                        )}>
                                                            {recs[0] === "Content is well-optimized" ? (
                                                                <CheckCircle2 className="h-3.5 w-3.5" />
                                                            ) : (
                                                                <Lightbulb className="h-3.5 w-3.5" />
                                                            )}
                                                            {recs[0] === "Content is well-optimized" ? "None" : recs.length}
                                                        </button>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="left" className="max-w-72 p-3 space-y-1.5">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60 mb-1">Recommendations</p>
                                                        {recs.map((rec, i) => (
                                                            <div key={i} className="flex items-start gap-2 text-xs">
                                                                <span className="text-violet mt-0.5 shrink-0">&#8226;</span>
                                                                {rec}
                                                            </div>
                                                        ))}
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TableCell>
                                        </motion.tr>
                                    )
                                })
                            )}
                        </TableBody>
                    </Table>
                </div>
            </Card>
            </div>
        </TooltipProvider>
    )
}

// Sortable header helper
function SortableHead({
    field,
    current,
    dir,
    onSort,
    children,
    className,
}: {
    field: SortField
    current: SortField
    dir: "asc" | "desc"
    onSort: (f: SortField) => void
    children: React.ReactNode
    className?: string
}) {
    const isActive = current === field
    return (
        <TableHead className={cn("cursor-pointer select-none group", className)}>
            <button
                className="flex items-center gap-1 hover:text-ink transition-colors"
                onClick={() => onSort(field)}
            >
                {children}
                {isActive ? (
                    dir === "asc" ? <ArrowUp className="w-3.5 h-3.5 text-violet" /> : <ArrowDown className="w-3.5 h-3.5 text-violet" />
                ) : (
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                )}
            </button>
        </TableHead>
    )
}
