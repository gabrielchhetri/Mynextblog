"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { estimateBlogPostCost } from "@/lib/ai/config"

export function CostCalculator() {
    const [postsPerMonth, setPostsPerMonth] = useState(100)
    const [tier, setTier] = useState<'starter' | 'pro' | 'agency'>('starter')

    const cost = estimateBlogPostCost(tier, false)
    const monthlyCost = cost.total * postsPerMonth

    const tiers = [
        { name: 'Starter', value: 'starter' as const, price: 59, limit: 100 },
        { name: 'Pro', value: 'pro' as const, price: 99, limit: 300 },
        { name: 'Agency', value: 'agency' as const, price: 199, limit: 1000 },
    ]

    return (
        <Card className="p-6">
            <h3 className="text-xl font-black mb-6">Cost Calculator</h3>

            <div className="space-y-6">
                {/* Tier Selection */}
                <div>
                    <label className="text-sm font-bold mb-3 block">Select Plan</label>
                    <div className="grid grid-cols-3 gap-3">
                        {tiers.map((t) => (
                            <button
                                key={t.value}
                                onClick={() => {
                                    setTier(t.value)
                                    if (postsPerMonth > t.limit) {
                                        setPostsPerMonth(t.limit)
                                    }
                                }}
                                className={`p-3 rounded-xl border-2 transition-all ${tier === t.value
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/50'
                                    }`}
                            >
                                <div className="font-bold text-sm">{t.name}</div>
                                <div className="text-xs text-muted-foreground">${t.price}/LTD</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Posts Slider */}
                <div>
                    <label className="text-sm font-bold mb-3 block">
                        Posts per Month: {postsPerMonth}
                    </label>
                    <Slider
                        value={[postsPerMonth]}
                        onValueChange={([value]) => setPostsPerMonth(value)}
                        max={tiers.find(t => t.value === tier)?.limit}
                        min={1}
                        step={1}
                    />
                </div>

                {/* Cost Breakdown */}
                <div className="bg-white/4 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">AI Content (Claude Sonnet 4.6)</span>
                        <span className="font-bold">${(cost.generation * postsPerMonth).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">AI Images (FLUX)</span>
                        <span className="font-bold">${(cost.imageGeneration * postsPerMonth).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Research & SEO (Haiku)</span>
                        <span className="font-bold">${((cost.research + cost.seo) * postsPerMonth).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                        <span className="font-bold">Total Monthly Cost</span>
                        <span className="font-black text-lg">${monthlyCost.toFixed(2)}</span>
                    </div>
                </div>

                <div className="text-xs text-muted-foreground">
                    * Estimated costs based on typical 1500-word blog posts with AI-generated images
                </div>
            </div>
        </Card>
    )
}
