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
            className={`rounded-3xl p-8 relative transition-all backdrop-blur-xl ${popular
                    ? 'bg-white/6 border-2 border-primary/50 shadow-[0_0_60px_-15px] shadow-primary/25 scale-105'
                    : 'bg-white/3 border border-white/6 hover:border-primary/30 hover:shadow-[0_0_30px_-8px] hover:shadow-primary/10'
                }`}
        >
            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-bold rounded-full uppercase tracking-wider shadow-lg shadow-primary/30">
                    {badge || 'Most Popular'}
                </div>
            )}

            {!popular && badge && (
                <div className="inline-block px-3 py-1 rounded-full bg-muted text-xs font-bold uppercase tracking-wider mb-6">
                    {badge}
                </div>
            )}

            <h3 className="text-2xl font-black mb-2">{name}</h3>
            <p className="text-sm text-muted-foreground mb-6">{description}</p>

            {/* Price with exact styling from screenshot */}
            <div className="mb-6">
                <div className="flex items-baseline gap-1">
                    <span className="text-[64px] leading-none font-black tracking-tighter" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: 900 }}>
                        ${price}
                    </span>
                    <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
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
                        ? 'bg-primary text-white hover:bg-primary/90 shadow-lg'
                        : 'border-2 border-border hover:border-primary'
                    }`}
            >
                Get {name} Access
            </Link>
        </div>
    )
}
