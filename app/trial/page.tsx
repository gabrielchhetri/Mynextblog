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
        <div className="min-h-screen flex flex-col bg-bg">
            <Navbar />

            <main className="flex-1 py-24">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-black mb-4 font-display">
                            Try MyNextBlog for $1
                        </h1>
                        <p className="text-xl text-ink-muted">
                            Test all features risk-free. Upgrade to lifetime access anytime.
                        </p>
                    </div>

                    <div className="bg-surface border-2 border-violet rounded-3xl p-8 mb-8">
                        <div className="text-center mb-8">
                            <div className="text-6xl font-black mb-2">$1</div>
                            <p className="text-ink-muted">One-time payment</p>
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
                            className="block w-full h-14 rounded-xl font-bold text-center leading-14 bg-violet text-white hover:bg-violet/90 transition-all"
                        >
                            Start $1 Trial →
                        </Link>
                    </div>

                    <div className="text-center text-sm text-ink-muted">
                        <p className="mb-4">
                            After your trial, upgrade to lifetime access at launch prices:
                        </p>
                        <div className="flex gap-4 justify-center flex-wrap">
                            <span><span className="line-through text-ink-muted/40">$97</span> Starter: <span className="font-bold text-ink">$39</span></span>
                            <span className="hidden sm:inline">•</span>
                            <span><span className="line-through text-ink-muted/40">$197</span> Pro: <span className="font-bold text-ink">$79</span></span>
                            <span className="hidden sm:inline">•</span>
                            <span><span className="line-through text-ink-muted/40">$397</span> Agency: <span className="font-bold text-ink">$149</span></span>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
