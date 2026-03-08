"use client"

import { useState } from "react"
import { AnalyticsDashboard } from "@/components/dashboard/analytics-dashboard"
import { TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AnalyticsPage() {
    const [activeTab, setActiveTab] = useState("overview")

    return (
        <div className="flex-1 space-y-8 p-1 pt-2 animate-in fade-in duration-500">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between py-2">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-violet" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60">Insights Engine</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-tightest font-display">Analytics</h1>
                </div>
                <div className="flex items-center p-1 bg-white/3 rounded-xl border border-white/6">
                    {[
                        { id: 'overview', label: 'Overview' },
                        { id: 'content', label: 'Reports' },
                    ].map((tab) => (
                        <Button
                            key={tab.id}
                            variant={activeTab === tab.id ? 'secondary' : 'ghost'}
                            size="sm"
                            onClick={() => setActiveTab(tab.id)}
                            className={`h-8 px-4 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-bg shadow-sm text-ink'
                                    : 'text-ink-muted hover:text-ink'
                                }`}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="space-y-8">
                {activeTab === 'overview' ? (
                    <AnalyticsDashboard />
                ) : (
                    <div className="h-96 flex flex-col items-center justify-center border-2 border-dashed rounded-3xl opacity-50">
                        <TrendingUp className="h-12 w-12 text-ink-faint/20 mb-4" />
                        <p className="text-sm font-bold text-ink-muted uppercase tracking-widest">Custom Reports Coming Soon</p>
                    </div>
                )}
            </div>
        </div>
    )
}
