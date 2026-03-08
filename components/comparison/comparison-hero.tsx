import { Competitor } from '@/lib/comparison-types'
import Link from 'next/link'

export function ComparisonHero({ competitor }: { competitor: Competitor }) {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-1/4 w-125 h-100 bg-violet/8 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-1/3 w-100 h-75 bg-teal/5 rounded-full blur-[100px]" />
            </div>
            <div className="max-w-5xl mx-auto px-6">
                <div className="flex items-center gap-2 text-sm text-ink-muted mb-6">
                    <Link href="/" className="hover:text-violet transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-ink-soft">Compare</span>
                    <span>/</span>
                    <span className="text-ink-soft">vs {competitor.name}</span>
                </div>
                <div className="flex items-center gap-4 mb-6">
                    <div className="px-4 py-2 rounded-xl bg-violet/10 border border-violet/15 text-sm font-bold text-violet">
                        MyNextBlog
                    </div>
                    <span className="text-ink-faint font-bold text-lg">vs</span>
                    <div className="px-4 py-2 rounded-xl bg-white/4 border border-white/6 text-sm font-bold text-ink-soft">
                        {competitor.name}
                    </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-[1.08] font-display">
                    MyNextBlog vs {competitor.name}
                </h1>
                <p className="text-lg text-ink-soft leading-relaxed max-w-3xl">
                    Detailed feature comparison, pricing breakdown, and expert verdict to help you choose the right AI content tool in 2026.
                </p>
            </div>
        </section>
    )
}
