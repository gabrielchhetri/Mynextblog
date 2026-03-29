"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, MessageCircleQuestion } from "lucide-react"

interface FaqItem {
    q: string
    a: string
}

const faqs: FaqItem[] = [
    {
        q: "What happens when I run out of credits?",
        a: "Your account stays active and all your content is safe. You simply cannot generate new posts until you purchase a credit top-up pack. Top-up packs: 30 credits ($9), 80 credits ($19), 200 credits ($39), or 500 credits ($79). All plans are lifetime deals with one-time credit allocations.",
    },
    {
        q: "Can I upgrade or downgrade my plan?",
        a: "Yes! You can purchase a higher tier at any time at its full price. Your existing credits carry over and the new tier's credits are added on top. For example, if you buy Pro ($79) after Starter, your remaining Starter credits plus 500 new Pro credits are combined.",
    },
    {
        q: "Are credits charged if the AI fails mid-generation?",
        a: "No. If any part of the pipeline fails (Claude Haiku research, Claude Sonnet writing, or FLUX image generation), your credits are automatically refunded within 30 seconds. You never pay for failed generations.",
    },
    {
        q: "Is the multilingual output actually native?",
        a: "It is native. When you select Spanish, Claude Haiku researches in Spanish, Claude Sonnet writes in Spanish from the first token. The output is generated in your target language throughout the entire pipeline.",
    },
    {
        q: "Why is there no free plan?",
        a: "MyNextBlog runs three AI services on every single post. Each generation costs real money in API fees. Instead of a crippled free tier, we offer a $1 trial with 17 credits so you can test the full workflow. Not satisfied? We refund your dollar within 7 days.",
    },
    {
        q: "What's the difference between Starter, Pro, and Agency?",
        a: "Core features are identical: same AI models, same 6 languages, same templates. Differences: Credits (150 vs 500 vs 1,500), Workspaces (2 vs 5 vs 25), Image Quality (FLUX Schnell vs Dev vs Pro), and Pro/Agency get Brand Voice profiles and bulk generation.",
    },
    {
        q: "What CMS platforms does MyNextBlog export to?",
        a: "MyNextBlog exports clean HTML and Markdown to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, LinkedIn, and any other CMS with a rich text editor.",
    },
]

function FAQItem({ faq, isOpen, toggle }: { faq: FaqItem; isOpen: boolean; toggle: () => void }) {
    return (
        <div className="border-b border-black/[0.05] dark:border-white/[0.06] last:border-b-0">
            <button
                onClick={toggle}
                className="w-full py-5 flex items-start justify-between text-left group gap-4"
            >
                <span className="text-[15px] font-semibold tracking-tight group-hover:text-violet transition-colors leading-snug">
                    {faq.q}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 mt-0.5 w-6 h-6 rounded-lg bg-surface-2 flex items-center justify-center group-hover:bg-violet/8 transition-colors"
                >
                    <Plus className="h-3.5 w-3.5 text-ink-muted group-hover:text-violet transition-colors" />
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
        <section id="faq" className="py-20 md:py-28 bg-[#F4F0FF] dark:bg-[#12101E]">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-16">
                    {/* Left — Headline */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:sticky lg:top-28 lg:self-start"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-violet/8 flex items-center justify-center mb-5">
                            <MessageCircleQuestion className="w-6 h-6 text-violet" />
                        </div>
                        <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mb-4">
                            Common questions,
                            <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet to-indigo">direct answers.</span>
                        </h2>
                        <p className="text-ink-soft text-[15px] leading-relaxed max-w-sm">
                            Everything you need to know about credits, plans, and how the AI pipeline works.
                        </p>
                    </motion.div>

                    {/* Right — Accordion */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-black/[0.06] dark:border-white/[0.08] px-6 sm:px-8 py-2"
                    >
                        {faqs.map((faq, i) => (
                            <FAQItem
                                key={i}
                                faq={faq}
                                isOpen={openIndex === i}
                                toggle={() => setOpenIndex(openIndex === i ? null : i)}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
