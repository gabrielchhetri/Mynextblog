import { Competitor } from '@/lib/comparison-types'

export function ComparisonHero({ competitor }: { competitor: Competitor }) {
    return (
        <section className="bg-gradient-to-br from-sidebar to-sidebar/90 text-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-6xl font-black mb-6">
                        MyNextBlog vs {competitor.name}
                    </h1>
                    <p className="text-xl text-white/80 leading-relaxed">
                        Detailed feature comparison, pricing breakdown, and expert verdict to help you choose the right AI content tool in 2026.
                    </p>
                </div>
            </div>
        </section>
    )
}
