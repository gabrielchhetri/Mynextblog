import { Skeleton } from "@/components/ui/skeleton"

export default function NewPostLoading() {
    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-72" />
            </div>

            {/* Progress steps */}
            <div className="flex items-center gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                ))}
            </div>

            {/* Form area */}
            <div className="space-y-4 rounded-2xl border border-black/[0.06] p-6">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-6 w-28 mt-4" />
                <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-12 rounded-xl" />
                    <Skeleton className="h-12 rounded-xl" />
                </div>
                <Skeleton className="h-6 w-36 mt-4" />
                <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-20 rounded-xl" />
                    ))}
                </div>
            </div>
        </div>
    )
}
