"use client"

import Link from "next/link"
import { Logo } from "@/components/brand/logo"

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/4 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center">
                    <Logo className="mb-8" />

                    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                        <Link href="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link>
                        <Link href="/features" className="hover:text-primary transition-colors">Features</Link>
                        <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
                        <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
                        <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
                        <Link href="/changelog" className="hover:text-primary transition-colors">Changelog</Link>
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
                        <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                    </nav>

                    <div className="pt-8 border-t border-border/10 w-full text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
                        &copy; 2025 MyNextBlog. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    )
}
