"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"

interface FaqItem {
    q: string
    a: string
}

const faqs = [
    {
        q: "What happens when I run out of credits?",
        a: "Your account stays active and all your content is safe. You simply cannot generate new posts until you purchase a credit top-up pack. Top-up packs: 100 credits for $29 (~7 posts), 250 credits for $49 (~17 posts), or 800 credits for $129 (~57 posts). All plans (Starter, Pro, Agency) are lifetime deals with one-time credit allocations, not monthly refreshes."
    },
    {
        q: "Can I upgrade or downgrade my plan?",
        a: "Yes! You can upgrade from Starter to Pro or Agency at any time by paying the difference. For example, upgrading from Starter ($49) to Pro ($99) costs $50. Downgrading is not available, but you can always purchase credit top-up packs if you need more credits without upgrading your entire tier."
    },
    {
        q: "What are credit top-up packs and how much do they cost?",
        a: "Credit packs are available to all tiers when you run out of lifetime credits. Pricing: 100 credits for $29 (~7 full posts), 250 credits for $49 (~17 posts), or 800 credits for $129 (~57 posts). Packs never expire and can be purchased anytime."
    },
    {
        q: "Are credits charged even if the AI fails mid-generation?",
        a: "No. Credits are deducted at the start of each generation, but if any part of the pipeline fails (Claude Haiku research, Claude Sonnet writing, or FLUX image generation), your credits are automatically refunded within 30 seconds. You never pay for failed generations."
    },
    {
        q: "Is the multilingual output actually native, or is it translated?",
        a: "It is native. When you select Spanish, Claude Haiku researches in Spanish, Claude Sonnet writes in Spanish from the first token. The output is generated in your target language throughout the entire pipeline, not written in English and translated at the end. The difference in quality and naturalness is significant."
    },
    {
        q: "Why is there no free plan?",
        a: "MyNextBlog runs three AI services (Claude Haiku 4.5 for research, Claude Sonnet 4.6 for writing, and FLUX AI for images) on every single post. Each generation costs real money in API fees. Instead of a crippled free tier, we offer a $1 trial with 17 credits and full Pro access to test everything. Not satisfied? We refund your dollar within 7 days, no questions asked."
    },
    {
        q: "What is the difference between Starter, Pro, and Agency beyond credit count?",
        a: "Core features are identical across all tiers: same AI models, same 6 languages, same templates, same SEO audit. Differences: Credits (100 vs 300 vs 1,000), Workspaces (1 vs 3 vs 10), Users (1 vs 3 vs 10), and Image Quality (FLUX Schnell vs Dev vs Pro). Higher tiers get better image models and more collaboration features."
    },
    {
        q: "What is the founder pricing and how long does it last?",
        a: "Founder pricing ($49/$99/$199) is our launch pricing before the AppSumo listing. Once we go public on AppSumo, prices will increase. We'll send a 48-hour notice before founder pricing closes. Current customers are grandfathered at their purchase price forever. Your lifetime deal never changes, even if we raise prices later."
    },
    {
        q: "Will MyNextBlog ever move to monthly subscriptions?",
        a: "Not currently planned. We're committed to the lifetime deal model during and after the AppSumo launch. Any future changes to pricing structure would only affect new customers. Existing lifetime deal holders keep their access and pricing forever."
    },
    {
        q: "What CMS platforms does MyNextBlog export to?",
        a: "MyNextBlog produces clean HTML and Markdown that copies directly into WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, LinkedIn, and any other CMS with a rich text editor. One-click direct publishing integrations for WordPress and Ghost are on the roadmap for Q2 2026."
    }
]

function FAQItem({ faq, isOpen, toggle }: { faq: FaqItem, isOpen: boolean, toggle: () => void }) {
    return (
        <div className="border-b border-border/10">
            <button
                onClick={toggle}
                className="w-full py-6 flex items-center justify-between text-left group hover:bg-white/2 rounded-lg px-2 -mx-2 transition-colors"
            >
                <span className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors">{faq.q}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="shrink-0 ml-4"
                >
                    <Plus className="h-5 w-5 text-muted-foreground" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-muted-foreground leading-relaxed max-w-3xl">
                            {faq.a}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="faq" className="py-24 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    <span className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4 block">FAQ</span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-12">Common questions, <br /><span className="text-muted-foreground/80">direct answers.</span></h2>

                    <div className="divide-y divide-border/10">
                        {faqs.map((faq, i) => (
                            <FAQItem
                                key={i}
                                faq={faq}
                                isOpen={openIndex === i}
                                toggle={() => setOpenIndex(openIndex === i ? null : i)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
