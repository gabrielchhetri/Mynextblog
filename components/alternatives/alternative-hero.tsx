import { Competitor } from '@/lib/comparison-types'

export function AlternativeHero({ competitor }: { competitor: Competitor }) {
    return (
        <section className="bg-gradient-to-br from-sidebar to-sidebar/90 text-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-6xl font-black mb-6">
                        Best {competitor.name} Alternatives in 2026
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                        Comparing MyNextBlog and other top alternatives to {competitor.name}.
                        See features, pricing, and reviews to find the perfect AI writing tool for your needs.
                    </p>
                </div>
            </div>
        </section>
    )
}
