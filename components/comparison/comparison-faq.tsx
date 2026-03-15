import { Competitor } from '@/lib/comparison-types'
import { ChevronDown } from 'lucide-react'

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
            answer: `MyNextBlog offers lifetime deals starting at $39, while ${competitor.name} starts at $${competitor.pricing_starts_at || 'N/A'}/month. For long-term use, MyNextBlog's LTD pricing provides significantly better value.`
        }
    ]

    return (
        <section className="py-20 md:py-28">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">FAQ</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter font-display">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <details key={i} className="group border border-white/6 bg-white/2 rounded-2xl overflow-hidden">
                            <summary className="font-bold text-sm cursor-pointer p-5 flex items-center justify-between gap-4 hover:bg-white/2 transition-colors">
                                {faq.question}
                                <ChevronDown className="h-4 w-4 text-ink-faint shrink-0 group-open:rotate-180 transition-transform duration-200" />
                            </summary>
                            <div className="px-5 pb-5 -mt-1">
                                <p className="text-sm text-ink-muted leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
