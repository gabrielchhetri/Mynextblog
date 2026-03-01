"use client"

import { Card } from "@/components/ui/card"
import { Sparkles, ImageIcon, Zap, TrendingUp } from "lucide-react"

interface AIStatsWidgetProps {
    userId: string
}

export function AIStatsWidget({ userId }: AIStatsWidgetProps) {
    // These would come from actual database queries
    const stats = {
        postsGenerated: 127,
        imagesCreated: 115,
        timesSaved: 42, // hours
        platformsPublished: 5,
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-6 border-l-4 border-l-primary">
                <div className="flex items-start justify-between mb-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        Claude 4.6
                    </span>
                </div>
                <div className="text-3xl font-black mb-1">{stats.postsGenerated}</div>
                <div className="text-sm text-muted-foreground">AI Posts Generated</div>
            </Card>

            <Card className="p-6 border-l-4 border-l-teal">
                <div className="flex items-start justify-between mb-4">
                    <div className="h-10 w-10 rounded-lg bg-teal/10 flex items-center justify-center">
                        <ImageIcon className="h-5 w-5 text-teal" />
                    </div>
                    <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                        FLUX AI
                    </span>
                </div>
                <div className="text-3xl font-black mb-1">{stats.imagesCreated}</div>
                <div className="text-sm text-muted-foreground">AI Images Created</div>
            </Card>

            <Card className="p-6 border-l-4 border-l-orange-500">
                <div className="flex items-start justify-between mb-4">
                    <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-orange-500" />
                    </div>
                </div>
                <div className="text-3xl font-black mb-1">{stats.timesSaved}h</div>
                <div className="text-sm text-muted-foreground">Time Saved This Month</div>
            </Card>

            <Card className="p-6 border-l-4 border-l-blue-500">
                <div className="flex items-start justify-between mb-4">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-blue-500" />
                    </div>
                </div>
                <div className="text-3xl font-black mb-1">{stats.platformsPublished}</div>
                <div className="text-sm text-muted-foreground">Platforms Connected</div>
            </Card>
        </div>
    )
}
