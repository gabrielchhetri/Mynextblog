"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
} from "recharts"

const contentData = [
    { month: "Oct", posts: 3 },
    { month: "Nov", posts: 5 },
    { month: "Dec", posts: 4 },
    { month: "Jan", posts: 7 },
    { month: "Feb", posts: 6 },
    { month: "Mar", posts: 9 },
]

const trafficData = [
    { day: "1", views: 120 },
    { day: "3", views: 180 },
    { day: "5", views: 150 },
    { day: "7", views: 280 },
    { day: "9", views: 320 },
    { day: "11", views: 250 },
    { day: "13", views: 400 },
    { day: "15", views: 380 },
    { day: "17", views: 450 },
    { day: "19", views: 420 },
    { day: "21", views: 500 },
    { day: "23", views: 480 },
    { day: "25", views: 550 },
    { day: "27", views: 520 },
    { day: "30", views: 600 },
]

export function DashboardCharts() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Content Output Bar Chart */}
            <Card className="border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-sm font-display font-bold text-ink">Content Output</h3>
                            <p className="text-[11px] text-ink-faint mt-0.5">Sample data — updates with your activity</p>
                        </div>
                        <span className="text-[10px] font-bold text-ink-muted bg-surface-2 px-2 py-1 rounded-full">
                            Preview
                        </span>
                    </div>
                    <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={contentData} barSize={32}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 11, fill: "var(--color-ink-faint)" }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "var(--color-ink-faint)" }}
                                    axisLine={false}
                                    tickLine={false}
                                    width={28}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: 12,
                                        border: "1px solid var(--color-border)",
                                        backgroundColor: "var(--color-surface)",
                                        color: "var(--color-ink)",
                                        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                        fontSize: 12,
                                        padding: "8px 12px",
                                    }}
                                />
                                <Bar
                                    dataKey="posts"
                                    fill="var(--color-violet)"
                                    radius={[6, 6, 0, 0]}
                                    name="Posts"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* Traffic Area Chart */}
            <Card className="border border-border/60 bg-white dark:bg-surface rounded-2xl shadow-none">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-sm font-display font-bold text-ink">Estimated Traffic</h3>
                            <p className="text-[11px] text-ink-faint mt-0.5">Sample data — updates with your activity</p>
                        </div>
                        <span className="text-[10px] font-bold text-ink-muted bg-surface-2 px-2 py-1 rounded-full">
                            Preview
                        </span>
                    </div>
                    <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trafficData}>
                                <defs>
                                    <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-teal)" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="var(--color-teal)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    tick={{ fontSize: 11, fill: "var(--color-ink-faint)" }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "var(--color-ink-faint)" }}
                                    axisLine={false}
                                    tickLine={false}
                                    width={32}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: 12,
                                        border: "1px solid var(--color-border)",
                                        backgroundColor: "var(--color-surface)",
                                        color: "var(--color-ink)",
                                        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                        fontSize: 12,
                                        padding: "8px 12px",
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="views"
                                    stroke="var(--color-teal)"
                                    strokeWidth={2}
                                    fill="url(#trafficGradient)"
                                    name="Views"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
