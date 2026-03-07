"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Globe, FileText, Settings, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

const activities = [
    {
        user: "System",
        action: "Generated 'AI Trends' draft",
        time: "10 mins ago",
        icon: Sparkles,
        color: "text-purple-500 bg-purple-500/10",
        border: "border-purple-200 dark:border-purple-900"
    },
    {
        user: "You",
        action: "Connected to WordPress",
        time: "1 hour ago",
        icon: Globe,
        color: "text-blue-500 bg-blue-500/10",
        border: "border-blue-200 dark:border-blue-900"
    },
    {
        user: "You",
        action: "Published 'React Tips'",
        time: "2 hours ago",
        icon: FileText,
        color: "text-green-500 bg-green-500/10",
        border: "border-green-200 dark:border-green-900"
    },
    {
        user: "System",
        action: "Updated Profile Settings",
        time: "Yesterday",
        icon: Settings,
        color: "text-muted-foreground bg-muted",
        border: "border-border"
    },
]

export function ActivityFeed() {
    const router = useRouter()

    return (
        <Card className="h-full border-white/6 bg-white/3 backdrop-blur-xl shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    Activity
                </CardTitle>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs text-muted-foreground hover:text-primary"
                    onClick={() => router.push('/dashboard/content')}
                >
                    View All <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
            </CardHeader>
            <CardContent>
                <div className="relative pl-2">
                    {/* Vertical Line */}
                    <div className="absolute left-4.75 top-2 bottom-4 w-0.5 bg-muted/50 rounded-full" />

                    <div className="space-y-6">
                        {activities.map((activity, i) => (
                            <div
                                key={i}
                                className="relative flex gap-4 items-start group cursor-pointer"
                                onClick={() => router.push('/dashboard/content')}
                            >
                                <div className={`z-10 mt-0.5 h-9 w-9 rounded-full flex items-center justify-center shrink-0 border-2 bg-background transition-colors ${activity.color} ${activity.border}`}>
                                    <activity.icon className="h-4 w-4" />
                                </div>
                                <div className="space-y-1 pt-1">
                                    <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors cursor-pointer">
                                        {activity.action}
                                    </p>
                                    <p className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wide">
                                        {activity.time} • {activity.user}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
