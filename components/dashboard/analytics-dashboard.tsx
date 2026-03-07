"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts"
import { TrendingUp, Users, FileText, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { motion } from "framer-motion"

const data = [
    { name: "Mon", posts: 4, traffic: 400 },
    { name: "Tue", posts: 3, traffic: 300 },
    { name: "Wed", posts: 6, traffic: 500 },
    { name: "Thu", posts: 8, traffic: 1200 },
    { name: "Fri", posts: 5, traffic: 800 },
    { name: "Sat", posts: 2, traffic: 400 },
    { name: "Sun", posts: 3, traffic: 350 },
]

export function AnalyticsDashboard() {
    return (
        <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total ROI", value: "$4,250", change: "+12.5%", trend: "up", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                    { label: "Content Velocity", value: "18", sub: "posts/week", change: "+4", trend: "up", icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10" },
                    { label: "Est. Traffic", value: "12.4k", change: "+18%", trend: "up", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Authority Score", value: "48", change: "-2%", trend: "down", icon: ArrowUpRight, color: "text-purple-500", bg: "bg-purple-500/10" },
                ].map((kpi, i) => (
                    <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className="border-white/6 shadow-sm bg-white/3 backdrop-blur-xl group overflow-hidden relative">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                                        <kpi.icon className="h-5 w-5" />
                                    </div>
                                    <div className={`flex items-center text-[10px] font-black ${kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-400'}`}>
                                        {kpi.change}
                                        {kpi.trend === 'up' ? <ArrowUpRight className="h-3 w-3 ml-0.5" /> : <ArrowDownRight className="h-3 w-3 ml-0.5" />}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{kpi.label}</p>
                                    <div className="flex items-baseline gap-1">
                                        <h3 className="text-2xl font-black tracking-tightest">{kpi.value}</h3>
                                        {kpi.sub && <span className="text-[10px] font-bold text-muted-foreground">{kpi.sub}</span>}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-white/6 shadow-sm bg-white/3 backdrop-blur-xl">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-muted-foreground">Traffic Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="h-75">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--red)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--red)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="traffic"
                                    stroke="var(--red)"
                                    fillOpacity={1}
                                    fill="url(#colorTraffic)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="border-white/6 shadow-sm bg-white/3 backdrop-blur-xl">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-muted-foreground">Content Output</CardTitle>
                    </CardHeader>
                    <CardContent className="h-75">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fontWeight: 'bold' }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}
                                />
                                <Bar
                                    dataKey="posts"
                                    fill="var(--primary)"
                                    radius={[4, 4, 0, 0]}
                                    barSize={20}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
