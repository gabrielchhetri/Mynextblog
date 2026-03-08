import { Competitor } from '@/lib/comparison-types'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function AlternativeCTA({ competitor }: { competitor: Competitor }) {
    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-violet/8 rounded-full blur-[120px]" />
            </div>
            <div className="max-w-3xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter font-display">
                    The Best {competitor.name} Alternative
                </h2>
                <p className="text-lg text-ink-soft mb-10 max-w-2xl mx-auto leading-relaxed">
                    Join thousands of content creators who switched from {competitor.name} to MyNextBlog
                    for complete publishing automation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        href="/signup"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-violet text-white font-bold rounded-full hover:shadow-lg hover:shadow-violet/25 transition-all"
                    >
                        Lock In Founder Pricing From $49
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                        href={`/compare/mynextblog-vs-${competitor.slug}`}
                        className="inline-flex items-center justify-center px-8 py-3.5 border border-white/10 text-ink-soft font-bold rounded-full hover:bg-white/4 transition-colors"
                    >
                        See Detailed Comparison
                    </Link>
                </div>
                <p className="text-sm text-ink-muted mt-6">
                    ✓ One-time payment, lifetime access &nbsp;•&nbsp; ✓ $1 trial (17 credits) &nbsp;•&nbsp; ✓ 7-day refund guarantee
                </p>
            </div>
        </section>
    )
}
