import { Competitor } from '@/lib/comparison-types'

export function ComparisonVerdict({ competitor }: { competitor: Competitor }) {
    return (
        <section className="py-24 bg-white/2">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-4xl font-black mb-8">Our Verdict</h2>

                <div className="prose prose-lg max-w-none">
                    <p className="text-lg leading-relaxed mb-6">
                        Both MyNextBlog and {competitor.name} are excellent AI writing tools, but they serve different needs.
                    </p>

                    <div className="bg-white/3 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 mb-6">
                        <h3 className="text-2xl font-black text-primary mb-4">Choose MyNextBlog if:</h3>
                        <ul className="space-y-2">
                            <li>You want end-to-end automation from research to publishing</li>
                            <li>You need native WordPress, Ghost, or Medium integration</li>
                            <li>Content scheduling and calendar management are important</li>
                            <li>You prefer a lifetime deal over monthly subscriptions</li>
                        </ul>
                    </div>

                    <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8">
                        <h3 className="text-2xl font-black mb-4">Choose {competitor.name} if:</h3>
                        <ul className="space-y-2">
                            {competitor.best_for && <li>{competitor.best_for}</li>}
                            <li>You already have an established content workflow</li>
                            <li>You only need AI writing without publishing automation</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
