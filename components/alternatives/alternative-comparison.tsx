import { Competitor, MYNEXTBLOG_DATA } from '@/lib/comparison-types'
import { Star } from 'lucide-react'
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
            best_for: MYNEXTBLOG_DATA.best_for,
            is_recommended: true,
        },
        ...alternatives.map(alt => ({
            name: alt.name,
            pricing: alt.pricing_starts_at || 0,
            rating: alt.rating || 0,
            best_for: alt.best_for,
            is_recommended: false,
        }))
    ]

    return (
        <section className="py-20 md:py-28 border-y border-white/6">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Comparison</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-5 font-display">
                        Top {competitor.name} Alternatives Compared
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {allOptions.map((option, i) => (
                        <div
                            key={i}
                            className={`rounded-2xl p-6 flex flex-col transition-colors ${
                                option.is_recommended
                                    ? 'border-2 border-violet/30 bg-violet/[0.04] relative'
                                    : 'border border-white/6 bg-white/2 hover:border-white/12'
                            }`}
                        >
                            {option.is_recommended && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-bold mb-3 mt-1">{option.name}</h3>

                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, j) => (
                                        <Star
                                            key={j}
                                            className={`h-3.5 w-3.5 ${j < Math.floor(option.rating)
                                                ? 'fill-gold text-gold'
                                                : 'text-ink-faint'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-xs font-bold text-ink-soft">{option.rating}</span>
                            </div>

                            <div className="mb-4">
                                <span className="text-3xl font-black">${option.pricing}</span>
                                <span className="text-ink-muted text-sm">/mo</span>
                            </div>

                            <p className="text-xs text-ink-muted leading-relaxed mb-6 flex-1">
                                {option.best_for}
                            </p>

                            {option.is_recommended ? (
                                <Link
                                    href="/signup"
                                    className="block w-full text-center py-2.5 px-4 bg-violet text-white text-sm font-bold rounded-lg hover:bg-violet/90 transition-colors"
                                >
                                    Try MyNextBlog Free
                                </Link>
                            ) : (
                                <div className="block w-full text-center py-2.5 px-4 border border-white/6 text-sm font-semibold text-ink-soft rounded-lg bg-white/2">
                                    Visit Website
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
