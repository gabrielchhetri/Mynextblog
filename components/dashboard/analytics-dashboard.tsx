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
    Area,
    PieChart,
    Pie,
    Cell,
    RadialBarChart,
    RadialBar,
} from "recharts"
import {
    TrendingUp,
    Users,
    Zap,
    ArrowUpRight,
    ArrowDownRight,
    Target,
    BookOpen,
    AlertTriangle,
    CheckCircle2,
    type LucideIcon
} from "lucide-react"
import { motion } from "framer-motion"
import type { ContentItem } from "@/lib/content-types"

interface AnalyticsDashboardProps {
    items?: ContentItem[]
}

const weeklyData = [
    { name: "Mon", posts: 4, traffic: 400 },
    { name: "Tue", posts: 3, traffic: 300 },
    { name: "Wed", posts: 6, traffic: 500 },
    { name: "Thu", posts: 8, traffic: 1200 },
    { name: "Fri", posts: 5, traffic: 800 },
    { name: "Sat", posts: 2, traffic: 400 },
    { name: "Sun", posts: 3, traffic: 350 },
]

const SEO_COLORS = {
    excellent: "#10b981",
    good: "#6366f1",
    fair: "#f59e0b",
    poor: "#ef4444",
}

function getScoreLabel(score: number): string {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Fair"
    return "Needs Work"
}

function getScoreColor(score: number): string {
    if (score >= 80) return SEO_COLORS.excellent
    if (score >= 60) return SEO_COLORS.good
    if (score >= 40) return SEO_COLORS.fair
    return SEO_COLORS.poor
}

function getReadabilityGrade(wordCount: number): { grade: string; label: string; color: string } {
    if (wordCount >= 2000) return { grade: "A+", label: "Comprehensive", color: "text-emerald-500" }
    if (wordCount >= 1200) return { grade: "A", label: "In-Depth", color: "text-emerald-500" }
    if (wordCount >= 800) return { grade: "B", label: "Standard", color: "text-blue-500" }
    if (wordCount >= 400) return { grade: "C", label: "Brief", color: "text-amber-500" }
    return { grade: "D", label: "Too Short", color: "text-red-400" }
}

