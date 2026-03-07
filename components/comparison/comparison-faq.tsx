import { Competitor } from '@/lib/comparison-types'

export function ComparisonFAQ({ competitor }: { competitor: Competitor }) {
    const faqs = [
        {
            question: `Is MyNextBlog better than ${competitor.name}?`,
            answer: `MyNextBlog excels at end-to-end publishing automation while ${competitor.name} focuses on content generation. MyNextBlog is better if you need WordPress integration, content scheduling, and multi-platform publishing.`
        },
        {
            question: `Can I switch from ${competitor.name} to MyNextBlog?`,
            answer: `Yes! MyNextBlog supports importing content and makes it easy to migrate your workflow. You can use both tools simultaneously during the transition.`
        },
        {
            question: `Which is cheaper - MyNextBlog or ${competitor.name}?`,
            answer: `MyNextBlog offers lifetime deals starting at $59, while ${competitor.name} starts at $${competitor.pricing_starts_at || 'N/A'}/month. For long-term use, MyNextBlog's LTD pricing provides better value.`
        }
    ]

    return (
        <section className="py-24">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-4xl font-black text-center mb-16">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-6">
                    {faqs.map((faq, i) => (
                        <details key={i} className="group bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-6">
                            <summary className="font-black text-lg cursor-pointer list-none flex items-center justify-between">
                                {faq.question}
                                <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                            </summary>
                            <p className="mt-4 text-muted-foreground leading-relaxed">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
