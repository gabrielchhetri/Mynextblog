import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'
import { Check, Zap, Crown } from 'lucide-react'
import Link from 'next/link'
import { PricingCard } from '@/components/pricing/pricing-card'

export const metadata: Metadata = {
    title: 'Pricing - Lifetime Deals for AI Blog Automation | MyNextBlog',
    description: 'Choose your MyNextBlog plan. Lifetime deals starting at $49. No one-time payment. AI-powered blog generation with multi-platform publishing.',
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

            <div className="min-h-screen flex flex-col bg-background">
                <Navbar />

                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="relative bg-linear-to-br from-sidebar via-sidebar/95 to-sidebar/90 text-white py-32 overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
                            <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal rounded-full blur-3xl"></div>
                        </div>

                        <div className="max-w-7xl mx-auto px-6 relative z-10">
                            <div className="text-center">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                                    <Zap className="h-4 w-4" />
                                    <span className="text-sm font-bold">Lifetime Deals - No Monthly Fees</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                                    Simple, Transparent Pricing
                                </h1>

                                <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                                    Pay once, use forever. All plans include lifetime access with no recurring fees.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Pricing Cards */}
                    <section className="py-24 bg-background">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="grid md:grid-cols-3 gap-8">
                                <PricingCard
                                    badge="LTD Launch"
                                    name="Starter"
                                    price={59}
                                    description="For the solo niche site builder."
                                    features={[
                                        '100 lifetime credits included',
                                        '~7 full posts with images',
                                        'All 6 languages included',
                                        '1 workspace, 1 user',
                                        'Full SEO audit on every post',
                                        'Section-level regeneration',
                                        'Credit transaction history',
                                        'Top-up packs available',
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
                                        '~23 full posts with images',
                                        'All 6 languages included',
                                        '3 workspaces, 3 users',
                                        'Full SEO audit on every post',
                                        'Section-level regeneration',
                                        'Credit transaction history',
                                        'Top-up packs available',
                                    ]}
                                    href="/dashboard"
                                    popular
                                />

                                <PricingCard
                                    badge="Limited Spots"
                                    name="Agency"
                                    price={149}
                                    description="For agencies managing client sites."
                                    features={[
                                        '1,000 lifetime credits included',
                                        '~77 full posts every month',
                                        'All 6 languages included',
                                        '10 workspaces, 10 users',
                                        'Full SEO audit on every post',
                                        'Priority support',
                                        'Top-up packs available',
                                        'No rollover on monthly credits',
                                    ]}
                                    href="/dashboard"
                                />
                            </div>

                            {/* Guarantee Badge */}
                            <div className="mt-16 text-center">
                                <div className="inline-flex items-center gap-4 px-8 py-4 bg-teal/5 border border-teal/20 rounded-2xl">
                                    <div className="h-12 w-12 rounded-full bg-teal/10 flex items-center justify-center">
                                        <Check className="h-6 w-6 text-teal" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold">7-Day Money-Back Guarantee</div>
                                        <div className="text-sm text-muted-foreground">Not satisfied? Get a full refund, no questions asked.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="py-24 bg-white/2">
                        <div className="max-w-4xl mx-auto px-6">
                            <h2 className="text-4xl font-black text-center mb-16">
                                Pricing FAQs
                            </h2>

                            <div className="space-y-6">
                                {[
                                    {
                                        q: "What's a credit?",
                                        a: "One credit = one AI-generated blog post (1000-1500 words) with an image and SEO optimization."
                                    },
                                    {
                                        q: "Do credits refresh monthly?",
                                        a: "No, all credits are lifetime and never expire. Once you use them up, you can purchase additional credit top-up packs. This is a one-time payment, not a subscription."
                                    },
                                    {
                                        q: "Can I upgrade later?",
                                        a: "Absolutely! You can upgrade to a higher tier anytime. We'll credit your previous purchase."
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
                                    <div key={i} className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-6">
                                        <h3 className="text-lg font-black mb-3">{faq.q}</h3>
                                        <p className="text-muted-foreground">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-24 bg-linear-to-br from-primary/5 to-teal/5">
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <h2 className="text-4xl md:text-5xl font-black mb-6">
                                Ready to Automate Your Blog?
                            </h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Join thousands of bloggers saving 10+ hours per week with AI automation.
                            </p>
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center justify-center h-14 px-8 font-bold rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors"
                            >
                                Start Your Free Trial →
                            </Link>
                            <p className="text-sm text-muted-foreground mt-4">
                                No credit card required • 7-day free trial • Cancel anytime
                            </p>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    )
}
