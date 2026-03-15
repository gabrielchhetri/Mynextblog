"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"

interface FaqItem {
    q: string
    a: string
}

const faqs: FaqItem[] = [
    {
        q: "What happens when I run out of credits?",
        a: "Your account stays active and all your content is safe. You simply cannot generate new posts until you purchase a credit top-up pack. Top-up packs: 30 credits ($9), 80 credits ($19), 200 credits ($39), or 500 credits ($79). All plans are lifetime deals with one-time credit allocations."
    },
    {
        q: "Can I upgrade or downgrade my plan?",
        a: "Yes! You can purchase a higher tier at any time at its full price. Your existing credits carry over and the new tier's credits are added on top. For example, if you buy Pro ($79) after Starter, your remaining Starter credits plus 500 new Pro credits are combined. You can also purchase credit top-up packs anytime. Refunds follow our 7-day refund policy."
    },
    {
        q: "Are credits charged even if the AI fails mid-generation?",
        a: "No. If any part of the pipeline fails (Claude Haiku research, Claude Sonnet writing, or FLUX image generation), your credits are automatically refunded within 30 seconds. You never pay for failed generations."
    },
    {
        q: "Is the multilingual output actually native, or is it translated?",
        a: "It is native. When you select Spanish, Claude Haiku researches in Spanish, Claude Sonnet writes in Spanish from the first token. The output is generated in your target language throughout the entire pipeline."
    },
    {
        q: "Why is there no free plan?",
        a: "MyNextBlog runs three AI services on every single post. Each generation costs real money in API fees. Instead of a crippled free tier, we offer a $1 trial with 17 credits so you can test the core workflow: AI research, writing, image generation, and publishing. Not satisfied? We refund your dollar within 7 days."
    },
    {
        q: "What is the difference between Starter, Pro, and Agency?",
        a: "Core features are identical across all tiers: same AI models, same 6 languages, same templates, same SEO audit. Differences: Credits (150 vs 500 vs 1,500), Workspaces (2 vs 5 vs 25), Users (1 vs 5 vs 25), Image Quality (FLUX Schnell vs Dev vs Pro), and Pro/Agency get Brand Voice profiles (3 vs 10) and bulk generation (5 vs 25 posts)."
    },
    {
        q: "What CMS platforms does MyNextBlog export to?",
        a: "MyNextBlog exports clean HTML and Markdown to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, LinkedIn, and any other CMS with a rich text editor."
    }
]

function FAQItem({ faq, isOpen, toggle }: { faq: FaqItem, isOpen: boolean, toggle: () => void }) {
    return (
        <div className="border-b border-black/[0.06]">
            <button
                onClick={toggle}
                className="w-full py-5 flex items-center justify-between text-left group"
            >
                <span className="text-[15px] font-semibold tracking-tight group-hover:text-violet transition-colors">{faq.q}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="shrink-0 ml-4"
                >
                    <Plus className="h-4.5 w-4.5 text-ink-muted" />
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
                        <p className="pb-5 text-sm text-ink-soft leading-relaxed max-w-2xl">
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
        <section id="faq" className="py-20 md:py-28">
            <div className="max-w-2xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="font-display font-bold text-3xl md:text-[2.5rem] tracking-tight mb-3">
                        Common questions,
                        <br />direct answers.
                    </h2>
                </div>

                <div>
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
        </section>
    )
}
