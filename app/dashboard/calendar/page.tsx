import { CalendarView } from "@/components/dashboard/calendar/calendar-view"

export const metadata = {
    title: "Content Calendar | MyNextBlog",
    description: "Schedule and manage your content generation.",
}

export default function CalendarPage() {
    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-display">Content Calendar</h2>
                    <p className="text-ink-muted">
                        Visualize and manage your posting schedule.
                    </p>
                </div>
            </div>
            <div className="flex-1 h-full">
                <CalendarView />
            </div>
        </div>
    )
}
