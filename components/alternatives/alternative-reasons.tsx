import { Competitor } from '@/lib/comparison-types'
import { Zap, DollarSign, Globe, Users } from 'lucide-react'

export function AlternativeReasons({ competitor }: { competitor: Competitor }) {
    const reasons = [
        {
            icon: Zap,
            title: 'End-to-End Automation',
            description: `Unlike ${competitor.name}, MyNextBlog handles everything from research to publishing in one workflow.`
        },
        {
            icon: Globe,
            title: 'Multi-Platform Publishing',
            description: `Publish directly to WordPress, Ghost, Medium, and more - not just content generation.`
        },
        {
            icon: DollarSign,
            title: 'Better Pricing Model',
            description: `Lifetime deals starting at $59 vs ${competitor.name}'s monthly subscriptions at $${competitor.pricing_starts_at || 'N/A'}/mo.`
        },
        {
            icon: Users,
            title: 'Team Collaboration',
            description: `Built-in workspace management and approval workflows for content teams.`
        }
    ]

    return (
        <section className="py-24 bg-bg">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-black text-center mb-4">
                    Why Consider {competitor.name} Alternatives?
                </h2>
                <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
                    While {competitor.name} is a solid tool, it may not be the perfect fit for everyone.
                    Here&apos;s why users look for alternatives:
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {reasons.map((reason, i) => (
                        <div key={i} className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8 hover:border-primary/30 transition-all">
                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                                <reason.icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-black mb-3">{reason.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
