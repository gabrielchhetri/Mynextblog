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
        <section className="py-24 bg-bg">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-black text-center mb-16">
                    Feature Comparison
                </h2>

                <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-3xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/6 bg-white/4">
                                <th className="text-left p-6 font-black">Feature</th>
                                <th className="text-center p-6 font-black text-primary">MyNextBlog</th>
                                <th className="text-center p-6 font-black">{competitor.name}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, i) => (
                                <tr key={i} className="border-b border-border last:border-0">
                                    <td className="p-6 font-semibold">{feature.name}</td>
                                    <td className="p-6 text-center">
                                        {typeof feature.auto === 'boolean' ? (
                                            feature.auto ? (
                                                <Check className="h-6 w-6 text-teal mx-auto" />
                                            ) : (
                                                <X className="h-6 w-6 text-red-500 mx-auto" />
                                            )
                                        ) : (
                                            <span className="font-bold text-primary">{feature.auto}</span>
                                        )}
                                    </td>
                                    <td className="p-6 text-center">
                                        {typeof feature.comp === 'boolean' ? (
                                            feature.comp ? (
                                                <Check className="h-6 w-6 text-teal mx-auto" />
                                            ) : (
                                                <X className="h-6 w-6 text-muted-foreground mx-auto" />
                                            )
                                        ) : (
                                            <span className="font-bold">{feature.comp}</span>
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
