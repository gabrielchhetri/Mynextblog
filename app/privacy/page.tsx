"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Shield, Bot, Globe, Clock, Users, Lock, FileText } from "lucide-react"

export default function PrivacyPage() {
    const lastUpdated = "February 23, 2026"
    const effectiveDate = "February 23, 2026"

    const sections = [
        { id: "introduction", title: "1. Introduction" },
        { id: "data-collection", title: "2. Information We Collect" },
        { id: "data-usage", title: "3. How We Use Your Information" },
        { id: "ai-processing", title: "4. AI and Automated Processing" },
        { id: "multilingual", title: "5. Multilingual & Global Processing" },
        { id: "data-sharing", title: "6. How We Share Your Information" },
        { id: "cookies", title: "7. Cookies and Tracking" },
        { id: "data-retention", title: "8. Data Retention" },
        { id: "data-security", title: "9. Data Security" },
        { id: "international", title: "10. International Transfers" },
        { id: "your-rights", title: "11. Your Privacy Rights" },
        { id: "california", title: "12. For California Residents" },
        { id: "eea-uk", title: "13. For EEA/UK Residents" },
        { id: "children", title: "14. Children's Privacy" },
        { id: "changes", title: "15. Changes and Contact" },
    ]

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 120
            window.scrollTo({ top: y, behavior: 'smooth' })
        }
    }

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
                                <Link href="/terms" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Terms of Service
                                </Link>
                                <Link href="/cookies" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Cookie Policy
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
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Privacy Policy</h1>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span>Last Updated: <strong className="text-foreground">{lastUpdated}</strong></span>
                                <span>•</span>
                                <span>Effective: <strong className="text-foreground">{effectiveDate}</strong></span>
                            </div>
                        </div>

                        {/* TL;DR Summary Box */}
                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                <Shield className="h-5 w-5 text-primary" />
                                Privacy at a Glance
                            </h3>
                            <ul className="space-y-2 text-sm">
                                <li>✓ <strong>One-Time Payments</strong> - Securely handled by Dodo Payments (Merchant of Record).</li>
                                <li>✓ <strong>Your content stays yours</strong> - Full ownership of all generated content in all 6 languages.</li>
                                <li>✓ <strong>Strict Zero-Training Policy</strong> - Your data is NEVER used to train AI models.</li>
                                <li>✓ <strong>Global Compliance</strong> - GDPR/CCPA ready with native multilingual data handling.</li>
                            </ul>
                        </div>

                        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:scroll-mt-32 prose-a:text-primary space-y-8">

                            {/* 1. Introduction */}
                            <section>
                                <h2 id="introduction">1. Introduction</h2>
                                <p>
                                    At MyNextBlog (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and share your information when you use our AI-powered content creation platform supporting 6 native languages (English, Spanish, French, German, Portuguese, Hindi).
                                </p>
                                <p>
                                    This policy applies to all services offered by MyNextBlog, including our website, web application, and content export features. By using our Services, you agree to this Privacy Policy.
                                </p>
                            </section>

                            {/* 2. Information We Collect */}
                            <section>
                                <h2 id="data-collection">2. Information We Collect</h2>

                                <h3>Information You Provide</h3>
                                <ul>
                                    <li><strong>Account Information:</strong> Name, email address, password, and profile details when you create an account.</li>
                                    <li><strong>Payment Data:</strong> Billing address and payment method details (processed securely by <strong>Dodo Payments</strong> as our Merchant of Record). We do not store your credit card information.</li>
                                    <li><strong>Content Data:</strong> Blog topics, keywords, prompts, generated articles (in any of our 6 supported languages), images, and any content you create using the Service.</li>
                                    <li><strong>Communications:</strong> Messages you send to our support team or feedback you provide.</li>
                                </ul>

                                <h3>Information Collected Automatically</h3>
                                <ul>
                                    <li><strong>Usage Data:</strong> Features used, pages visited, actions taken within the platform, credit usage.</li>
                                    <li><strong>Device Information:</strong> Browser type, operating system, device identifiers, IP address.</li>
                                    <li><strong>Cookies:</strong> See Section 7 for details on cookies and tracking.</li>
                                </ul>
                            </section>

                            {/* 3. How We Use Your Information */}
                            <section>
                                <h2 id="data-usage">3. How We Use Your Information</h2>
                                <p>We use your information to:</p>
                                <ul>
                                    <li><strong>Provide our Services:</strong> Generate native multilingual content, manage your credits, process one-time payments, export to publishing platforms.</li>
                                    <li><strong>Improve our Services:</strong> Analyze usage patterns, fix bugs, develop new features and templates.</li>
                                    <li><strong>Communicate with you:</strong> Send service updates, security alerts, and respond to support requests.</li>
                                    <li><strong>Ensure security:</strong> Detect fraud, prevent abuse, and protect our users globally.</li>
                                    <li><strong>Legal compliance:</strong> Meet legal obligations and enforce our Terms of Service.</li>
                                </ul>
                            </section>

                            {/* 4. AI and Automated Processing */}
                            <section>
                                <h2 id="ai-processing" className="flex items-center gap-3">
                                    4. AI and Automated Processing
                                    <Badge className="bg-primary/10 text-primary border-0">Zero-Training Policy</Badge>
                                </h2>

                                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold text-green-600 dark:text-green-400 mb-2 flex items-center gap-2">
                                        <Bot className="h-5 w-5" />
                                        Zero-Training Guarantee
                                    </h4>
                                    <p className="text-sm mb-0">
                                        <strong>Your content is NEVER used to train AI models.</strong> We use API access from our AI providers (Anthropic and FLUX) which explicitly excludes training on user data under our data processing agreements.
                                    </p>
                                </div>

                                <h3>AI Models We Use</h3>
                                <p>
                                    MyNextBlog uses the following AI services to power content generation:
                                </p>
                                <ul>
                                    <li><strong>Anthropic (Claude Haiku 4.5 & Claude Sonnet 4.6)</strong> - For research and content writing - <a href="https://www.anthropic.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                                    <li><strong>FLUX AI</strong> - For image generation (Schnell/Dev/Pro tiers) - Privacy-focused API access</li>
                                    <li><strong>Ideogram v2</strong> - For text detection in images - Privacy-focused API access</li>
                                </ul>
                                <p>
                                    These providers process data on our behalf under strict data processing agreements. They do not use your data for their own training purposes when accessed via our API. Your prompts and generated content are used solely to fulfill your requests.
                                </p>

                                <h3>Content Ownership</h3>
                                <p>
                                    <strong>You retain full ownership of all content you create using MyNextBlog.</strong> We claim no ownership rights over your generated articles, prompts, images, or any other content you produce in any of our 6 supported languages.
                                </p>

                                <h3>Automated Safety Tools</h3>
                                <p>
                                    We use automated classifiers to detect and prevent harmful content generation (hate speech, explicit content, etc.). These tools process your prompts in real-time but do not store or log content for training purposes.
                                </p>
                            </section>

                            {/* 5. Multilingual & Global Processing */}
                            <section>
                                <h2 id="multilingual" className="flex items-center gap-3">
                                    <Globe className="h-6 w-6 text-primary" />
                                    5. Multilingual & Global Processing
                                </h2>
                                <p>
                                    MyNextBlog supports native content generation in 6 languages: English, Spanish, French, German, Portuguese (Brazil), and Hindi.
                                </p>

                                <h3>Language-Specific Processing</h3>
                                <ul>
                                    <li><strong>Research:</strong> Claude Haiku searches and processes information in your selected language</li>
                                    <li><strong>Content Generation:</strong> Claude Sonnet generates content natively in your selected language (not translated)</li>
                                    <li><strong>SEO Optimization:</strong> Analysis performed in the content&apos;s native language</li>
                                    <li><strong>Data Storage:</strong> All multilingual content stored with appropriate character encoding (UTF-8)</li>
                                </ul>

                                <p>
                                    Your content in any language receives the same privacy protections and is never used for AI model training.
                                </p>
                            </section>

                            {/* 6. How We Share Your Information */}
                            <section>
                                <h2 id="data-sharing">6. How We Share Your Information</h2>
                                <p>We do not sell your personal data. We share information only in these circumstances:</p>
                                <ul>
                                    <li><strong>Service Providers:</strong> Vendors who help us operate (Dodo Payments for payment processing, Vercel for hosting, Supabase for database management).</li>
                                    <li><strong>AI Providers:</strong> As described in Section 4, to process your content requests (Anthropic, FLUX AI, Ideogram).</li>
                                    <li><strong>Legal Requirements:</strong> When required by law or to protect rights and safety.</li>
                                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets (you would be notified in advance).</li>
                                </ul>

                                <div className="bg-white/4 border border-white/6 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold mb-2">Third-Party Services</h4>
                                    <p className="text-sm text-muted-foreground mb-0">
                                        All third-party service providers are bound by confidentiality obligations and data processing agreements. They only access your data as necessary to perform their services.
                                    </p>
                                </div>
                            </section>

                            {/* 7. Cookies and Tracking */}
                            <section>
                                <h2 id="cookies">7. Cookies and Tracking</h2>
                                <p>We use cookies and similar technologies for:</p>
                                <ul>
                                    <li><strong>Essential cookies:</strong> Authentication, security, session management, remembering preferences.</li>
                                    <li><strong>Analytics cookies:</strong> Understanding how you use our service (privacy-focused analytics).</li>
                                    <li><strong>Functional cookies:</strong> Enabling features like language preferences, workspace settings, and saved views.</li>
                                </ul>
                                <p>
                                    You can manage cookie preferences in your browser settings. Essential cookies are required for the Service to function. For more details, see our <Link href="/cookies">Cookie Policy</Link>.
                                </p>
                            </section>

                            {/* 8. Data Retention */}
                            <section>
                                <h2 id="data-retention" className="flex items-center gap-3">
                                    <Clock className="h-6 w-6 text-primary" />
                                    8. Data Retention
                                </h2>
                                <p>We retain your data for as long as necessary to provide our services:</p>
                                <ul>
                                    <li><strong>Account data:</strong> Until you delete your account + 30 days for backup deletion.</li>
                                    <li><strong>Generated content:</strong> Until you delete it or close your account.</li>
                                    <li><strong>Payment records:</strong> 7 years (legal/tax requirements).</li>
                                    <li><strong>Usage logs:</strong> 90 days for security and debugging.</li>
                                    <li><strong>Support conversations:</strong> 2 years after resolution.</li>
                                </ul>
                                <p>
                                    After account deletion, we permanently erase your personal data within 30 days, except where retention is legally required (e.g., payment records).
                                </p>
                            </section>

                            {/* 9. Data Security */}
                            <section>
                                <h2 id="data-security" className="flex items-center gap-3">
                                    <Lock className="h-6 w-6 text-primary" />
                                    9. Data Security
                                </h2>
                                <p>We implement industry-standard security measures:</p>
                                <ul>
                                    <li><strong>Encryption:</strong> TLS 1.3 for data in transit, AES-256 for data at rest.</li>
                                    <li><strong>Access controls:</strong> Role-based access, multi-factor authentication for team members.</li>
                                    <li><strong>Infrastructure:</strong> SOC 2 Type II compliant hosting (Vercel, Supabase).</li>
                                    <li><strong>Monitoring:</strong> 24/7 security monitoring and incident response.</li>
                                    <li><strong>Regular audits:</strong> Security reviews and penetration testing.</li>
                                </ul>
                                <p>
                                    No system is 100% secure. If you discover a vulnerability, please report it to <a href="mailto:security@mynextblog.com">security@mynextblog.com</a>.
                                </p>
                            </section>

                            {/* 10. International Transfers */}
                            <section>
                                <h2 id="international" className="flex items-center gap-3">
                                    <Globe className="h-6 w-6 text-primary" />
                                    10. International Transfers
                                </h2>
                                <p>
                                    MyNextBlog operates globally. Your data may be transferred to and processed in India, the United States, and other countries where our service providers operate.
                                </p>
                                <p>
                                    For transfers from the EEA/UK, we rely on:
                                </p>
                                <ul>
                                    <li><strong>Standard Contractual Clauses (SCCs)</strong> approved by the European Commission.</li>
                                    <li><strong>Adequacy decisions</strong> where applicable.</li>
                                    <li><strong>Data Processing Agreements</strong> with all subprocessors.</li>
                                </ul>
                            </section>

                            {/* 11. Your Privacy Rights */}
                            <section>
                                <h2 id="your-rights" className="flex items-center gap-3">
                                    <Users className="h-6 w-6 text-primary" />
                                    11. Your Privacy Rights
                                </h2>
                                <p>Depending on your location, you may have the right to:</p>
                                <ul>
                                    <li><strong>Access:</strong> Request a copy of your personal data.</li>
                                    <li><strong>Correct:</strong> Update inaccurate information.</li>
                                    <li><strong>Delete:</strong> Request erasure of your data (&quot;right to be forgotten&quot;).</li>
                                    <li><strong>Port:</strong> Receive your data in a machine-readable format.</li>
                                    <li><strong>Object:</strong> Opt out of certain processing activities.</li>
                                    <li><strong>Restrict:</strong> Limit how we use your data.</li>
                                </ul>
                                <p>
                                    To exercise these rights, email <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a> or use the data export controls in your account Settings.
                                </p>
                            </section>

                            {/* 12. For California Residents (CCPA) */}
                            <section>
                                <h2 id="california">12. For California Residents</h2>
                                <p>
                                    If you are a California resident, the California Consumer Privacy Act (CCPA/CPRA) provides additional rights:
                                </p>
                                <ul>
                                    <li><strong>Right to Know:</strong> What personal information we collect, use, and share.</li>
                                    <li><strong>Right to Delete:</strong> Request deletion of your personal information.</li>
                                    <li><strong>Right to Opt-Out:</strong> We do not sell or share personal information for cross-context behavioral advertising.</li>
                                    <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights.</li>
                                </ul>
                                <p>
                                    <strong>We do not sell your personal information.</strong> We honor Global Privacy Control (GPC) signals as valid opt-out requests.
                                </p>
                                <p>
                                    To submit a CCPA request, email <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a> with &quot;CCPA Request&quot; in the subject line.
                                </p>
                            </section>

                            {/* 13. For EEA/UK Residents (GDPR) */}
                            <section>
                                <h2 id="eea-uk">13. For EEA/UK Residents</h2>
                                <p>
                                    If you are in the European Economic Area or United Kingdom, the GDPR provides additional protections:
                                </p>

                                <h3>Legal Bases for Processing</h3>
                                <ul>
                                    <li><strong>Contract:</strong> To provide our services to you.</li>
                                    <li><strong>Legitimate interests:</strong> To improve our services, ensure security, and prevent fraud.</li>
                                    <li><strong>Consent:</strong> For marketing communications (you can withdraw anytime).</li>
                                    <li><strong>Legal obligation:</strong> To comply with applicable laws.</li>
                                </ul>

                                <h3>Your Additional Rights</h3>
                                <ul>
                                    <li><strong>Withdraw consent</strong> at any time for consent-based processing.</li>
                                    <li><strong>Lodge a complaint</strong> with your local data protection authority.</li>
                                </ul>

                                <p>
                                    <strong>Data Controller:</strong> MyNextBlog, TCP Khaprail, Siliguri, West Bengal 734009, India.<br />
                                    <strong>Contact:</strong> <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a>
                                </p>
                            </section>

                            {/* 14. Children's Privacy */}
                            <section>
                                <h2 id="children">14. Children&apos;s Privacy</h2>
                                <p>
                                    Our Services are not directed to children under 18. We do not knowingly collect personal information from children under 18. If you believe we have collected data from a child, please contact us immediately at <a href="mailto:privacy@mynextblog.com">privacy@mynextblog.com</a> and we will delete it.
                                </p>
                            </section>

                            {/* 15. Changes and Contact */}
                            <section>
                                <h2 id="changes">15. Changes and Contact</h2>
                                <h3>Policy Updates</h3>
                                <p>
                                    We may update this policy periodically. For material changes, we will notify you via email or in-app notification at least 30 days before changes take effect. The &quot;Last Updated&quot; date at the top indicates when the policy was last revised.
                                </p>

                                <h3>Contact Us</h3>
                                <p>
                                    If you have questions about this Privacy Policy or our data practices, contact us:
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
