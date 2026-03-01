"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Cookie, Shield, Settings, Globe, FileText, ToggleLeft } from "lucide-react"

export default function CookiesPage() {
    const lastUpdated = "February 23, 2026"
    const effectiveDate = "February 23, 2026"

    const sections = [
        { id: "introduction", title: "1. Introduction" },
        { id: "what-are-cookies", title: "2. What Are Cookies?" },
        { id: "cookies-we-use", title: "3. Cookies We Use" },
        { id: "third-party", title: "4. Third-Party Cookies" },
        { id: "manage-cookies", title: "5. How to Manage Cookies" },
        { id: "consent", title: "6. Cookie Consent" },
        { id: "changes", title: "7. Changes and Contact" },
    ]

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 120
            window.scrollTo({ top: y, behavior: 'smooth' })
        }
    }

    const essentialCookies = [
        {
            name: "sb-access-token",
            purpose: "Maintains your login session",
            duration: "Session (closes when browser closes)",
            category: "Essential"
        },
        {
            name: "sb-refresh-token",
            purpose: "Allows you to stay logged in across sessions",
            duration: "30 days",
            category: "Essential"
        },
        {
            name: "cookie-consent",
            purpose: "Remembers your cookie consent preferences",
            duration: "1 year",
            category: "Essential"
        },
        {
            name: "language-preference",
            purpose: "Stores your selected language (EN/ES/FR/DE/PT/HI)",
            duration: "1 year",
            category: "Functional"
        },
        {
            name: "workspace-id",
            purpose: "Remembers your last active workspace",
            duration: "30 days",
            category: "Functional"
        }
    ]

    const analyticsCookies = [
        {
            name: "plausible_*",
            purpose: "Privacy-friendly analytics (no personal data tracked)",
            duration: "24 hours",
            category: "Analytics"
        }
    ]

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
            <Navbar />

            <section className="pt-32 pb-20 container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-24 relative">

                    {/* Sidebar TOC */}
                    <aside className="hidden md:block w-64 shrink-0 relative">
                        <div className="sticky top-32">
                            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Contents</h4>
                            <nav className="space-y-1 border-l border-muted/50 pl-4 max-h-[60vh] overflow-y-auto">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className="block text-sm text-muted-foreground hover:text-primary transition-colors text-left py-1"
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                            <div className="mt-8 pt-8 border-t border-muted/50 space-y-3">
                                <Link href="/privacy" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Privacy Policy
                                </Link>
                                <Link href="/terms" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Terms of Service
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* Content */}
                    <div className="flex-1 max-w-3xl">
                        <div className="mb-12">
                            <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">
                                Legal
                            </Badge>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Cookie Policy</h1>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span>Last Updated: <strong className="text-foreground">{lastUpdated}</strong></span>
                                <span>•</span>
                                <span>Effective: <strong className="text-foreground">{effectiveDate}</strong></span>
                            </div>
                        </div>

                        {/* TL;DR Summary Box */}
                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                <Cookie className="h-5 w-5 text-primary" />
                                Cookie Policy at a Glance
                            </h3>
                            <ul className="space-y-2 text-sm">
                                <li>✓ <strong>Minimal cookies</strong> - We only use essential cookies for authentication and preferences.</li>
                                <li>✓ <strong>Privacy-first analytics</strong> - No tracking across sites, no personal data collection.</li>
                                <li>✓ <strong>No marketing cookies</strong> - We don&apos;t use cookies for advertising or retargeting.</li>
                                <li>✓ <strong>Full control</strong> - You can manage or disable non-essential cookies anytime.</li>
                            </ul>
                        </div>

                        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:scroll-mt-32 prose-a:text-primary space-y-8">

                            {/* 1. Introduction */}
                            <section>
                                <h2 id="introduction">1. Introduction</h2>
                                <p>
                                    This Cookie Policy explains how MyNextBlog (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) uses cookies and similar technologies to recognize you when you visit our AI-powered content creation platform. It explains what these technologies are, why we use them, and your rights to control our use of them.
                                </p>
                                <p>
                                    This policy should be read alongside our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
                                </p>
                            </section>

                            {/* 2. What Are Cookies? */}
                            <section>
                                <h2 id="what-are-cookies" className="flex items-center gap-3">
                                    <Cookie className="h-6 w-6 text-primary" />
                                    2. What Are Cookies?
                                </h2>
                                <p>
                                    Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the website owners.
                                </p>

                                <h3>Types of Cookies by Duration</h3>
                                <ul>
                                    <li><strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser.</li>
                                    <li><strong>Persistent Cookies:</strong> Cookies that remain on your device for a set period or until you delete them.</li>
                                </ul>

                                <h3>Types of Cookies by Purpose</h3>
                                <ul>
                                    <li><strong>Essential Cookies:</strong> Required for the website to function properly (authentication, security).</li>
                                    <li><strong>Functional Cookies:</strong> Remember your preferences and settings.</li>
                                    <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website.</li>
                                    <li><strong>Marketing Cookies:</strong> Track visitors across websites to display relevant ads (we do NOT use these).</li>
                                </ul>
                            </section>

                            {/* 3. Cookies We Use */}
                            <section>
                                <h2 id="cookies-we-use">3. Cookies We Use</h2>
                                <p>
                                    MyNextBlog uses minimal cookies to ensure the Service functions properly and to improve your experience.
                                </p>

                                <h3 className="flex items-center gap-2 mt-8">
                                    <Shield className="h-5 w-5 text-green-600" />
                                    Essential Cookies (Required)
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    These cookies are strictly necessary for the Service to function. You cannot opt out of essential cookies.
                                </p>

                                <div className="not-prose overflow-x-auto my-6">
                                    <table className="w-full text-sm">
                                        <thead className="bg-muted/50">
                                            <tr>
                                                <th className="px-4 py-3 text-left font-semibold">Cookie Name</th>
                                                <th className="px-4 py-3 text-left font-semibold">Purpose</th>
                                                <th className="px-4 py-3 text-left font-semibold">Duration</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-muted/30">
                                            {essentialCookies.map((cookie, i) => (
                                                <tr key={i} className="hover:bg-muted/20">
                                                    <td className="px-4 py-3 font-mono text-xs">{cookie.name}</td>
                                                    <td className="px-4 py-3">{cookie.purpose}</td>
                                                    <td className="px-4 py-3 text-muted-foreground">{cookie.duration}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <h3 className="flex items-center gap-2 mt-8">
                                    <ToggleLeft className="h-5 w-5 text-blue-600" />
                                    Analytics Cookies (Optional)
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    These cookies help us understand how visitors interact with our Service. You can opt out of analytics cookies.
                                </p>

                                <div className="not-prose overflow-x-auto my-6">
                                    <table className="w-full text-sm">
                                        <thead className="bg-muted/50">
                                            <tr>
                                                <th className="px-4 py-3 text-left font-semibold">Cookie Name</th>
                                                <th className="px-4 py-3 text-left font-semibold">Purpose</th>
                                                <th className="px-4 py-3 text-left font-semibold">Duration</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-muted/30">
                                            {analyticsCookies.map((cookie, i) => (
                                                <tr key={i} className="hover:bg-muted/20">
                                                    <td className="px-4 py-3 font-mono text-xs">{cookie.name}</td>
                                                    <td className="px-4 py-3">{cookie.purpose}</td>
                                                    <td className="px-4 py-3 text-muted-foreground">{cookie.duration}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold text-green-600 dark:text-green-400 mb-2">Privacy-First Analytics</h4>
                                    <p className="text-sm mb-0">
                                        We use privacy-focused analytics that do NOT track you across websites, do NOT collect personal information, and do NOT use cookies for advertising purposes. All analytics data is anonymous and aggregated.
                                    </p>
                                </div>

                                <h3 className="mt-8">Marketing Cookies</h3>
                                <p>
                                    <strong>We do NOT use marketing or advertising cookies.</strong> MyNextBlog does not track you across websites for advertising purposes, does not sell your data to advertisers, and does not use retargeting cookies.
                                </p>
                            </section>

                            {/* 4. Third-Party Cookies */}
                            <section>
                                <h2 id="third-party" className="flex items-center gap-3">
                                    <Globe className="h-6 w-6 text-primary" />
                                    4. Third-Party Cookies
                                </h2>
                                <p>
                                    In addition to our own cookies, we may use third-party cookies from the following services:
                                </p>

                                <h3>Supabase (Authentication & Database)</h3>
                                <ul>
                                    <li><strong>Purpose:</strong> User authentication and session management</li>
                                    <li><strong>Cookies:</strong> sb-access-token, sb-refresh-token</li>
                                    <li><strong>Privacy Policy:</strong> <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">Supabase Privacy Policy</a></li>
                                </ul>

                                <h3>Vercel (Hosting)</h3>
                                <ul>
                                    <li><strong>Purpose:</strong> Performance and security</li>
                                    <li><strong>Cookies:</strong> __vercel_live_token (development only)</li>
                                    <li><strong>Privacy Policy:</strong> <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Privacy Policy</a></li>
                                </ul>

                                <h3>Plausible Analytics (Optional)</h3>
                                <ul>
                                    <li><strong>Purpose:</strong> Privacy-friendly website analytics</li>
                                    <li><strong>Cookies:</strong> plausible_* (optional, cookieless by default)</li>
                                    <li><strong>Privacy Policy:</strong> <a href="https://plausible.io/privacy" target="_blank" rel="noopener noreferrer">Plausible Privacy Policy</a></li>
                                </ul>

                                <p>
                                    We carefully vet all third-party services to ensure they meet our privacy standards and do not use your data for purposes beyond providing their service to us.
                                </p>
                            </section>

                            {/* 5. How to Manage Cookies */}
                            <section>
                                <h2 id="manage-cookies" className="flex items-center gap-3">
                                    <Settings className="h-6 w-6 text-primary" />
                                    5. How to Manage Cookies
                                </h2>
                                <p>
                                    You have the right to decide whether to accept or reject cookies (except essential cookies, which are required for the Service to function).
                                </p>

                                <h3>Browser Settings</h3>
                                <p>
                                    Most web browsers allow you to control cookies through their settings. Here&apos;s how to manage cookies in popular browsers:
                                </p>
                                <ul>
                                    <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                                    <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                                    <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                                    <li><strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies</li>
                                </ul>

                                <h3>Cookie Consent Manager</h3>
                                <p>
                                    For users in the European Union, UK, and other regions requiring explicit consent, we display a cookie consent banner on your first visit. You can update your preferences at any time through your account settings.
                                </p>

                                <h3>Do Not Track (DNT)</h3>
                                <p>
                                    We respect &quot;Do Not Track&quot; signals. If your browser sends a DNT signal, we will not set optional analytics cookies.
                                </p>

                                <h3>Global Privacy Control (GPC)</h3>
                                <p>
                                    We honor Global Privacy Control signals as valid opt-out requests for non-essential cookies.
                                </p>

                                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-2">Impact of Disabling Cookies</h4>
                                    <p className="text-sm mb-0">
                                        If you disable all cookies, you will not be able to log in or use the Service. Essential cookies are required for authentication and security. Disabling analytics cookies will not affect your ability to use MyNextBlog.
                                    </p>
                                </div>
                            </section>

                            {/* 6. Cookie Consent */}
                            <section>
                                <h2 id="consent">6. Cookie Consent</h2>
                                <p>
                                    When you first visit MyNextBlog, we set only essential cookies required for authentication and security. For users in regions requiring explicit consent (EU, UK, California, etc.), we display a cookie consent banner.
                                </p>

                                <h3>Your Choices</h3>
                                <ul>
                                    <li><strong>Accept All:</strong> Allows essential and analytics cookies.</li>
                                    <li><strong>Essential Only:</strong> Allows only cookies required for the Service to function.</li>
                                    <li><strong>Customize:</strong> Choose which optional cookie categories to allow.</li>
                                </ul>

                                <h3>Withdrawing Consent</h3>
                                <p>
                                    You can withdraw your consent at any time by:
                                </p>
                                <ul>
                                    <li>Updating your cookie preferences in account Settings</li>
                                    <li>Clearing cookies in your browser settings</li>
                                    <li>Contacting us at <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a></li>
                                </ul>
                            </section>

                            {/* 7. Changes and Contact */}
                            <section>
                                <h2 id="changes">7. Changes and Contact</h2>
                                <h3>Policy Updates</h3>
                                <p>
                                    We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. The &quot;Last Updated&quot; date at the top of this page indicates when the policy was last revised.
                                </p>
                                <p>
                                    For material changes, we will notify you via email or in-app notification at least 30 days before changes take effect.
                                </p>

                                <h3>More Information</h3>
                                <p>
                                    For more information about how we handle your data, please see:
                                </p>
                                <ul>
                                    <li><Link href="/privacy">Privacy Policy</Link>: How we collect, use, and protect your data</li>
                                    <li><Link href="/terms">Terms of Service</Link>: Terms governing your use of MyNextBlog</li>
                                </ul>

                                <h3>Contact Us</h3>
                                <p>
                                    If you have questions about this Cookie Policy or our use of cookies, contact us:
                                </p>
                                <address className="not-italic">
                                    <strong>MyNextBlog</strong><br />
                                    TCP Khaprail<br />
                                    Siliguri, West Bengal 734009<br />
                                    India<br />
                                    <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a>
                                </address>
                            </section>

                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
