import { Competitor } from '@/lib/comparison-types'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function AlternativeHero({ competitor }: { competitor: Competitor }) {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/4 w-125 h-100 bg-violet/8 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-100 h-75 bg-teal/5 rounded-full blur-[100px]" />
            </div>
            <div className="max-w-5xl mx-auto px-6">
                <div className="flex items-center gap-2 text-sm text-ink-muted mb-6">
                    <Link href="/" className="hover:text-violet transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-ink-soft">Alternatives</span>
                    <span>/</span>
                    <span className="text-ink-soft">{competitor.name}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-[1.08] font-display">
                    Best {competitor.name}{" "}
                    <span className="text-ink-muted">Alternatives in 2026</span>
                </h1>
                <p className="text-lg md:text-xl text-ink-soft leading-relaxed max-w-3xl mb-8">
                    Comparing MyNextBlog and other top alternatives to {competitor.name}.
                    See features, pricing, and reviews to find the perfect AI content tool.
                </p>
                <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-violet text-white font-bold rounded-full hover:shadow-lg hover:shadow-violet/25 transition-all"
                >
                    Try MyNextBlog Free
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </section>
    )
}
