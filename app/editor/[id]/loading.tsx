import { Skeleton } from "@/components/ui/skeleton"

export default function EditorLoading() {
    return (
        <div className="flex h-screen bg-bg">
            {/* Sidebar skeleton */}
            <div className="w-72 border-r border-black/[0.06] p-4 space-y-4 hidden lg:block">
                <Skeleton className="h-8 w-full rounded-xl" />
                <Skeleton className="h-6 w-32" />
                <div className="space-y-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-10 w-full rounded-lg" />
                    ))}
                </div>
            </div>

            {/* Main editor area */}
            <div className="flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="h-14 border-b border-black/[0.06] flex items-center px-4 gap-3">
                    <Skeleton className="h-8 w-8 rounded-lg" />
                    <Skeleton className="h-8 w-64 rounded-lg" />
                    <div className="ml-auto flex gap-2">
                        <Skeleton className="h-8 w-20 rounded-lg" />
                        <Skeleton className="h-8 w-24 rounded-lg" />
                    </div>
                </div>

                {/* Editor content */}
                <div className="flex-1 max-w-3xl mx-auto w-full p-8 space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-48 w-full rounded-xl mt-6" />
                    <Skeleton className="h-4 w-full mt-4" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        </div>
    )
}
