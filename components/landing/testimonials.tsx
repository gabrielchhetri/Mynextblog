"use client"

import { Star } from "lucide-react"
import { motion } from "framer-motion"

const reviews = [
    {
        stars: 5,
        text: "I have tried Jasper, Writesonic, and Copy.ai. MyNextBlog is the first tool where the output doesn't need a full rewrite before I publish. The research step makes all the difference.",
        author: "Alex",
        role: "Niche site builder",
        gradient: "from-violet to-indigo",
    },
    {
        stars: 5,
        text: "I manage content for 8 Spanish-speaking clients. There is nothing else on the market that writes Spanish this cleanly. Not translated, actually written in Spanish.",
        author: "Elena",
        role: "SEO Agency",
        gradient: "from-teal to-emerald-400",
    },
    {
        stars: 5,
        text: "The section regeneration alone is worth it. I regenerate the intro and conclusion until they're exactly right. Takes 2 minutes and 4 credits versus starting the whole post over.",
        author: "David",
        role: "Freelance content writer",
        gradient: "from-amber-400 to-orange-400",
    },
    {
        stars: 5,
        text: "The difference between MyNextBlog and Jasper is night and day. Jasper just makes stuff up. MyNextBlog starts with actual research and it shows in the final output quality.",
        author: "Sarah",
        role: "SaaS Content Manager",
        gradient: "from-sky-400 to-blue-500",
    },
    {
        stars: 5,
        text: "I was skeptical about the lifetime deal, but after generating 20 posts in French and German I'm convinced. This is the only tool that actually writes natively.",
        author: "Mike",
        role: "Multilingual blogger",
        gradient: "from-indigo to-purple-500",
    },
    {
        stars: 5,
        text: "17 templates, 6 languages, FLUX images, and Claude Sonnet writing, all in one click. This is the most complete solution by far.",
        author: "Jessica",
        role: "Content agency owner",
        gradient: "from-rose-400 to-pink-500",
    },
    {
        stars: 5,
        text: "The multilingual support is incredible. I publish in Hindi and English simultaneously. The quality in Hindi is better than anything I've seen from other AI tools.",
        author: "Ravi",
        role: "Growth marketer",
        gradient: "from-emerald-400 to-teal",
    },
    {
        stars: 5,
        text: "Switched from a $200/month Jasper subscription to MyNextBlog's lifetime deal. The one-time pricing model alone is worth it, but the output quality is genuinely better.",
        author: "Ryan",
        role: "Startup founder",
        gradient: "from-fuchsia-400 to-violet",
    },
    {
        stars: 5,
        text: "As a solo content creator, having research, writing, and image generation in one pipeline saves me hours every week. The FLUX AI images are publication-ready.",
        author: "Sara",
        role: "Solo content creator",
        gradient: "from-cyan-400 to-sky-500",
    },
]

const col1 = [reviews[0], reviews[3], reviews[6]]
const col2 = [reviews[1], reviews[4], reviews[7]]
const col3 = [reviews[2], reviews[5], reviews[8]]

function ReviewCard({ review, delay = 0 }: { review: typeof reviews[0]; delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white dark:bg-[#1A1A2E] border border-black/[0.06] dark:border-white/[0.08] rounded-2xl p-6 hover:shadow-xl hover:shadow-black/[0.04] dark:hover:shadow-white/[0.02] hover:-translate-y-0.5 transition-all duration-300"
        >
            <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gold fill-gold" />
                ))}
            </div>

            <p className="text-[15px] text-ink-soft leading-relaxed mb-6">
                &quot;{review.text}&quot;
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-black/[0.04] dark:border-white/[0.06]">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.gradient} flex items-center justify-center text-sm font-bold text-white shadow-sm`}>
                    {review.author[0]}
                </div>
                <div>
                    <p className="font-semibold text-sm">{review.author}</p>
                    <p className="text-xs text-ink-muted">{review.role}</p>
                </div>
            </div>
        </motion.div>
    )
}

export function Testimonials() {
    return (
        <section className="py-20 md:py-28 bg-bg relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-violet/[0.02] rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight mb-4">
                        Loved by{" "}
                        <span className="italic text-violet">creators</span>
                    </h2>
                    <p className="text-ink-muted text-[15px] sm:text-base max-w-xl mx-auto leading-relaxed">
                        See why creators choose Claude Sonnet, FLUX AI, and native multilingual support for their content.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    <div className="space-y-4 sm:space-y-5">
                        {col1.map((review, i) => (
                            <ReviewCard key={review.author} review={review} delay={i * 0.05} />
                        ))}
                    </div>

                    <div className="space-y-4 sm:space-y-5 sm:pt-8">
                        {col2.map((review, i) => (
                            <ReviewCard key={review.author} review={review} delay={i * 0.05 + 0.05} />
                        ))}
                    </div>

                    <div className="space-y-4 sm:space-y-5 hidden lg:block">
                        {col3.map((review, i) => (
                            <ReviewCard key={review.author} review={review} delay={i * 0.05 + 0.1} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
