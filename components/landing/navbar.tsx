"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Logo } from "@/components/brand/logo"
import { createClient } from "@/lib/supabase-client"
import { User } from "@supabase/supabase-js"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"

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
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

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
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 sm:pt-4">
                <div className={`mx-auto flex h-[52px] sm:h-14 max-w-5xl items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-300 ${isScrolled ? "bg-[var(--surface)]/90 shadow-lg shadow-black/[0.04] border border-[var(--border)] backdrop-blur-2xl" : "bg-[var(--surface)]/70 border border-[var(--border)] backdrop-blur-lg"}`}>
                    <Logo link />

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative px-3.5 py-1.5 text-[13px] font-medium text-ink-soft hover:text-ink transition-colors duration-200 rounded-lg hover:bg-black/[0.03]"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-2">
                        <ThemeToggle />
                        {user ? (
                            <Button
                                onClick={() => router.push("/dashboard")}
                                className="h-9 px-5 rounded-xl font-semibold text-[13px] bg-gradient-to-b from-ink to-ink/90 text-white shadow-md shadow-ink/20 dark-btn hover:shadow-lg hover:shadow-ink/25 transition-all duration-200"
                            >
                                Dashboard <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        ) : (
                            <>
                                <Button
                                    variant="ghost"
                                    onClick={() => router.push("/login")}
                                    className="h-9 px-4 rounded-xl font-medium text-[13px] text-ink-soft hover:text-ink hover:bg-black/[0.04]"
                                >
                                    Log in
                                </Button>
                                <Button
                                    onClick={() => router.push("/signup")}
                                    className="h-9 px-5 rounded-xl font-semibold text-[13px] bg-gradient-to-b from-ink to-ink/90 text-white shadow-md shadow-ink/20 dark-btn hover:shadow-lg hover:shadow-ink/25 transition-all duration-200"
                                >
                                    Get Started <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 hover:bg-black/[0.04] rounded-xl transition-colors"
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
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden mx-4 sm:mx-6 mt-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-2xl shadow-xl shadow-black/[0.08]"
                    >
                        <div className="px-3 py-3 space-y-0.5">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block px-4 py-2.5 text-sm font-medium text-ink-soft hover:text-ink hover:bg-black/[0.03] rounded-xl transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-2 px-1 flex flex-col gap-2">
                                {user ? (
                                    <Button
                                        onClick={() => { router.push("/dashboard"); setIsMobileMenuOpen(false) }}
                                        className="w-full h-11 rounded-xl font-semibold bg-gradient-to-b from-ink to-ink/90 text-white shadow-md shadow-ink/20 dark-btn"
                                    >
                                        Dashboard <ArrowRight className="ml-1.5 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            onClick={() => { router.push("/signup"); setIsMobileMenuOpen(false) }}
                                            className="w-full h-11 rounded-xl font-semibold bg-gradient-to-b from-ink to-ink/90 text-white shadow-md shadow-ink/20 dark-btn"
                                        >
                                            Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            onClick={() => { router.push("/login"); setIsMobileMenuOpen(false) }}
                                            className="w-full h-11 rounded-xl font-medium text-ink-soft hover:text-ink hover:bg-black/[0.04]"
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

            {/* Scroll progress bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet to-indigo origin-left z-[60]"
                style={{ scaleX }}
            />
        </nav>
    )
}
