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
        { href: "/blog", label: "Blog" },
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
        <footer className="px-4 sm:px-6 pb-6 sm:pb-8 pt-4 sm:pt-6">
            <div className="max-w-5xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] pt-12 sm:pt-14 pb-6">
                <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8 sm:gap-10 mb-12">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <Logo link className="mb-4" />
                        <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
                            AI-powered blog automation. Research, write, and publish — all in one pipeline.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[0.15em] text-ink-muted">{category}</h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-ink-soft transition-colors hover:text-ink"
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
                <div className="flex flex-col items-center justify-between gap-3 border-t border-black/[0.04] dark:border-white/[0.06] pt-6 sm:flex-row">
                    <p className="text-xs text-ink-faint">
                        &copy; {new Date().getFullYear()} MyNextBlog. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-ink-faint">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-green animate-pulse" />
                        All systems operational
                    </div>
                </div>
            </div>
        </footer>
    )
}
