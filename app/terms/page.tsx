"use client"

import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Scale, Bot, Shield, CreditCard, AlertTriangle, FileText, Mail, Gavel } from "lucide-react"

export default function TermsPage() {
    const lastUpdated = "February 23, 2026"
    const effectiveDate = "February 23, 2026"

    const sections = [
        { id: "acceptance", title: "1. Acceptance of Terms" },
        { id: "eligibility", title: "2. Eligibility" },
        { id: "accounts", title: "3. User Accounts" },
        { id: "billing", title: "4. Lifetime Deals & One-Time Payments" },
        { id: "license", title: "5. Service License" },
        { id: "ip", title: "6. Intellectual Property" },
        { id: "ai-content", title: "7. AI-Generated Content" },
        { id: "aup", title: "8. Acceptable Use" },
        { id: "termination", title: "9. Termination" },
        { id: "disclaimers", title: "10. Disclaimers" },
        { id: "liability", title: "11. Limitation of Liability" },
        { id: "disputes", title: "12. Dispute Resolution" },
        { id: "general", title: "13. General Provisions" },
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
                                <Link href="/privacy" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2">
                                    <FileText className="h-4 w-4" /> Privacy Policy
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
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Terms of Service</h1>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span>Last Updated: <strong className="text-foreground">{lastUpdated}</strong></span>
                                <span>•</span>
                                <span>Effective: <strong className="text-foreground">{effectiveDate}</strong></span>
                            </div>
                        </div>

                        {/* Key Terms Summary Box */}
                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-12">
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                <Scale className="h-5 w-5 text-primary" />
                                Terms at a Glance
                            </h3>
                            <ul className="space-y-2 text-sm">
                                <li>✓ <strong>One-Time Payment</strong> - Pay once, own your content engine forever.</li>
                                <li>✓ <strong>$1 Pro Trial</strong> - 7-day full access with 17 credits to test our AI pipeline.</li>
                                <li>✓ <strong>Credit System</strong> - Credits consumed per generation (14 to 20 per post).</li>
                                <li>✓ <strong>Compliance</strong> - You remain responsible for published AI content.</li>
                            </ul>
                        </div>

                        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:scroll-mt-32 prose-a:text-primary space-y-8">

                            {/* 1. Acceptance of Terms */}
                            <section>
                                <h2 id="acceptance">1. Acceptance of Terms</h2>
                                <p>
                                    Welcome to MyNextBlog (&quot;MyNextBlog,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). These Terms of Service (&quot;Terms&quot;) govern your access to and use of our AI-powered content generation platform supporting 6 native languages.
                                </p>
                                <p>
                                    By creating an account, accessing, or using the Service, you agree to be bound by these Terms and our Lifetime Deal Pricing Policy.
                                </p>
                            </section>

                            {/* 2. Eligibility */}
                            <section>
                                <h2 id="eligibility">2. Eligibility</h2>
                                <p>To use the Service, you must be at least <strong>18 years old</strong> and have the legal capacity to enter into a binding agreement.</p>
                            </section>

                            {/* 3. User Accounts */}
                            <section>
                                <h2 id="accounts">3. User Accounts</h2>
                                <p>You are responsible for maintaining the security of your account credentials. We reserve the right to suspend accounts that appear to be shared in violation of our Lifetime Deal terms.</p>
                            </section>

                            {/* 4. Lifetime Deals & One-Time Payments */}
                            <section>
                                <h2 id="billing" className="flex items-center gap-3">
                                    <CreditCard className="h-6 w-6 text-primary" />
                                    4. Lifetime Deals & One-Time Payments
                                </h2>

                                <h3>LTD Payment Tiers</h3>
                                <p>
                                    MyNextBlog offers Lifetime Deals (LTD) for a one-time payment. These tiers (Starter, Pro, Agency) provide specific lifetime credit allocations as defined at the time of purchase.
                                </p>

                                <h3>Pricing Tiers</h3>
                                <ul>
                                    <li><strong>Starter ($49):</strong> 100 lifetime credits (~7 full posts with images)</li>
                                    <li><strong>Pro ($99):</strong> 300 lifetime credits (~21 full posts with images)</li>
                                    <li><strong>Agency ($199):</strong> 1,000 lifetime credits (~71 full posts with images)</li>
                                </ul>

                                <h3>$1 Trial</h3>
                                <p>
                                    New users may access a 7-day &quot;Pro Trial&quot; for a one-time fee of $1. This trial includes 17 credits and full access to Pro features. At the end of the 7-day period, access will expire unless a Lifetime Deal tier is purchased.
                                </p>

                                <h3>Merchant of Record</h3>
                                <p>
                                    All payments are processed securely by <strong>Dodo Payments</strong>, acting as our Merchant of Record (MoR). You agree to their terms of service during the checkout process.
                                </p>

                                <h3>Refunds</h3>
                                <p>
                                    Due to the nature of AI generation costs, <strong>$1 Trial payments are non-refundable.</strong> For Lifetime Deal tiers, we offer a 7-day money-back guarantee. If you have generated fewer than 3 articles, you may request a full refund within 7 days of purchase.
                                </p>

                                <h3>Credit Top-Up Packs</h3>
                                <p>
                                    When you exhaust your lifetime credits, you can purchase credit top-up packs:
                                </p>
                                <ul>
                                    <li>100 credits for $29 (~7 posts)</li>
                                    <li>250 credits for $49 (~17 posts)</li>
                                    <li>800 credits for $129 (around 57 posts)</li>
                                </ul>

                                <div className="bg-white/4 border border-white/6 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold mb-2">No Recurring Fees</h4>
                                    <p className="text-sm text-muted-foreground mb-0">
                                        MyNextBlog is a one-time payment platform. We will never charge you a recurring monthly subscription fee for the base Lifetime Deal access.
                                    </p>
                                </div>
                            </section>

                            {/* 5. Service License */}
                            <section>
                                <h2 id="license">5. Service License</h2>
                                <p>
                                    Subject to your compliance with these Terms, we grant you a <strong>limited, non-exclusive, non-transferable, revocable license</strong> to access and use the Service for your personal or internal business purposes.
                                </p>
                                <p>You may NOT:</p>
                                <ul>
                                    <li>Copy, modify, or create derivative works of the Service or its underlying technology.</li>
                                    <li>Reverse engineer, decompile, or disassemble any part of the Service.</li>
                                    <li>Sublicense, sell, resell, or transfer access to the Service.</li>
                                    <li>Use automated means (bots, scrapers) to access the Service without our written permission.</li>
                                    <li>Attempt to bypass any usage limits or access controls.</li>
                                </ul>
                            </section>

                            {/* 6. Intellectual Property */}
                            <section>
                                <h2 id="ip" className="flex items-center gap-3">
                                    <Shield className="h-6 w-6 text-primary" />
                                    6. Intellectual Property
                                </h2>

                                <h3>Our IP</h3>
                                <p>
                                    The Service, including its software, algorithms, AI models, design, graphics, and documentation, is owned by MyNextBlog and protected by intellectual property laws. All rights not expressly granted are reserved.
                                </p>

                                <h3>Your Content</h3>
                                <p>
                                    <strong>You retain full ownership of all content you create using the Service</strong> (&quot;User Content&quot;), including blog posts, articles, and other written materials. We claim no ownership rights over your User Content.
                                </p>

                                <h3>License to Us</h3>
                                <p>
                                    You grant us a limited, non-exclusive, worldwide license to host, store, display, and process your User Content solely to provide the Service to you. This license terminates when you delete your content or close your account.
                                </p>

                                <h3>Feedback</h3>
                                <p>
                                    Any feedback, suggestions, or ideas you provide about the Service may be used by us without compensation or attribution to you.
                                </p>
                            </section>

                            {/* 7. AI-Generated Content */}
                            <section>
                                <h2 id="ai-content" className="flex items-center gap-3">
                                    <Bot className="h-6 w-6 text-primary" />
                                    7. AI-Generated Content
                                    <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0">Important</Badge>
                                </h2>

                                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 not-prose my-6">
                                    <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5" />
                                        AI Content Disclaimer
                                    </h4>
                                    <p className="text-sm mb-0">
                                        AI-generated content may contain inaccuracies, errors, or hallucinated information. <strong>You are solely responsible for reviewing, editing, and verifying all AI outputs before publication.</strong>
                                    </p>
                                </div>

                                <h3>Your Responsibilities</h3>
                                <p>When using AI-generated content (&quot;AI Outputs&quot;), you acknowledge and agree that:</p>
                                <ul>
                                    <li>AI Outputs may contain factual errors, outdated information, or AI &quot;hallucinations.&quot;</li>
                                    <li>You must <strong>review, edit, and fact-check</strong> all AI Outputs before publishing.</li>
                                    <li>You are responsible for ensuring published content complies with all applicable laws, including copyright, trademark, and defamation laws.</li>
                                    <li>We do not warrant the accuracy, completeness, originality, or reliability of AI Outputs.</li>
                                </ul>

                                <h3>AI Models Used</h3>
                                <p>
                                    MyNextBlog uses the following AI models:
                                </p>
                                <ul>
                                    <li><strong>Claude Haiku 4.5:</strong> For research and SEO optimization</li>
                                    <li><strong>Claude Sonnet 4.6:</strong> For content writing</li>
                                    <li><strong>FLUX AI:</strong> For image generation (Schnell/Dev/Pro tiers)</li>
                                    <li><strong>Ideogram v2:</strong> For text detection in images</li>
                                </ul>

                                <h3>Content Ownership</h3>
                                <p>
                                    <strong>You own the AI-generated content you create.</strong> Once generated, blog posts and articles are your property to use, edit, publish, and monetize as you see fit.
                                </p>

                                <h3>AI Training</h3>
                                <p>
                                    See our <Link href="/privacy#ai-processing">Privacy Policy</Link> for details on how we handle your data in relation to AI model training.
                                </p>
                            </section>

                            {/* 8. Acceptable Use */}
                            <section>
                                <h2 id="aup">8. Acceptable Use Policy</h2>
                                <p>You agree NOT to use the Service to:</p>
                                <ul>
                                    <li>Generate hate speech, harassment, threats, or content promoting violence.</li>
                                    <li>Create sexually explicit, pornographic, or obscene material.</li>
                                    <li>Produce fraudulent, deceptive, or intentionally misleading content.</li>
                                    <li>Generate spam, phishing content, or malware distribution materials.</li>
                                    <li>Create content that infringes intellectual property rights.</li>
                                    <li>Impersonate individuals, organizations, or AI systems.</li>
                                    <li>Generate content that violates any applicable law or regulation.</li>
                                    <li>Attempt to extract, replicate, or reverse-engineer our AI models.</li>
                                </ul>
                                <p>
                                    We may remove content and suspend or terminate accounts that violate this Acceptable Use Policy without notice or refund.
                                </p>
                            </section>

                            {/* 9. Termination */}
                            <section>
                                <h2 id="termination">9. Termination</h2>

                                <h3>By You</h3>
                                <p>
                                    You may cancel your account at any time through your account settings or by contacting support. Your lifetime access continues as long as you do not violate these Terms.
                                </p>

                                <h3>By Us</h3>
                                <p>
                                    We may suspend or terminate your access to the Service immediately, without prior notice, if we believe you have violated these Terms, engaged in fraudulent activity, or pose a risk to other users.
                                </p>

                                <h3>Effect of Termination</h3>
                                <ul>
                                    <li>Your right to access the Service ends immediately upon termination.</li>
                                    <li>You may export your content for <strong>30 days</strong> after termination.</li>
                                    <li>We will delete your data in accordance with our <Link href="/privacy#data-retention">Privacy Policy</Link>.</li>
                                    <li>Sections that should survive (IP, liability, disputes) remain in effect.</li>
                                </ul>
                            </section>

                            {/* 10. Disclaimers */}
                            <section>
                                <h2 id="disclaimers">10. Disclaimers</h2>
                                <p className="uppercase text-sm">
                                    THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING BUT NOT LIMITED TO:
                                </p>
                                <ul>
                                    <li>Implied warranties of merchantability, fitness for a particular purpose, and non-infringement.</li>
                                    <li>Any warranty that the Service will be uninterrupted, error-free, or secure.</li>
                                    <li>Any warranty regarding the accuracy, reliability, or quality of AI-generated content.</li>
                                </ul>
                                <p>
                                    You use the Service at your own risk. We do not guarantee that AI Outputs will be accurate, original, or suitable for any particular purpose.
                                </p>
                            </section>

                            {/* 11. Limitation of Liability */}
                            <section>
                                <h2 id="liability">11. Limitation of Liability</h2>
                                <p className="uppercase text-sm">
                                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, MYNEXTBLOG AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR:
                                </p>
                                <ul>
                                    <li>Any indirect, incidental, special, consequential, or punitive damages.</li>
                                    <li>Any loss of profits, revenue, data, goodwill, or other intangible losses.</li>
                                    <li>Any damages arising from your use of or inability to use the Service.</li>
                                    <li>Any damages arising from AI-generated content you publish or rely upon.</li>
                                </ul>
                                <p>
                                    <strong>Our total liability shall not exceed the greater of: (a) the amount you paid us in the 12 months preceding the claim, or (b) $100 USD.</strong>
                                </p>
                            </section>

                            {/* 12. Dispute Resolution */}
                            <section>
                                <h2 id="disputes" className="flex items-center gap-3">
                                    <Gavel className="h-6 w-6 text-primary" />
                                    12. Dispute Resolution
                                </h2>

                                <h3>Governing Law</h3>
                                <p>
                                    These Terms are governed by the laws of <strong>India</strong> and, where applicable, the laws of the <strong>State of California, United States</strong>, without regard to conflict of law principles.
                                </p>

                                <h3>Jurisdiction</h3>
                                <p>
                                    For users located in India, the courts of Siliguri, West Bengal, India shall have exclusive jurisdiction. For users located outside India, disputes may be subject to the jurisdiction of courts in the State of California, United States, or through binding arbitration as described below.
                                </p>

                                <h3>Informal Resolution</h3>
                                <p>
                                    Before filing a formal dispute, you agree to contact us at <a href="mailto:legal@mynextblog.com">legal@mynextblog.com</a> and attempt to resolve the dispute informally for at least 30 days.
                                </p>

                                <h3>Arbitration</h3>
                                <p>
                                    Any dispute not resolved informally may be resolved through binding arbitration:
                                </p>
                                <ul>
                                    <li><strong>For users in India:</strong> Arbitration in Siliguri, West Bengal, India, in accordance with the Arbitration and Conciliation Act, 1996.</li>
                                    <li><strong>For users outside India:</strong> Arbitration under the rules of the American Arbitration Association (AAA) in San Francisco, California, United States.</li>
                                </ul>
                                <p>
                                    The arbitrator&apos;s decision is final and binding.
                                </p>

                                <h3>Class Action Waiver</h3>
                                <p>
                                    <strong>You agree to resolve disputes individually and waive the right to participate in class actions.</strong>
                                </p>

                                <h3>Copyright Claims</h3>
                                <p>
                                    For copyright infringement claims, contact our designated agent:
                                </p>
                                <address className="not-italic text-sm">
                                    Copyright Agent, MyNextBlog<br />
                                    TCP Khaprail<br />
                                    Siliguri, West Bengal 734009<br />
                                    India<br />
                                    <a href="mailto:dmca@mynextblog.com">dmca@mynextblog.com</a>
                                </address>
                            </section>

                            {/* 13. General Provisions */}
                            <section>
                                <h2 id="general">13. General Provisions</h2>
                                <ul>
                                    <li><strong>Entire Agreement:</strong> These Terms constitute the entire agreement between you and MyNextBlog.</li>
                                    <li><strong>Severability:</strong> If any provision is found unenforceable, the remaining provisions remain in effect.</li>
                                    <li><strong>No Waiver:</strong> Our failure to enforce any right does not waive that right.</li>
                                    <li><strong>Assignment:</strong> You may not assign these Terms. We may assign them to an affiliate or successor.</li>
                                    <li><strong>Updates:</strong> We may update these Terms with 30 days&apos; notice for material changes.</li>
                                </ul>

                                <h3>Contact Us</h3>
                                <p>
                                    Questions about these Terms? Contact us:
                                </p>
                                <address className="not-italic">
                                    <strong>MyNextBlog</strong><br />
                                    TCP Khaprail<br />
                                    Siliguri, West Bengal 734009<br />
                                    India<br />
                                    <a href="mailto:legal@mynextblog.com">legal@mynextblog.com</a>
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
