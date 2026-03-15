"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { AnimatePresence, motion } from "framer-motion"

const SCROLL_THRESHOLD = 5
const HIDE_AFTER = 80

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const lastScrollY = useRef(0)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY
            const delta = currentY - lastScrollY.current

            setIsScrolled(currentY > 10)

            if (currentY > HIDE_AFTER) {
                if (delta > SCROLL_THRESHOLD) {
                    setIsHidden(true)
                    setIsMobileMenuOpen(false)
                } else if (delta < -SCROLL_THRESHOLD) {
                    setIsHidden(false)
                }
            } else {
                setIsHidden(false)
            }

            lastScrollY.current = currentY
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
        { href: "/features", label: "Features" },
        { href: "/how-it-works", label: "How It Works" },
        { href: "/pricing", label: "Pricing" },
        { href: "/faq", label: "FAQ" },
        { href: "/blog", label: "Blog" },
    ]

    return (
        <nav className={`fixed top-0 w-full z-50 transition-transform duration-300 ${isHidden ? "-translate-y-full" : "translate-y-0"}`}>
            <div className="max-w-7xl mx-auto px-6 pt-4">
                <div className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full px-6 transition-all duration-300 ${isScrolled ? "bg-white/95 shadow-md border border-black/[0.05] backdrop-blur-xl" : "bg-white/80 border border-black/[0.06] backdrop-blur-md"}`}>
                    <Logo link />

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3.5 py-1.5 text-[13px] font-medium text-ink-soft hover:text-ink transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-2.5">
                        {user ? (
                            <Button
                                onClick={() => router.push("/dashboard")}
                                className="h-9 px-5 rounded-full font-semibold text-[13px] bg-ink hover:bg-ink/90 text-white transition-all duration-200"
                            >
                                Dashboard <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    onClick={() => router.push("/login")}
                                    className="h-9 px-4 rounded-full font-medium text-[13px] text-ink-soft hover:text-ink hover:bg-surface-2"
                                >
                                    Log in
                                </Button>
                                <Button
                                    onClick={() => router.push("/signup")}
                                    className="h-9 px-5 rounded-full font-semibold text-[13px] bg-ink hover:bg-ink/90 text-white transition-all duration-200"
                                >
                                    Get Started <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 hover:bg-surface-2 rounded-full transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
                        className="lg:hidden mx-6 mt-2 overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-lg"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block px-4 py-2.5 text-sm font-medium text-ink-soft hover:text-ink hover:bg-surface-2 rounded-xl transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-3 flex flex-col gap-2">
                                {user ? (
                                    <Button
                                        onClick={() => { router.push("/dashboard"); setIsMobileMenuOpen(false) }}
                                        className="w-full h-10 rounded-full font-semibold bg-ink hover:bg-ink/90 text-white"
                                    >
                                        Dashboard <ArrowRight className="ml-1.5 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            onClick={() => { router.push("/signup"); setIsMobileMenuOpen(false) }}
                                            className="w-full h-10 rounded-full font-semibold bg-ink hover:bg-ink/90 text-white"
                                        >
                                            Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            onClick={() => { router.push("/login"); setIsMobileMenuOpen(false) }}
                                            className="w-full h-10 rounded-full font-medium text-ink-soft hover:text-ink hover:bg-surface-2"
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
