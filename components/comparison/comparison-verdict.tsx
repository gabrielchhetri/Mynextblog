import { Competitor } from '@/lib/comparison-types'
import { Check } from 'lucide-react'

export function ComparisonVerdict({ competitor }: { competitor: Competitor }) {
    return (
        <section className="py-20 md:py-28 border-y border-white/6">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Expert Verdict</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter font-display">
                        Our Verdict
                    </h2>
                </div>

                <p className="text-lg text-ink-soft leading-relaxed mb-10 text-center max-w-2xl mx-auto">
                    Both MyNextBlog and {competitor.name} are excellent AI writing tools, but they serve different needs.
                </p>

                <div className="grid md:grid-cols-2 gap-5">
                    <div className="rounded-2xl p-7 border-2 border-violet/20 bg-violet/[0.03]">
                        <h3 className="text-lg font-bold text-violet mb-5">Choose MyNextBlog if:</h3>
                        <ul className="space-y-3">
                            {[
                                'You want end-to-end automation from research to publishing',
                                'You need native WordPress, Ghost, or Medium integration',
                                'Content scheduling and calendar management are important',
                                'You prefer a lifetime deal over monthly subscriptions',
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed">
                                    <Check className="h-4 w-4 text-violet mt-0.5 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl p-7 border border-white/6 bg-white/2">
                        <h3 className="text-lg font-bold mb-5">Choose {competitor.name} if:</h3>
                        <ul className="space-y-3">
                            {[
                                competitor.best_for,
                                'You already have an established content workflow',
                                'You only need AI writing without publishing automation',
                            ].filter(Boolean).map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                                    <Check className="h-4 w-4 text-ink-faint mt-0.5 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
