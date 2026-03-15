"use client"

import Link from "next/link"
import { Logo } from "@/components/brand/logo"

const footerLinks = {
    Product: [
        { href: "/how-it-works", label: "How It Works" },
        { href: "/features", label: "Features" },
        { href: "/pricing", label: "Pricing" },
        { href: "/faq", label: "FAQ" },
    ],
    Resources: [
        { href: "/contact", label: "Contact" },
    ],
    Legal: [
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
        { href: "/cookies", label: "Cookies" },
    ],
}

export function Footer() {
    return (
        <footer className="px-6 pb-8 pt-4">
            <div className="max-w-5xl mx-auto rounded-3xl bg-[#1B1B21] px-6 pt-14 pb-6 text-white md:px-10 overflow-hidden relative">
                {/* Large brand watermark */}
                <div className="absolute bottom-0 left-0 right-0 text-center pointer-events-none select-none overflow-hidden">
                    <span className="text-[clamp(5rem,14vw,11rem)] font-black tracking-tighter text-white/[0.03] font-display leading-none block -mb-6">
                        MyNextBlog
                    </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 mb-12 relative z-10">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <Logo link color="white" className="mb-4" />
                        <p className="max-w-xs text-sm leading-relaxed text-white/50">
                            AI-powered blog automation. Research, write, and publish — all in one pipeline.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">{category}</h4>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/40 transition-colors hover:text-white"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row relative z-10">
                    <p className="text-xs text-white/35">
                        &copy; {new Date().getFullYear()} MyNextBlog. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-white/30">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                        All systems operational
                    </div>
                </div>
            </div>
        </footer>
    )
}
