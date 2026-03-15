"use client"

import { Star } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"

const reviews = [
    {
        stars: 5,
        text: "I have tried Jasper, Writesonic, and Copy.ai. MyNextBlog is the first tool where the output doesn't need a full rewrite before I publish. The research step makes all the difference.",
        author: "Alex",
        role: "Niche site builder",
    },
    {
        stars: 5,
        text: "I manage content for 8 Spanish-speaking clients. There is nothing else on the market that writes Spanish this cleanly. Not translated, actually written in Spanish.",
        author: "Elena",
        role: "SEO Agency",
    },
    {
        stars: 5,
        text: "The section regeneration alone is worth it. I regenerate the intro and conclusion until they're exactly right. Takes 2 minutes and 4 credits versus starting the whole post over.",
        author: "David",
        role: "Freelance content writer",
    },
    {
        stars: 5,
        text: "The difference between MyNextBlog and Jasper is night and day. Jasper just makes stuff up. MyNextBlog starts with actual research and it shows in the final output quality.",
        author: "Sarah",
        role: "SaaS Content Manager",
    },
    {
        stars: 5,
        text: "I was skeptical about the lifetime deal, but after generating 20 posts in French and German I'm convinced. This is the only tool that actually writes natively.",
        author: "Mike",
        role: "Multilingual blogger",
    },
    {
        stars: 5,
        text: "17 templates, 6 languages, FLUX images, and Claude Sonnet writing, all in one click. This is the most complete solution by far.",
        author: "Jessica",
        role: "Content agency owner",
    },
    {
        stars: 5,
        text: "The multilingual support is incredible. I publish in Hindi and English simultaneously. The quality in Hindi is better than anything I've seen from other AI tools.",
        author: "Ravi",
        role: "Growth marketer",
    },
    {
        stars: 5,
        text: "Switched from a $200/month Jasper subscription to MyNextBlog's lifetime deal. The one-time pricing model alone is worth it, but the output quality is genuinely better.",
        author: "Ryan",
        role: "Startup founder",
    },
    {
        stars: 5,
        text: "As a solo content creator, having research, writing, and image generation in one pipeline saves me hours every week. The FLUX AI images are publication-ready.",
        author: "Sara",
        role: "Solo content creator",
    }
]

function ReviewCard({ review }: { review: typeof reviews[0] }) {
    return (
        <div className="shrink-0 w-[340px] bg-white border border-black/[0.06] rounded-2xl p-6 snap-center hover:shadow-md transition-all duration-200">
            <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-gold fill-gold" />
                ))}
            </div>

            <p className="text-sm text-ink-soft leading-relaxed mb-5 line-clamp-4">
                &quot;{review.text}&quot;
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-black/[0.04]">
                <div className="w-9 h-9 rounded-full bg-surface-2 flex items-center justify-center text-sm font-bold text-ink-soft">
                    {review.author[0]}
                </div>
                <div>
                    <p className="font-semibold text-sm">{review.author}</p>
                    <p className="text-xs text-ink-muted">{review.role}</p>
                </div>
            </div>
        </div>
    )
}

export function Testimonials() {
    const doubled = [...reviews, ...reviews]
    const prefersReducedMotion = useReducedMotion()

    return (
        <section className="py-20 md:py-28 overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
                <h2 className="font-display font-bold text-3xl md:text-[2.5rem] tracking-tight mb-3">
                    Loved by Creators
                </h2>
                <p className="text-ink-soft text-[15px] max-w-xl mx-auto">
                    Join creators building better content with Claude Sonnet, FLUX AI, and native multilingual support.
                </p>
            </div>

            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent z-10 pointer-events-none" />

                {prefersReducedMotion ? (
                    <div className="flex gap-5 py-2 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-6">
                        {reviews.map((review, i) => (
                            <ReviewCard key={`static-${i}`} review={review} />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        className="flex gap-5 py-2"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            x: {
                                duration: 60,
                                repeat: Infinity,
                                ease: "linear",
                            },
                        }}
                    >
                        {doubled.map((review, i) => (
                            <ReviewCard key={`marquee-${i}`} review={review} />
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    )
}
