import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'
import { Check, Zap, Crown } from 'lucide-react'
import Link from 'next/link'
import { PricingCard } from '@/components/pricing/pricing-card'

export const metadata: Metadata = {
    title: 'Pricing - Lifetime Deals for AI Blog Automation | MyNextBlog',
    description: 'Choose your MyNextBlog plan. Lifetime deals starting at $39. One-time payment. AI-powered blog generation with multi-platform publishing.',
    alternates: {
        canonical: 'https://mynextblog.com/pricing',
    },
}

export default function PricingPage() {

    return (
        <>
            {/* Pricing Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "WebPage",
                "name": "Pricing",
                "description": "MyNextBlog pricing plans with lifetime deals",
                "url": "https://mynextblog.com/pricing"
            }} />

            <div className="min-h-screen flex flex-col bg-transparent">
                <Navbar />

                <main className="flex-1 px-6 pb-8 pt-28 md:pt-32">
                    {/* Hero Section */}
                    <section className="page-shell relative overflow-hidden px-6 py-20 md:px-12 md:py-24">
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-20 left-10 w-72 h-72 bg-violet rounded-full blur-3xl"></div>
                            <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl"></div>
                        </div>

                        <div className="relative z-10 max-w-7xl mx-auto">
                            <div className="text-center">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 backdrop-blur-sm">
                                    <Zap className="h-4 w-4" />
                                    <span className="text-sm font-bold">Lifetime Deals - No Monthly Fees</span>
                                </div>

                                <h1 className="mb-6 text-5xl font-black leading-tight text-ink md:text-7xl">
                                    Simple, Transparent Pricing
                                </h1>

                                <p className="mx-auto max-w-3xl text-xl leading-relaxed text-ink-soft md:text-2xl">
                                    Pay once, use forever. All plans include lifetime access with no recurring fees.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Pricing Cards */}
                    <section className="py-12 md:py-16">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="grid md:grid-cols-3 gap-8">
                                <PricingCard
                                    badge="LTD Launch"
                                    name="Starter"
                                    price={39}
                                    comparePrice={97}
                                    description="For solo creators & niche site builders."
                                    features={[
                                        '150 lifetime credits included',
                                        '~10 full posts with images',
                                        'AI images (FLUX Schnell + Ideogram v2)',
                                        'All 6 native languages',
                                        '2 workspaces, 1 user',
                                        'Full SEO audit on every post',
                                        'Content repurposing (blog to social)',
                                        'Content scheduling',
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
                                        '500 lifetime credits included',
                                        '~35 full posts with images',
                                        'Premium AI images (FLUX Dev + Ideogram v2)',
                                        'All 6 native languages',
                                        '5 workspaces, 5 users',
                                        'Brand Voice profiles (3 voices)',
                                        'Bulk generation (up to 5 posts)',
                                        'Content repurposing (blog to social)',
                                        'Advanced analytics & calendar',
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
                                        '1,500 lifetime credits included',
                                        '~107 full posts with images',
                                        'Premium AI images (FLUX Pro + Ideogram v2)',
                                        'All 6 native languages',
                                        '25 workspaces, 25 users',
                                        '10 Brand Voice profiles',
                                        'Bulk generation (up to 25 posts)',
                                        'White-label + API access (beta)',
                                        'Dedicated onboarding call',
                                        'Priority processing & support',
                                    ]}
                                    href="/dashboard"
                                />
                            </div>

                            {/* Guarantee Badge */}
                            <div className="mt-16 text-center">
                                <div className="inline-flex items-center gap-4 rounded-3xl border border-teal/20 bg-teal/5 px-8 py-4 shadow-sm">
                                    <div className="h-12 w-12 rounded-full bg-teal/10 flex items-center justify-center">
                                        <Check className="h-6 w-6 text-teal" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold">7-Day Money-Back Guarantee</div>
                                        <div className="text-sm text-ink-soft">Not satisfied? Get a full refund, no questions asked.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="py-12 md:py-16">
                        <div className="max-w-4xl mx-auto px-6">
                            <h2 className="mb-16 text-center text-4xl font-black text-ink">
                                Pricing FAQs
                            </h2>

                            <div className="space-y-6">
                                {[
                                    {
                                        q: "What's a credit?",
                                        a: "Credits are consumed per AI action: research (2), writing (8), image generation (3), and SEO optimization (1). A full blog post with 1 image costs 14 credits. For example, 150 Starter credits = ~10 full posts."
                                    },
                                    {
                                        q: "Do credits refresh monthly?",
                                        a: "No, all credits are lifetime and never expire. Once you use them up, you can purchase additional credit top-up packs. This is a one-time payment, not a subscription."
                                    },
                                    {
                                        q: "Can I upgrade later?",
                                        a: "Absolutely! You can purchase a higher tier at any time at its full price. Your existing credits carry over and the new tier's credits are added on top. For example, if you have 50 Starter credits left and buy Pro, you'll have 50 + 500 = 550 credits."
                                    },
                                    {
                                        q: "What if I need more credits?",
                                        a: "You can purchase additional credit packs: 30 credits ($9), 80 credits ($19), 200 credits ($39), or 500 credits ($79)."
                                    },
                                    {
                                        q: "Do you offer refunds?",
                                        a: "Yes! 7-day money-back guarantee, no questions asked. We're confident you'll love MyNextBlog."
                                    }
                                ].map((faq, i) => (
                                    <div key={i} className="panel-soft p-6">
                                        <h3 className="text-lg font-black mb-3">{faq.q}</h3>
                                        <p className="text-ink-soft">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-12 md:py-16">
                        <div className="panel-soft max-w-4xl mx-auto px-6 py-16 text-center md:px-10">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">
                                Ready to Automate Your Blog?
                            </h2>
                            <p className="text-xl text-ink-soft mb-8">
                                Join thousands of bloggers saving 10+ hours per week with AI automation.
                            </p>
                            <Link
                                href="/dashboard"
                                className="inline-flex h-14 items-center justify-center rounded-full bg-ink px-8 font-bold text-white transition-colors hover:bg-ink/90 dark-btn"
                            >
                                Start Your $1 Trial →
                            </Link>
                            <p className="text-sm text-ink-soft mt-4">
                                $1 for 7 days of Pro access • 17 credits included • 7-day money-back guarantee
                            </p>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    )
}
