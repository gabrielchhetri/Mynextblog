"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Calendar, Eye, FileText } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Edit, Trash2, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContentGridProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    drafts: any[]
    onDelete?: (id: number) => void
}

export function ContentGrid({ drafts, onDelete }: ContentGridProps) {
    const router = useRouter()

    if (drafts.length === 0) {
        return (
            <div className="text-center py-20 bg-muted/5 rounded-xl border border-dashed text-muted-foreground">
                <p>No content found matching your filters.</p>
            </div>
        )
    }

    return (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {drafts.map((item, i) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                    <Card
                        className="group overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-foreground/4 hover:-translate-y-1 transition-all duration-500 border-white/6 rounded-2xl bg-white/3 backdrop-blur-xl"
                        onClick={() => router.push(`/editor/${item.id}`)}
                    >
                        {/* Cover Image Area */}
                        <div className="h-40 bg-white/4 group-hover:bg-white/6 transition-colors duration-500 relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700">
                                <FileText className="w-20 h-20" />
                            </div>

                            {/* Status Overlay */}
                            <div className="absolute top-4 right-4 translate-y-0 group-hover:-translate-y-1 transition-transform duration-500">
                                <Badge className={cn(
                                    "capitalize px-3 py-1 rounded-lg font-bold text-[10px] tracking-widest shadow-lg",
                                    item.status === 'published' ? 'bg-emerald-500 hover:bg-emerald-600' :
                                        item.status === 'scheduled' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-muted-foreground/20 text-muted-foreground'
                                )}>
                                    {item.status}
                                </Badge>
                            </div>
                        </div>

                        <CardContent className="p-6">
                            <h3 className="font-bold text-xl leading-tight group-hover:text-primary transition-colors line-clamp-2 mb-4 tracking-tight">
                                {item.title || "Untitled Draft"}
                            </h3>

                            <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {new Date(item.updated_at).toLocaleDateString()}
                                </span>
                                {item.views && item.views !== '-' && (
                                    <span className="flex items-center gap-1.5">
                                        <Eye className="w-3.5 h-3.5" />
                                        {item.views}
                                    </span>
                                )}
                            </div>
                        </CardContent>

                        <CardFooter className="px-6 pb-6 pt-0 flex justify-between items-center">
                            <span className="text-[10px] font-bold text-muted-foreground tracking-tighter uppercase p-2 bg-white/4 rounded-lg">
                                {item.words ? `${Math.ceil(item.words / 200)} min read` : 'Draft'}
                            </span>

                            <div className="flex items-center gap-1">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-muted/50"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="rounded-xl">
                                        <DropdownMenuItem onClick={() => router.push(`/editor/${item.id}`)}>
                                            <Edit className="w-4 h-4 mr-2" />
                                            Edit
                                        </DropdownMenuItem>
                                        {item.status === 'published' && (
                                            <DropdownMenuItem onClick={() => window.open(`/blog/${item.slug || item.id}`, '_blank')}>
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Preview
                                            </DropdownMenuItem>
                                        )}
                                        <DropdownMenuItem
                                            className="text-red-500 focus:text-red-500"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onDelete?.(item.id)
                                            }}
                                        >
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </CardFooter>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}


