"use client"

import { cn } from "@/lib/utils"
import { useContentStore } from "@/lib/content-store"
import { DEFAULT_SAVED_VIEWS } from "@/lib/content-types"

export function SavedViewsTabs() {
    const { activeViewId, setActiveView, savedViews } = useContentStore()

    // Combine default views with any custom views
    const allViews = savedViews.length > 0 ? savedViews : DEFAULT_SAVED_VIEWS

    return (
        <div className="flex items-center gap-1 p-1 bg-muted rounded-lg border border-muted-foreground/10 overflow-x-auto">
            {allViews.map((view) => (
                <button
                    key={view.id}
                    onClick={() => setActiveView(view.id)}
                    className={cn(
                        "px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-all",
                        activeViewId === view.id
                            ? "bg-background text-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground hover:bg-background"
                    )}
                >
                    {view.name}
                </button>
            ))}
        </div>
    )
}
