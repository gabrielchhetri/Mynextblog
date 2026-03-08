import { Check } from "lucide-react"
import { PricingCard } from "@/components/pricing/pricing-card"

export function Pricing() {
    return (
        <section id="pricing" className="py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-14">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet/60 mb-3 block">Pricing</span>
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter font-display">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-base text-ink-soft">
                        Pay once, use forever. All plans include lifetime access.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <PricingCard
                        badge="LTD Launch"
                        name="Starter"
                        price={49}
                        description="For the solo niche site builder."
                        features={[
                            '100 lifetime credits included',
                            '~7 full posts with images',
                            'AI images (FLUX Schnell)',
                            'All 6 languages included',
                            '1 workspace, 1 user',
                            'Full SEO audit on every post',
                            'Content scheduling',
                            'Email support',
                        ]}
                        href="/dashboard"
                    />

                    <PricingCard
                        badge="Most Popular"
                        name="Pro"
                        price={99}
                        description="For professional content sites."
                        features={[
                            '300 lifetime credits included',
                            '~21 full posts with images',
                            'Premium AI images (FLUX Dev)',
                            'All 6 languages included',
                            '3 workspaces, 3 users',
                            'Full SEO audit on every post',
                            'Priority support',
                            'Advanced analytics',
                            'Team collaboration',
                            'Custom templates',
                        ]}
                        href="/dashboard"
                        popular
                    />

                    <PricingCard
                        badge="Limited Spots"
                        name="Agency"
                        price={199}
                        description="For agencies managing client sites."
                        features={[
                            '1,000 lifetime credits included',
                            '~71 full posts with images',
                            'Premium AI images (FLUX Pro)',
                            'All 6 languages included',
                            '10 workspaces, 10 users',
                            'Full SEO audit on every post',
                            'Priority support',
                            'White-label options',
                            'Custom integrations',
                            'Priority processing',
                        ]}
                        href="/dashboard"
                    />
                </div>

                {/* Guarantee */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-4 px-8 py-4 bg-teal/5 border border-teal/20 rounded-2xl backdrop-blur-sm">
                        <div className="h-12 w-12 rounded-full bg-teal/10 flex items-center justify-center">
                            <Check className="h-6 w-6 text-teal" />
                        </div>
                        <div className="text-left">
                            <div className="font-bold">7-Day Money-Back Guarantee</div>
                            <div className="text-sm text-ink-muted">Not satisfied? Get a full refund, no questions asked.</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
