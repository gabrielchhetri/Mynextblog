import { Competitor } from '@/lib/comparison-types'
import { Zap, DollarSign, Globe, Users } from 'lucide-react'

export function AlternativeReasons({ competitor }: { competitor: Competitor }) {
    const reasons = [
        {
            icon: Zap,
            title: 'End-to-End Automation',
            description: `Unlike ${competitor.name}, MyNextBlog handles everything from research to publishing in one workflow.`,
            accent: 'text-gold',
            iconBg: 'bg-gold/10 border-gold/15',
        },
        {
            icon: Globe,
            title: 'Multi-Platform Publishing',
            description: `Publish directly to WordPress, Ghost, Medium, and more — not just content generation.`,
            accent: 'text-teal',
            iconBg: 'bg-teal/10 border-teal/15',
        },
        {
            icon: DollarSign,
            title: 'Better Pricing Model',
            description: `Lifetime deals starting at $39 vs ${competitor.name}'s monthly subscriptions at $${competitor.pricing_starts_at || 'N/A'}/mo.`,
            accent: 'text-green',
            iconBg: 'bg-green/10 border-green/15',
        },
        {
            icon: Users,
            title: 'Team Collaboration',
            description: `Built-in workspace management and approval workflows for content teams.`,
            accent: 'text-violet',
            iconBg: 'bg-violet/10 border-violet/15',
        }
    ]

    return (
        <section className="py-20 md:py-28">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Why Switch</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-5 leading-tight font-display">
                        Why Consider {competitor.name}{" "}
                        <span className="text-ink-muted">Alternatives?</span>
                    </h2>
                    <p className="text-lg text-ink-soft leading-relaxed max-w-2xl mx-auto">
                        While {competitor.name} is a solid tool, it may not be the perfect fit for everyone.
                        Here&apos;s why users look for alternatives:
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                    {reasons.map((reason, i) => (
                        <div key={i} className="border border-white/6 bg-white/2 rounded-2xl p-7 hover:border-violet/20 transition-colors">
                            <div className={`h-10 w-10 rounded-lg border ${reason.iconBg} flex items-center justify-center mb-5`}>
                                <reason.icon className={`h-5 w-5 ${reason.accent}`} />
                            </div>
                            <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                            <p className="text-sm text-ink-muted leading-relaxed">{reason.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
