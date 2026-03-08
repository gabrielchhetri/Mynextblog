import Link from 'next/link'
import { Check } from 'lucide-react'

interface PricingCardProps {
    badge?: string
    name: string
    price: number
    description: string
    features: string[]
    href: string
    popular?: boolean
}

export function PricingCard({
    badge,
    name,
    price,
    description,
    features,
    href,
    popular = false,
}: PricingCardProps) {
    return (
        <div
            className={`rounded-2xl p-8 relative transition-all ${popular
                    ? 'bg-white/4 border-2 border-violet/40 shadow-[0_0_60px_-15px] shadow-violet/20 scale-105'
                    : 'bg-white/2 border border-white/6 hover:border-violet/20'
                }`}
        >
            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet text-white text-sm font-bold rounded-full uppercase tracking-wider shadow-lg shadow-violet/30">
                    {badge || 'Most Popular'}
                </div>
            )}

            {!popular && badge && (
                <div className="inline-block px-3 py-1 rounded-full bg-white/4 border border-white/6 text-xs font-bold uppercase tracking-wider mb-6 text-ink-muted">
                    {badge}
                </div>
            )}

            <h3 className="text-2xl font-black mb-2">{name}</h3>
            <p className="text-sm text-ink-muted mb-6">{description}</p>

            {/* Price with exact styling from screenshot */}
            <div className="mb-6">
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
                className={`block w-full h-12 rounded-xl font-bold text-center leading-12 transition-all ${popular
                        ? 'bg-violet text-white hover:bg-violet/90 shadow-lg shadow-violet/20'
                        : 'border border-white/10 hover:border-violet/30 text-ink-soft hover:text-ink'
                    }`}
            >
                Get {name} Access
            </Link>
        </div>
    )
}
