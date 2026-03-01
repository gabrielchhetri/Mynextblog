import { Competitor, MYNEXTBLOG_DATA } from '@/lib/comparison-types'
import { Check, X, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function AlternativeComparison({
    competitor,
    alternatives
}: {
    competitor: Competitor
    alternatives: Competitor[]
}) {
    const allOptions = [
        {
            name: 'MyNextBlog',
            pricing: MYNEXTBLOG_DATA.pricing,
            rating: MYNEXTBLOG_DATA.rating,
            pros: MYNEXTBLOG_DATA.pros,
            cons: MYNEXTBLOG_DATA.cons,
            best_for: MYNEXTBLOG_DATA.best_for,
            is_recommended: true,
        },
        ...alternatives.map(alt => ({
            name: alt.name,
            pricing: alt.pricing_starts_at || 0,
            rating: alt.rating || 0,
            pros: alt.pros,
            cons: alt.cons,
            best_for: alt.best_for,
            is_recommended: false,
        }))
    ]

    return (
        <section className="py-24 bg-muted">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-black text-center mb-16">
                    Top {competitor.name} Alternatives Compared
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {allOptions.map((option, i) => (
                        <div
                            key={i}
                            className={`bg-card border rounded-2xl p-6 flex flex-col ${option.is_recommended
                                ? 'border-primary shadow-2xl shadow-primary/10 relative'
                                : 'border-border'
                                }`}
                        >
                            {option.is_recommended && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-2xl font-black mb-2">{option.name}</h3>

                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${i < Math.floor(option.rating)
                                                ? 'fill-yellow-500 text-yellow-500'
                                                : 'text-muted-foreground'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm font-bold">{option.rating}</span>
                            </div>

                            <div className="mb-4">
                                <span className="text-3xl font-black">${option.pricing}</span>
                                <span className="text-muted-foreground">/mo</span>
                            </div>

                            <div className="text-xs text-muted-foreground mb-6 flex-1">
                                {option.best_for}
                            </div>

                            {option.is_recommended && (
                                <Link href="/dashboard">
                                    <Button
                                        className="w-full font-bold"
                                        style={{ background: '#E8321A' }}
                                    >
                                        Try MyNextBlog Free
                                    </Button>
                                </Link>
                            )}
                            {!option.is_recommended && (
                                <Button
                                    variant="outline"
                                    className="w-full font-bold"
                                >
                                    Learn More
                                </Button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
