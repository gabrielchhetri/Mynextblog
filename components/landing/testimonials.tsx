"use client"

import { Star } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

const reviews = [
    {
        stars: 5,
        text: "I have tried Jasper, Writesonic, and Copy.ai. MyNextBlog is the first tool where the output doesn't need a full rewrite before I publish. The research step makes all the difference.",
        author: "Alex",
        role: "Niche site builder",
        image: "/images/testimonials/alex.png",
    },
    {
        stars: 5,
        text: "I manage content for 8 Spanish-speaking clients. There is nothing else on the market that writes Spanish this cleanly. Not translated, actually written in Spanish. Agency plan paid for itself in the first week.",
        author: "Elena",
        role: "SEO Agency",
        image: "/images/testimonials/elena.png",
    },
    {
        stars: 5,
        text: "The section regeneration alone is worth it. I regenerate the intro and conclusion until they're exactly right. Takes 2 minutes and 4 credits versus starting the whole post over.",
        author: "David",
        role: "Freelance content writer",
        image: "/images/testimonials/david.png",
    },
    {
        stars: 5,
        text: "The difference between MyNextBlog and Jasper is night and day. Jasper just... makes stuff up. MyNextBlog starts with actual research and it shows in the final output quality.",
        author: "Sarah",
        role: "SaaS Content Manager",
        image: "/images/testimonials/sarah.png",
    },
    {
        stars: 5,
        text: "I was skeptical about the lifetime deal, but after generating 20 posts in French and German I'm convinced. This is the only tool that actually writes natively instead of translating English.",
        author: "Mike",
        role: "Multilingual blogger",
        image: "/images/testimonials/mike.png",
    },
    {
        stars: 5,
        text: "17 templates, 6 languages, FLUX images, and Claude Sonnet writing, all in one click. I've tried every AI writing tool on the market. This is the most complete solution by far.",
        author: "Jessica",
        role: "Content agency owner",
        image: "/images/testimonials/jessica.png",
    },
    {
        stars: 5,
        text: "The multilingual support is incredible. I publish in Hindi and English simultaneously. The quality in Hindi is better than anything I've seen from other AI tools.",
        author: "Ravi",
        role: "Growth marketer",
        image: "/images/testimonials/ravi.png",
    },
    {
        stars: 5,
        text: "Switched from a $200/month Jasper subscription to MyNextBlog's lifetime deal. The one-time pricing model alone is worth it, but the output quality with Claude Sonnet is genuinely better.",
        author: "Ryan",
        role: "Startup founder",
        image: "/images/testimonials/ryan.png",
    },
    {
        stars: 5,
        text: "As a solo content creator, having research, writing, and image generation in one pipeline saves me hours every week. The FLUX AI images are publication-ready straight out of the tool.",
        author: "Sara",
        role: "Solo content creator",
        image: "/images/testimonials/sara.png",
    }
]

function ReviewCard({ review }: { review: typeof reviews[0] }) {
    return (
        <div className="shrink-0 w-100 bg-white/3 backdrop-blur-xl border border-white/6 rounded-2xl p-8 snap-center hover:border-primary/20 hover:shadow-[0_0_30px_-8px] hover:shadow-primary/10 transition-all duration-300">
            {/* Stars */}
            <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-primary fill-primary" />
                ))}
            </div>

            {/* Quote */}
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-5">
                &quot;{review.text}&quot;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-primary/10">
                    {review.image ? (
                        <Image
                            src={review.image}
                            alt={review.author}
                            fill
                            className="object-cover"
                            sizes="40px"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-sm font-bold text-primary">
                            {review.author[0]}
                        </div>
                    )}
                </div>
                <div>
                    <p className="font-bold text-sm">{review.author}</p>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
            </div>
        </div>
    )
}

export function Testimonials() {
    const doubled = [...reviews, ...reviews]

    return (
        <section id="testimonials" className="py-24 md:py-32 overflow-hidden">
            {/* Section Header */}
            <div className="container mx-auto px-6 mb-12 text-center">
                <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">
                    Testimonials
                </span>
                <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                    Loved by Creators
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Join creators building better content with Claude Sonnet, FLUX AI, and native multilingual support.
                </p>
            </div>

            {/* Marquee Scroll */}
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

                <motion.div
                    className="flex gap-6 py-4"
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
                        <ReviewCard key={i} review={review} />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