export function AnalyticsDashboard({ items = [] }: AnalyticsDashboardProps) {
    // Compute real stats from items
    const totalPosts = items.length
    const avgSeoScore = totalPosts > 0 ? Math.round(items.reduce((sum, i) => sum + (i.seoScore || 0), 0) / totalPosts) : 0
    const totalWords = items.reduce((sum, i) => sum + (i.wordCount || 0), 0)
    const avgWords = totalPosts > 0 ? Math.round(totalWords / totalPosts) : 0
    const publishedCount = items.filter(i => i.status === 'published').length

    // SEO score distribution
    const seoDistribution = [
        { name: "Excellent (80+)", value: items.filter(i => i.seoScore >= 80).length, color: SEO_COLORS.excellent },
        { name: "Good (60-79)", value: items.filter(i => i.seoScore >= 60 && i.seoScore < 80).length, color: SEO_COLORS.good },
        { name: "Fair (40-59)", value: items.filter(i => i.seoScore >= 40 && i.seoScore < 60).length, color: SEO_COLORS.fair },
        { name: "Needs Work (<40)", value: items.filter(i => i.seoScore < 40).length, color: SEO_COLORS.poor },
    ].filter(d => d.value > 0)

    // Word count distribution
    const wordDistribution = [
        { range: "< 500", count: items.filter(i => i.wordCount < 500).length },
        { range: "500-999", count: items.filter(i => i.wordCount >= 500 && i.wordCount < 1000).length },
        { range: "1000-1499", count: items.filter(i => i.wordCount >= 1000 && i.wordCount < 1500).length },
        { range: "1500-2000", count: items.filter(i => i.wordCount >= 1500 && i.wordCount <= 2000).length },
        { range: "2000+", count: items.filter(i => i.wordCount > 2000).length },
    ]

    // Average score for radial chart
    const radialData = [{ name: "SEO", value: avgSeoScore, fill: getScoreColor(avgSeoScore) }]

    // Top keywords from items
    const keywordMap = new Map<string, number>()
    items.forEach(i => {
        if (i.targetKeyword) {
            const kw = i.targetKeyword.toLowerCase().trim()
            keywordMap.set(kw, (keywordMap.get(kw) || 0) + 1)
        }
    })
    const topKeywords = [...keywordMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([keyword, count]) => ({ keyword, count }))

    // Issues/recommendations
    const lowSeoItems = items.filter(i => i.seoScore < 60)
    const noKeywordItems = items.filter(i => !i.targetKeyword)
    const shortItems = items.filter(i => i.wordCount < 500)

    const kpis: Array<{
        label: string
        value: string
        sub?: string
        change?: string
        trend: "up" | "down" | "neutral"
        icon: LucideIcon
        color: string
        bg: string
    }> = [
        {
            label: "Avg SEO Score",
            value: String(avgSeoScore),
            sub: `/ 100`,
            change: getScoreLabel(avgSeoScore),
            trend: avgSeoScore >= 60 ? "up" : "down",
            icon: Target,
            color: "text-violet",
            bg: "bg-violet/10",
        },
        {
            label: "Total Posts",
            value: String(totalPosts),
            sub: `${publishedCount} published`,
            trend: "neutral",
            icon: Zap,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
        },
        {
            label: "Total Words",
            value: totalWords >= 1000 ? `${(totalWords / 1000).toFixed(1)}k` : String(totalWords),
            sub: `avg ${avgWords.toLocaleString()}/post`,
            trend: avgWords >= 1000 ? "up" : "down",
            icon: BookOpen,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            label: "Issues Found",
            value: String(lowSeoItems.length + noKeywordItems.length + shortItems.length),
            sub: "actionable",
            trend: lowSeoItems.length + noKeywordItems.length + shortItems.length === 0 ? "up" : "down",
            icon: lowSeoItems.length + noKeywordItems.length + shortItems.length === 0 ? CheckCircle2 : AlertTriangle,
            color: lowSeoItems.length + noKeywordItems.length + shortItems.length === 0 ? "text-emerald-500" : "text-red-400",
            bg: lowSeoItems.length + noKeywordItems.length + shortItems.length === 0 ? "bg-emerald-500/10" : "bg-red-400/10",
        },
    ]

    return (
        <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((kpi, i) => (
                    <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className="border-border shadow-sm bg-white dark:bg-surface group overflow-hidden relative">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                                        <kpi.icon className="h-5 w-5" />
                                    </div>
                                    {kpi.change && (
                                        <div className={`flex items-center text-[10px] font-black ${kpi.trend === 'up' ? 'text-emerald-500' : kpi.trend === 'down' ? 'text-red-400' : 'text-ink-muted'}`}>
                                            {kpi.change}
                                            {kpi.trend === 'up' && <ArrowUpRight className="h-3 w-3 ml-0.5" />}
                                            {kpi.trend === 'down' && <ArrowDownRight className="h-3 w-3 ml-0.5" />}
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">{kpi.label}</p>
                                    <div className="flex items-baseline gap-1">
                                        <h3 className="text-2xl font-black tracking-tightest">{kpi.value}</h3>
                                        {kpi.sub && <span className="text-[10px] font-bold text-ink-muted">{kpi.sub}</span>}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Row 2: SEO Score Gauge + Distribution + Word Count */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Average SEO Score Radial */}
                <Card className="border-border shadow-sm bg-white dark:bg-surface">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">Average SEO Score</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center pb-6">
                        {totalPosts > 0 ? (
                            <>
                                <div className="h-44 w-44">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadialBarChart
                                            cx="50%"
                                            cy="50%"
                                            innerRadius="70%"
                                            outerRadius="100%"
                                            startAngle={180}
                                            endAngle={0}
                                            data={radialData}
                                        >
                                            <RadialBar
                                                dataKey="value"
                                                cornerRadius={12}
                                                background={{ fill: '#f3f4f6' }}
                                            />
                                        </RadialBarChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="text-center -mt-16">
                                    <p className="text-4xl font-black" style={{ color: getScoreColor(avgSeoScore) }}>{avgSeoScore}</p>
                                    <p className="text-xs font-bold text-ink-muted mt-1">{getScoreLabel(avgSeoScore)}</p>
                                </div>
                            </>
                        ) : (
                            <p className="text-sm text-ink-muted py-8">No posts to analyze</p>
                        )}
                    </CardContent>
                </Card>

                {/* SEO Score Distribution */}
                <Card className="border-border shadow-sm bg-white dark:bg-surface">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">Score Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {seoDistribution.length > 0 ? (
                            <div className="flex items-center gap-6">
                                <div className="h-44 w-44 shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={seoDistribution}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={45}
                                                outerRadius={70}
                                                paddingAngle={3}
                                                dataKey="value"
                                                strokeWidth={0}
                                            >
                                                {seoDistribution.map((entry, idx) => (
                                                    <Cell key={idx} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: 'var(--card)',
                                                    borderRadius: '12px',
                                                    border: '1px solid var(--border)',
                                                    fontSize: '12px',
                                                    fontWeight: 'bold',
                                                }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="space-y-2.5 flex-1">
                                    {seoDistribution.map((d) => (
                                        <div key={d.name} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                                                <span className="text-xs font-medium text-ink-muted">{d.name}</span>
                                            </div>
                                            <span className="text-sm font-bold">{d.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-ink-muted py-8 text-center">No posts to analyze</p>
                        )}
                    </CardContent>
                </Card>

                {/* Word Count Distribution */}
                <Card className="border-border shadow-sm bg-white dark:bg-surface">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">Word Count Distribution</CardTitle>
                    </CardHeader>
                    <CardContent className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={wordDistribution} barSize={28}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
                                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} allowDecimals={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                    }}
                                />
                                <Bar dataKey="count" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Row 3: Charts + Keywords + Issues */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Traffic Growth */}
                <Card className="border-border shadow-sm bg-white dark:bg-surface">
                    <CardHeader>
                        <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">Traffic Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={weeklyData}>
                                <defs>
                                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderRadius: '12px',
                                        border: '1px solid var(--border)',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                    }}
                                />
                                <Area type="monotone" dataKey="traffic" stroke="var(--primary)" fillOpacity={1} fill="url(#colorTraffic)" strokeWidth={2.5} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Top Keywords + Issues */}
                <div className="space-y-6">
                    {/* Top Keywords */}
                    <Card className="border-border shadow-sm bg-white dark:bg-surface">
                        <CardHeader>
                            <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">Top Keywords</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {topKeywords.length > 0 ? (
                                <div className="space-y-3">
                                    {topKeywords.map((kw, i) => (
                                        <div key={kw.keyword} className="flex items-center gap-3">
                                            <span className="text-[10px] font-black text-ink-muted w-4">{i + 1}</span>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm font-semibold truncate">{kw.keyword}</span>
                                                    <span className="text-xs font-bold text-ink-muted">{kw.count} {kw.count === 1 ? 'post' : 'posts'}</span>
                                                </div>
                                                <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-violet rounded-full"
                                                        style={{ width: `${(kw.count / (topKeywords[0]?.count || 1)) * 100}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-ink-muted py-4 text-center">No keywords set yet. Add target keywords to your posts.</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* SEO Issues */}
                    <Card className="border-border shadow-sm bg-white dark:bg-surface">
                        <CardHeader>
                            <CardTitle className="text-xs uppercase font-black tracking-widest text-ink-muted">SEO Issues</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {(lowSeoItems.length + noKeywordItems.length + shortItems.length) > 0 ? (
                                <div className="space-y-2.5">
                                    {lowSeoItems.length > 0 && (
                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-100">
                                            <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-xs font-bold text-red-700">{lowSeoItems.length} post{lowSeoItems.length > 1 ? 's' : ''} with low SEO score</p>
                                                <p className="text-[11px] text-red-600/70 mt-0.5">Score below 60. Add keywords, improve headings, and extend content.</p>
                                            </div>
                                        </div>
                                    )}
                                    {noKeywordItems.length > 0 && (
                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
                                            <Target className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-xs font-bold text-amber-700">{noKeywordItems.length} post{noKeywordItems.length > 1 ? 's' : ''} missing target keyword</p>
                                                <p className="text-[11px] text-amber-600/70 mt-0.5">Set a focus keyword to improve search rankings.</p>
                                            </div>
                                        </div>
                                    )}
                                    {shortItems.length > 0 && (
                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                                            <BookOpen className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-xs font-bold text-blue-700">{shortItems.length} post{shortItems.length > 1 ? 's' : ''} under 500 words</p>
                                                <p className="text-[11px] text-blue-600/70 mt-0.5">Short content ranks poorly. Aim for 800+ words.</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                                    <p className="text-xs font-bold text-emerald-700">No issues found. Your content is well-optimized!</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
