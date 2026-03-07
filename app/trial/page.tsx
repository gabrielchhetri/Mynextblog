import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { Check } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
    title: '$1 Trial - Try MyNextBlog Risk-Free',
    description: 'Test MyNextBlog for just $1. Get 17 credits to try Claude Sonnet 4.6, FLUX AI images, and multi-platform publishing.',
}

export default function TrialPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 py-24">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-black mb-4">
                            Try MyNextBlog for $1
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            Test all features risk-free. Upgrade to lifetime access anytime.
                        </p>
                    </div>

                    <div className="bg-white/3 backdrop-blur-xl border-2 border-primary rounded-3xl p-8 mb-8">
                        <div className="text-center mb-8">
                            <div className="text-6xl font-black mb-2">$1</div>
                            <p className="text-muted-foreground">One-time payment</p>
                        </div>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>17 trial credits (1 full post with image)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>Full access to Claude Sonnet 4.6</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>FLUX AI image generation</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>Export to all 8 platforms</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>7-day money-back guarantee</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-teal shrink-0 mt-0.5" />
                                <span>Upgrade to lifetime deal anytime</span>
                            </li>
                        </ul>

                        <Link
                            href="/signup?plan=trial"
                            className="block w-full h-14 rounded-xl font-bold text-center leading-[3.5rem] bg-primary text-white hover:bg-primary/90 transition-all"
                        >
                            Start $1 Trial →
                        </Link>
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                        <p className="mb-4">
                            After your trial, upgrade to lifetime access:
                        </p>
                        <div className="flex gap-4 justify-center">
                            <span>Starter: $49</span>
                            <span>•</span>
                            <span>Pro: $99</span>
                            <span>•</span>
                            <span>Agency: $199</span>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
