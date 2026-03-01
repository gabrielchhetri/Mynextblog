"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-client"
import { Badge } from "@/components/ui/badge"
import { Zap, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Purchase {
    id: string
    product_name: string
    credits_added: number
    amount: number
    payment_status: string
    created_at: string
}

export function CreditPurchaseHistory() {
    const [purchases, setPurchases] = useState<Purchase[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        const fetchPurchases = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            const { data, error } = await supabase
                .from('purchases')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(10)

            if (!error && data) {
                setPurchases(data)
            }
            setIsLoading(false)
        }

        fetchPurchases()
    }, [supabase])

    if (isLoading) {
        return (
            <div className="p-8 text-center text-sm text-muted-foreground">
                Loading purchase history...
            </div>
        )
    }

    if (purchases.length === 0) {
        return (
            <div className="p-12 text-center">
                <div className="inline-flex h-16 w-16 rounded-full bg-muted/30 items-center justify-center mb-4">
                    <Zap className="h-8 w-8 text-muted-foreground/40" />
                </div>
                <h4 className="text-sm font-bold text-ink mb-2">No purchases yet</h4>
                <p className="text-xs text-muted-foreground">
                    Credit top-up transactions will appear here
                </p>
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 text-left border-b border-muted/10">
                        <th className="px-6 py-4">Product</th>
                        <th className="px-6 py-4">Credits</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-muted/10">
                    {purchases.map((purchase) => (
                        <tr key={purchase.id} className="group hover:bg-muted/10 transition-colors">
                            <td className="px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Zap className="h-4 w-4 text-primary" />
                                    </div>
                                    <span className="text-sm font-bold text-ink">
                                        {purchase.product_name}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-5">
                                <span className="text-sm font-mono font-bold text-primary">
                                    +{purchase.credits_added}
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-ink/80">
                                ${purchase.amount.toFixed(2)}
                            </td>
                            <td className="px-6 py-5">
                                <Badge
                                    variant="secondary"
                                    className={`text-[9px] font-black tracking-widest px-2 py-0.5 border-none ${purchase.payment_status === 'completed'
                                            ? 'bg-emerald-500/10 text-emerald-500'
                                            : 'bg-amber-500/10 text-amber-500'
                                        }`}
                                >
                                    {purchase.payment_status.toUpperCase()}
                                </Badge>
                            </td>
                            <td className="px-6 py-5 text-xs text-muted-foreground font-medium">
                                {new Date(purchase.created_at).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
