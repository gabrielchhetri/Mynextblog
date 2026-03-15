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
                        price={39}
                        comparePrice={97}
                        description="For solo creators & niche site builders."
                        features={[
                            '150 lifetime credits',
                            '~10 full posts with images',
                            'AI images (FLUX Schnell + Ideogram v2)',
                            'All 6 native languages',
                            '2 workspaces, 1 user',
                            'Full SEO audit on every post',
                            'Content repurposing (blog to social)',
                            'Content scheduling',
                            'Email support',
                        ]}
                        href="/dashboard"
                    />

                    <PricingCard
                        badge="Most Popular"
                        name="Pro"
                        price={79}
                        comparePrice={197}
                        description="For professional content sites & teams."
                        features={[
                            '500 lifetime credits',
                            '~35 full posts with images',
                            'Premium AI images (FLUX Dev + Ideogram v2)',
                            'All 6 native languages',
                            '5 workspaces, 5 users',
                            'Full SEO audit on every post',
                            'Brand Voice profiles (3 voices)',
                            'Bulk generation (up to 5 posts)',
                            'Content repurposing (blog to social)',
                            'Content calendar & scheduling',
                            'Advanced analytics',
                            'Team collaboration',
                            'Priority support',
                        ]}
                        href="/dashboard"
                        popular
                    />

                    <PricingCard
                        badge="Limited Spots"
                        name="Agency"
                        price={149}
                        comparePrice={397}
                        description="For agencies & large content operations."
                        features={[
                            '1,500 lifetime credits',
                            '~107 full posts with images',
                            'Premium AI images (FLUX Pro + Ideogram v2)',
                            'All 6 native languages',
                            '25 workspaces, 25 users',
                            'Full SEO audit on every post',
                            '10 Brand Voice profiles',
                            'Bulk generation (up to 25 posts)',
                            'Content repurposing (blog to social)',
                            'White-label options',
                            'API access (beta)',
                            'Dedicated onboarding call',
                            'Priority processing & support',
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
