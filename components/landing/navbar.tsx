"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { AnimatePresence, motion } from "framer-motion"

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
        window.addEventListener("scroll", handleScroll, { passive: true })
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
                ? "bg-[#0A0A12]/90 backdrop-blur-xl border-b border-white/6 shadow-[0_1px_20px_rgba(0,0,0,0.4)]"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-18">
                    <Logo link />

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative px-4 py-2 text-[13px] font-semibold text-ink-soft hover:text-ink rounded-lg transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-3">
                        {user ? (
                            <Button
                                onClick={() => router.push("/dashboard")}
                                className="h-9 px-5 rounded-lg font-bold text-sm bg-violet hover:bg-violet/90 shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all"
                            >
                                Dashboard
                                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    onClick={() => router.push("/login")}
                                    className="h-9 px-4 rounded-lg font-semibold text-sm text-ink-soft hover:text-ink hover:bg-white/4"
                                >
                                    Log in
                                </Button>
                                <Button
                                    onClick={() => router.push("/signup")}
                                    className="h-9 px-5 rounded-lg font-bold text-sm bg-violet hover:bg-violet/90 shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all"
                                >
                                    Get Started
                                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden overflow-hidden border-t border-white/6 bg-[#0A0A12]/95 backdrop-blur-xl"
                    >
                        <div className="px-6 py-5 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block px-4 py-3 text-[15px] font-medium text-ink-soft hover:text-ink hover:bg-white/4 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col gap-2">
                                {user ? (
                                    <Button
                                        onClick={() => {
                                            router.push("/dashboard")
                                            setIsMobileMenuOpen(false)
                                        }}
                                        className="w-full h-11 rounded-lg font-bold bg-violet hover:bg-violet/90"
                                    >
                                        Dashboard
                                        <ArrowRight className="ml-1.5 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            onClick={() => {
                                                router.push("/signup")
                                                setIsMobileMenuOpen(false)
                                            }}
                                            className="w-full h-11 rounded-lg font-bold bg-violet hover:bg-violet/90"
                                        >
                                            Get Started
                                            <ArrowRight className="ml-1.5 h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                router.push("/login")
                                                setIsMobileMenuOpen(false)
                                            }}
                                            className="w-full h-11 rounded-lg font-semibold text-ink-soft hover:text-ink hover:bg-white/4"
                                        >
                                            Log in
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
