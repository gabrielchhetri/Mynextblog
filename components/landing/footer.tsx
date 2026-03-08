"use client"

import Link from "next/link"
import { Logo } from "@/components/brand/logo"

const footerLinks = {
    Product: [
        { href: "/how-it-works", label: "How It Works" },
        { href: "/features", label: "Features" },
        { href: "/pricing", label: "Pricing" },
        { href: "/changelog", label: "Changelog" },
        { href: "/docs", label: "Docs" },
    ],
    Resources: [
        { href: "/blog", label: "Blog" },
        { href: "/faq", label: "FAQ" },
        { href: "/tools/headline-generator", label: "Headline Generator" },
        { href: "/about", label: "About" },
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
        <footer className="border-t border-white/6 bg-[#0A0A12]">
            <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <Logo link className="mb-5" />
                        <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
                            AI-powered blog automation. Research, write, and publish — all in one pipeline.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-ink-soft mb-4">{category}</h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-ink-muted hover:text-ink transition-colors"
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
                <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-ink-muted">
                        &copy; {new Date().getFullYear()} MyNextBlog. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1 text-xs text-ink-faint">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                        All systems operational
                    </div>
                </div>
            </div>
        </footer>
    )
}
