"use client"

import * as React from "react"
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import {
    MoreHorizontal,
    ArrowUpDown,
    Pencil,
    Trash2,
    Eye,
    ExternalLink,
    ChevronDown,
    FileText,
    CheckCircle2,
    Clock,
    AlertCircle,
    Search
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { Checkbox } from "@/components/ui/checkbox"
import { SeoScoreCell } from "@/components/content/seo-score-indicator"
import { BulkActionBar } from "@/components/content/bulk-action-bar"
import { STATUS_CONFIG, type ContentItem, type ContentStatus } from "@/lib/content-types"
import { cn } from "@/lib/utils"

interface BlogTableProps {
    data: ContentItem[]
    onDelete?: (id: number) => void
    onStatusChange?: (id: number, status: ContentStatus) => void
}

export function BlogTable({ data, onDelete, onStatusChange }: BlogTableProps) {
    const router = useRouter()
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})

    const columns: ColumnDef<ContentItem>[] = [
        {
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                    className="translate-y-[2px] rounded-md border-muted-foreground/30"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                    className="translate-y-[2px] rounded-md border-muted-foreground/30"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        },
        {
            accessorKey: "title",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="p-0 hover:bg-transparent -ml-2"
                    >
                        Title
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div
                        className="flex flex-col gap-0.5 max-w-[300px] cursor-pointer group"
                        onClick={() => router.push(`/editor/${item.id}`)}
                    >
                        <span className="font-bold text-sm truncate group-hover:text-primary transition-colors">
                            {item.title || "Untitled Post"}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest leading-none">
                                {item.wordCount || 0} words
                            </span>
                            {item.slug && (
                                <span className="text-[10px] text-primary/60 font-medium truncate">
                                    /{item.slug}
                                </span>
                            )}
                        </div>
                    </div>
                )
            },
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status") as ContentStatus
                const config = STATUS_CONFIG[status] || STATUS_CONFIG.draft

                return (
                    <Badge
                        variant="secondary"
                        className={cn(
                            "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 border",
                            config.bgColor,
                            config.textColor,
                            "border-black/5"
                        )}
                    >
                        {config.label}
                    </Badge>
                )
            },
        },
        {
            accessorKey: "seoScore",
            header: "Optimization",
            cell: ({ row }) => {
                const score = row.getValue("seoScore") as number || 0
                return <SeoScoreCell score={score} />
            },
        },
        {
            accessorKey: "updatedAt",
            header: "Modified",
            cell: ({ row }) => {
                const date = new Date(row.getValue("updatedAt"))
                return (
                    <div className="text-[10px] font-bold text-muted-foreground uppercase whitespace-nowrap">
                        {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                )
            },
        },
        {
            accessorKey: "language",
            header: "Language",
            enableHiding: true,
        },
        {
            id: "actions",
            // ... existing actions column ...
            enableHiding: false,
            cell: ({ row }) => {
                const item = row.original

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[160px] rounded-xl">
                            <DropdownMenuLabel className="text-xs uppercase font-black text-muted-foreground tracking-widest">Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => router.push(`/editor/${item.id}`)}>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push(`/editor/${item.id}?preview=true`)}>
                                <Eye className="mr-2 h-4 w-4" /> Preview
                            </DropdownMenuItem>
                            {item.slug && (
                                <DropdownMenuItem onClick={() => window.open(`/blog/${item.slug}`, '_blank')}>
                                    <ExternalLink className="mr-2 h-4 w-4" /> Visit Site
                                </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="text-red-600 focus:text-red-700 focus:bg-red-50"
                                onClick={() => onDelete?.(item.id)}
                            >
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        },
    ]

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    })

    const selectedRows = table.getFilteredSelectedRowModel().rows
    const selectedItems = selectedRows.map(row => row.original)

    const currentStatus = (table.getColumn("status")?.getFilterValue() as string) ?? "Any Status"
    const currentLanguage = (table.getColumn("language")?.getFilterValue() as string) ?? "Any Language"

    return (
        <div className="w-full space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 py-2">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
                    <Input
                        placeholder="Search all posts..."
                        value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                            table.getColumn("title")?.setFilterValue(event.target.value)
                        }
                        className="pl-10 h-10 border-muted-foreground/20 rounded-xl bg-card shadow-sm focus:ring-primary/20"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-2 bg-card border border-muted-foreground/20 rounded-xl px-3 h-10 shadow-sm">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">View:</span>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-bold hover:bg-transparent">
                                    All Content <ChevronDown className="ml-1 h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[180px] rounded-xl">
                                <DropdownMenuItem
                                    className="text-xs font-bold"
                                    onClick={() => {
                                        table.resetColumnFilters()
                                        setSorting([])
                                    }}
                                >
                                    All Content
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="text-xs font-bold"
                                    onClick={() => {
                                        table.getColumn("status")?.setFilterValue("draft")
                                        setSorting([{ id: "updatedAt", desc: true }])
                                    }}
                                >
                                    Recent Drafts
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    className="text-xs font-bold"
                                    onClick={() => table.getColumn("status")?.setFilterValue("published")}
                                >
                                    Published Only
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-2 bg-card border border-muted-foreground/20 rounded-xl px-3 h-10 shadow-sm">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Status:</span>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-bold hover:bg-transparent">
                                    <span className="capitalize">{currentStatus === "Any Status" ? "Any Status" : currentStatus}</span>
                                    <ChevronDown className="ml-1 h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[180px] rounded-xl">
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("status")?.setFilterValue(undefined)}>Any Status</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("status")?.setFilterValue("draft")}>Draft</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("status")?.setFilterValue("writing")}>Optimizing</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("status")?.setFilterValue("published")}>Published</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-2 bg-card border border-muted-foreground/20 rounded-xl px-3 h-10 shadow-sm">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Language:</span>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs font-bold hover:bg-transparent">
                                    {currentLanguage} <ChevronDown className="ml-1 h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[180px] rounded-xl">
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("language")?.setFilterValue(undefined)}>Any Language</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("language")?.setFilterValue("English (US)")}>English (US)</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("language")?.setFilterValue("Spanish (ES)")}>Spanish (ES)</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs font-bold" onClick={() => table.getColumn("language")?.setFilterValue("French (FR)")}>French (FR)</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
                <Table>
                    <TableHeader className="bg-muted">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="hover:bg-transparent">
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id} className="text-[10px] font-black uppercase tracking-widest text-muted-foreground h-12">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className="hover:bg-muted border-muted/20"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="py-4">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-32 text-center"
                                >
                                    <div className="p-4 border-b border-muted/20 flex items-center justify-between bg-card">
                                        <div className="p-4 rounded-full bg-muted/20 mb-2">
                                            <FileText className="h-8 w-8 text-muted-foreground/30" />
                                        </div>
                                        <span className="text-sm font-bold text-foreground">No posts found.</span>
                                        <p className="text-xs text-muted-foreground font-medium">Start your first campaign to see content here.</p>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="mt-4 rounded-xl font-bold uppercase tracking-widest text-[10px]"
                                            onClick={() => router.push('/dashboard/new')}
                                        >
                                            Generate Now
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="flex-1 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="rounded-lg h-8 text-[10px] font-bold uppercase"
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="rounded-lg h-8 text-[10px] font-bold uppercase"
                    >
                        Next
                    </Button>
                </div>
            </div>

            {/* Syncing with useContentStore for BulkActionBar */}
            <BulkActionBarIntegration selectedItems={selectedItems} onDelete={onDelete} onStatusChange={onStatusChange} clearSelection={() => table.resetRowSelection()} />
        </div>
    )
}

function BulkActionBarIntegration({
    selectedItems,
    onDelete,
    onStatusChange,
    clearSelection
}: {
    selectedItems: ContentItem[],
    onDelete?: (id: number) => void,
    onStatusChange?: (id: number, status: ContentStatus) => void,
    clearSelection: () => void
}) {
    if (selectedItems.length === 0) return null

    return (
        <BulkActionBar
            onStatusChange={(ids, status) => {
                ids.forEach(id => onStatusChange?.(id, status))
                clearSelection()
            }}
            onDelete={(ids) => {
                ids.forEach(id => onDelete?.(id))
                clearSelection()
            }}
            forceSelectedCount={selectedItems.length}
            forceSelectedItems={selectedItems}
            onClearSelection={clearSelection}
        />
    )
}
