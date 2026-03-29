"use client"

import { motion } from "framer-motion"

const platforms = [
    {
        name: "WordPress",
        color: "#21759B",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.508 14.856L6.58 7.632A8.07 8.07 0 0 1 12 4.07c1.657 0 3.19.5 4.473 1.355l-.34.605C15.6 5.193 14.3 4.93 13.36 4.93c-1.884 0-2.23 1.424-2.23 1.424L8.4 16.856h2.092zM12 20.06a8.004 8.004 0 0 1-2.592-.432l2.752-7.996 2.82 7.728a.763.763 0 0 0 .058.108A8.023 8.023 0 0 1 12 20.06zm7.93-8.06c0 1.49-.406 3.042-1.632 5.052l-2.008-5.976c.75-.04 1.426-.116 1.426-.116.672-.08.594-.928-.076-.896 0 0-2.02.158-3.324.158-1.224 0-3.284-.158-3.284-.158-.67-.032-.75.856-.076.896 0 0 .634.068 1.306.1l1.94 5.316-2.724 8.168C7.472 19.388 4.07 16.064 4.07 12c0-1.308.316-2.544.872-3.636-.032.588-.036 1.242.132 1.87l3.004 8.222A8.003 8.003 0 0 0 19.93 12z" />
            </svg>
        ),
    },
    {
        name: "Ghost",
        color: "#15171A",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2a8.5 8.5 0 0 0-8.5 8.5v9.093c0 1.476 1.78 2.218 2.83 1.178a1.592 1.592 0 0 1 2.24-.002 1.592 1.592 0 0 0 2.248.002 1.592 1.592 0 0 1 2.248-.002 1.592 1.592 0 0 0 2.248.002 1.592 1.592 0 0 1 2.24.002c1.05 1.04 2.83.298 2.83-1.178V10.5A8.5 8.5 0 0 0 12 2zm-2.5 10a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
            </svg>
        ),
    },
    {
        name: "Medium",
        color: "#000000",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
            </svg>
        ),
    },
    {
        name: "Webflow",
        color: "#4353FF",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.802 8.56s-1.946 5.99-2.157 6.639c-.05-.39-1.058-6.64-1.058-6.64a3.636 3.636 0 0 0-3.55-2.608s1.932 5.96 2.15 6.64c-.558-.57-3.664-6.64-3.664-6.64A3.636 3.636 0 0 0 5.97 3.92L9.554 15.3a3.636 3.636 0 0 0 3.533 2.624s-.68-2.092-.697-2.157c.573.578 3.636 6.31 3.636 6.31a3.636 3.636 0 0 0 3.563-2.782l2.39-10.07a.13.13 0 0 0-.128-.163h-3.049a.13.13 0 0 0-.128.098l-.872 3.4z" />
            </svg>
        ),
    },
    {
        name: "Hashnode",
        color: "#2962FF",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M2.801 8.383a4.256 4.256 0 0 0 0 7.234l5.582 5.582a4.256 4.256 0 0 0 7.234 0l5.582-5.582a4.256 4.256 0 0 0 0-7.234L15.617 2.8a4.256 4.256 0 0 0-7.234 0L2.801 8.383zm6.457 6.457a3.6 3.6 0 1 1 5.09-5.09 3.6 3.6 0 0 1-5.09 5.09z" />
            </svg>
        ),
    },
    {
        name: "Substack",
        color: "#FF6719",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24l9.54-5.56L20.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
            </svg>
        ),
    },
    {
        name: "Dev.to",
        color: "#0A0A0A",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.83-.23.18-.16.27-.45.27-.87v-2.16c0-.42-.09-.71-.27-.87zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H3.9V8.24h2.13c1.47 0 2.09.19 2.53.77.44.58.42 1.33.42 3.11 0 1.77.02 2.6-.42 3.18zm5.38-4.78c0 .8-.62 1.42-1.38 1.42h-.92v2.06h-1.6V8.24h2.52c.76 0 1.38.62 1.38 1.42v.86zm5.98 4.44c-.36.93-1.28 1.26-2.1.9-.82-.37-1.26-1.2-.9-2.1l1.56-3.36c.36-.93 1.28-1.26 2.1-.9.82.37 1.26 1.2.9 2.1l-1.56 3.36z" />
            </svg>
        ),
    },
    {
        name: "LinkedIn",
        color: "#0A66C2",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
]

export function Logos() {
    const scrolling = [...platforms, ...platforms, ...platforms, ...platforms]

    return (
        <section className="py-10 sm:py-14 bg-bg overflow-hidden">
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center text-[11px] font-bold text-ink-muted uppercase tracking-[0.2em] mb-8 px-6"
            >
                Publish directly to 8+ platforms
            </motion.p>

            <div className="relative flex overflow-x-hidden">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-10 sm:gap-14 px-8">
                    {scrolling.map((platform, i) => (
                        <div key={i} className="flex items-center gap-3 cursor-default group">
                            <div
                                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                                style={{ backgroundColor: `${platform.color}12`, color: platform.color }}
                            >
                                {platform.icon}
                            </div>
                            <span className="font-semibold text-sm tracking-tight text-ink-soft group-hover:text-ink transition-colors duration-300">
                                {platform.name}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-10 sm:gap-14 px-8">
                    {scrolling.map((platform, i) => (
                        <div key={`${i}-2`} className="flex items-center gap-3 cursor-default group">
                            <div
                                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md"
                                style={{ backgroundColor: `${platform.color}12`, color: platform.color }}
                            >
                                {platform.icon}
                            </div>
                            <span className="font-semibold text-sm tracking-tight text-ink-soft group-hover:text-ink transition-colors duration-300">
                                {platform.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Fade edges */}
                <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[var(--bg)] to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[var(--bg)] to-transparent z-10" />
            </div>
        </section>
    )
}
