import { Competitor, MYNEXTBLOG_DATA } from '@/lib/comparison-types'
import { Check, X } from 'lucide-react'

export function ComparisonTable({
    mynextblog,
    competitor
}: {
    mynextblog: typeof MYNEXTBLOG_DATA
    competitor: Competitor
}) {
    const features = [
        { name: 'Starting Price', auto: `$${mynextblog.pricing}/mo`, comp: competitor.pricing_starts_at ? `$${competitor.pricing_starts_at}/mo` : 'N/A' },
        { name: 'Multi-platform Publishing', auto: true, comp: false },
        { name: 'Content Scheduling', auto: true, comp: false },
        { name: 'Built-in Image Generation', auto: true, comp: competitor.features?.image_generation || false },
        { name: 'WordPress Integration', auto: true, comp: competitor.features?.wordpress || false },
        { name: 'Team Collaboration', auto: true, comp: competitor.features?.team || false },
        { name: 'SEO Optimization', auto: true, comp: true },
        { name: 'Lifetime Deal Available', auto: true, comp: false },
    ]

    return (
        <section className="py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Feature Matrix</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter font-display">
                        Feature Comparison
                    </h2>
                </div>

                <div className="border border-white/6 rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/6 bg-white/2">
                                <th className="text-left p-5 font-bold text-sm text-ink-soft">Feature</th>
                                <th className="text-center p-5 font-bold text-sm text-amber-500">MyNextBlog</th>
                                <th className="text-center p-5 font-bold text-sm text-ink-soft">{competitor.name}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, i) => (
                                <tr key={i} className="border-b border-white/4 last:border-0 hover:bg-white/1 transition-colors">
                                    <td className="p-5 text-sm font-medium">{feature.name}</td>
                                    <td className="p-5 text-center">
                                        {typeof feature.auto === 'boolean' ? (
                                            feature.auto ? (
                                                <Check className="h-5 w-5 text-teal mx-auto" />
                                            ) : (
                                                <X className="h-5 w-5 text-rose mx-auto" />
                                            )
                                        ) : (
                                            <span className="text-sm font-bold text-violet">{feature.auto}</span>
                                        )}
                                    </td>
                                    <td className="p-5 text-center">
                                        {typeof feature.comp === 'boolean' ? (
                                            feature.comp ? (
                                                <Check className="h-5 w-5 text-teal mx-auto" />
                                            ) : (
                                                <X className="h-5 w-5 text-ink-faint mx-auto" />
                                            )
                                        ) : (
                                            <span className="text-sm font-semibold">{feature.comp}</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}
