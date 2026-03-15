import Link from 'next/link'
import { Check } from 'lucide-react'

interface PricingCardProps {
    badge?: string
    name: string
    price: number
    comparePrice?: number
    description: string
    features: string[]
    href: string
    popular?: boolean
}

export function PricingCard({
    badge,
    name,
    price,
    comparePrice,
    description,
    features,
    href,
    popular = false,
}: PricingCardProps) {
    const discountPercent = comparePrice
        ? Math.round(((comparePrice - price) / comparePrice) * 100)
        : null
    return (
        <div
            className={`rounded-2xl p-8 relative transition-all duration-200 ${popular
                    ? 'bg-surface-2/60 border-2 border-violet/40 shadow-[0_0_60px_-15px] shadow-violet/20 scale-105'
                    : 'bg-surface/50 border border-border hover:border-violet/30 hover:bg-surface-2/30'
                }`}
        >
            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet text-white text-sm font-bold rounded-full uppercase tracking-wider shadow-lg shadow-violet/30">
                    {badge || 'Most Popular'}
                </div>
            )}

            {!popular && badge && (
                <div className="inline-block px-3 py-1 rounded-full bg-surface-2 border border-border text-xs font-bold uppercase tracking-wider mb-6 text-ink-muted">
                    {badge}
                </div>
            )}

            <h3 className="text-2xl font-black mb-2">{name}</h3>
            <p className="text-sm text-ink-muted mb-6">{description}</p>

            {/* Price with compare/discount display */}
            <div className="mb-6">
                {comparePrice && discountPercent && (
                    <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="text-lg text-ink-muted/50 line-through font-bold">
                            ${comparePrice}
                        </span>
                        <span className="text-[11px] font-black uppercase tracking-wider bg-teal/10 text-teal border border-teal/20 px-2 py-0.5 rounded-full">
                            Save {discountPercent}%
                        </span>
                    </div>
                )}
                <div className="flex items-baseline gap-1">
                    <span className="text-[64px] leading-none font-black tracking-tighter" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: 900 }}>
                        ${price}
                    </span>
                    <span className="text-sm font-medium uppercase tracking-wider text-ink-muted">
                        / lifetime
                    </span>
                </div>
            </div>

            <ul className="space-y-3 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <Link
                href={href}
                    className={`block w-full h-12 rounded-xl font-bold text-center leading-12 transition-all duration-200 ${popular
                        ? 'bg-violet text-white hover:bg-violet-hover shadow-lg shadow-violet/20'
                        : 'border border-border hover:border-violet/30 text-ink-soft hover:text-ink hover:bg-surface-2/50'
                    }`}
            >
                Get {name} Access
            </Link>
        </div>
    )
}
