"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        checkUser()
    }, [supabase])

    const navLinks = [
        { href: "/how-it-works", label: "How It Works" },
        { href: "/features", label: "Features" },
        { href: "/pricing", label: "Pricing" },
        { href: "/faq", label: "FAQ" },
        { href: "/blog", label: "Blog" },
        { href: "/about", label: "About" },
    ]

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
                : "bg-background/80 backdrop-blur-sm"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="h-9 w-9 rounded-lg bg-linear-to-br from-primary to-red-600 flex items-center justify-center shadow-lg">
                            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <span className="font-black text-xl tracking-tight">
                            <span className="text-foreground">Auto</span>
                            <span className="text-primary">Blogger</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden lg:block">
                        {user ? (
                            <Button
                                onClick={() => router.push("/dashboard")}
                                size="lg"
                                className="rounded-full font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                            >
                                Dashboard
                            </Button>
                        ) : (
                            <Button
                                onClick={() => router.push("/signup")}
                                size="lg"
                                className="rounded-full font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all bg-primary hover:bg-primary/90"
                            >
                                Get Started
                            </Button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 hover:bg-muted/50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-white/6 bg-background/95 backdrop-blur-md">
                    <div className="px-6 py-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block px-4 py-3 text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-4">
                            {user ? (
                                <Button
                                    onClick={() => {
                                        router.push("/dashboard")
                                        setIsMobileMenuOpen(false)
                                    }}
                                    size="lg"
                                    className="w-full rounded-full font-bold shadow-lg"
                                >
                                    Dashboard
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => {
                                        router.push("/signup")
                                        setIsMobileMenuOpen(false)
                                    }}
                                    size="lg"
                                    className="w-full rounded-full font-bold shadow-lg bg-primary hover:bg-primary/90"
                                >
                                    Get Started
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
