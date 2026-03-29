"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Clock, Edit, Trash2, CalendarDays, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog"

interface PostDetailModalProps {
    isOpen: boolean
    onClose: () => void
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    post: any
    onDelete: (id: string) => Promise<void>
    onReschedule: (id: string, date: Date) => Promise<void>
}

export function PostDetailModal({ isOpen, onClose, post, onDelete, onReschedule }: PostDetailModalProps) {
    const [date, setDate] = useState<Date | undefined>(
        post?.scheduled_at ? new Date(post.scheduled_at) : (post?.created_at ? new Date(post.created_at) : new Date())
    )
    const [isRescheduling, setIsRescheduling] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    if (!post) return null

    const handleReschedule = async () => {
        if (!date) return
        setIsRescheduling(true)
        await onReschedule(post.id, date)
        setIsRescheduling(false)
        onClose()
    }

    const handleDelete = async () => {
        setIsDeleting(true)
        await onDelete(post.id)
        setIsDeleting(false)
        setShowDeleteConfirm(false)
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>Post Details</DialogTitle>
                    <DialogDescription>
                        Manage your content schedule.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="space-y-1">
                        <h4 className="text-sm font-medium leading-none text-ink-muted">Title</h4>
                        <p className="text-base font-semibold">{post.title}</p>
                    </div>

                    <div className="space-y-1">
                        <h4 className="text-sm font-medium leading-none text-ink-muted mb-2">Scheduled For</h4>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !date && "text-ink-muted"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <span className={cn(
                            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                            post.status === 'published' ? "bg-teal/10 text-teal" : "bg-surface-2 text-ink-muted"
                        )}>
                            {post.status || 'Draft'}
                        </span>
                    </div>
                </div>

                <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                    <div className="flex gap-2 w-full">
                        <Button variant="destructive" size="icon" onClick={() => setShowDeleteConfirm(true)} disabled={isDeleting}>
                            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </Button>

                        <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => window.location.href = `/dashboard/post/${post.id}`} // Or logic to open editor
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                        </Button>

                        <Button onClick={handleReschedule} disabled={isRescheduling} className="flex-1">
                            {isRescheduling ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Clock className="w-4 h-4 mr-2" />}
                            Reschedule
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>

            <ConfirmDeleteDialog
                open={showDeleteConfirm}
                onOpenChange={setShowDeleteConfirm}
                onConfirm={handleDelete}
                isLoading={isDeleting}
                title="Delete this post?"
                description="This post will be permanently removed from your content calendar. This action cannot be undone."
            />
        </Dialog>
    )
}
