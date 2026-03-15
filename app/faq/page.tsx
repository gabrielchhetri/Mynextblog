import { Metadata } from 'next'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
    title: 'FAQ - Frequently Asked Questions About MyNextBlog',
    description: 'Common questions about AI blog writing with Claude Sonnet 4.6, FLUX image generation, multi-platform publishing, pricing, and features.',
    alternates: {
        canonical: 'https://mynextblog.com/faq',
    },
}

const faqs = [
    {
        question: "What AI models does MyNextBlog use?",
        answer: "MyNextBlog uses the latest AI technology: Claude Sonnet 4.6 (Anthropic's flagship model) for content writing, Claude Haiku 4.5 for research and SEO optimization, FLUX AI models (Schnell/Dev/Pro) for image generation, and Ideogram v2 for images with text. Each model is specifically chosen for its task to deliver the best quality."
    },
    {
        question: "How does MyNextBlog compare to Jasper and Copy.ai?",
        answer: "MyNextBlog differs from Jasper and Copy.ai by offering end-to-end publishing automation. While Jasper and Copy.ai focus primarily on content generation, MyNextBlog handles the complete workflow: AI research with Claude Haiku, writing with Claude Sonnet 4.6, FLUX AI image generation, SEO optimization, and direct publishing to WordPress, Ghost, Medium, and other platforms. This eliminates the need to copy-paste content between tools and saves 5-10 hours per week."
    },
    {
        question: "Can MyNextBlog publish directly to WordPress?",
        answer: "Yes, MyNextBlog integrates natively with WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn. You can publish AI-generated content directly from the platform without manual copy-pasting or complex API setup. Simply connect your accounts once, and MyNextBlog handles the rest."
    },
    {
        question: "What makes MyNextBlog better for bloggers than other AI writing tools?",
        answer: "MyNextBlog is purpose-built for complete blog automation. Unlike general AI writing assistants, it uses Claude Sonnet 4.6 for superior content quality, automatically generates relevant images with FLUX AI or Ideogram v2, optimizes for SEO, handles multi-platform publishing, and includes content calendar management. The platform combines all steps, from AI research to publishing, in one seamless workflow."
    },
    {
        question: "Does MyNextBlog work for SEO content?",
        answer: "Yes, MyNextBlog includes built-in SEO optimization powered by Claude Haiku 4.5. It generates optimized meta descriptions, suggests keywords, analyzes readability, and structures content for search engines. All Claude Sonnet 4.6 generated content follows SEO best practices for headings, internal linking, and natural keyword placement while maintaining engaging, readable writing."
    },
    {
        question: "How much does MyNextBlog cost compared to competitors?",
        answer: "MyNextBlog offers lifetime deals: Starter at $39 (150 credits), Pro at $79 (500 credits), and Agency at $149 (1,500 credits). One-time payment, lifetime access. In comparison, Jasper starts at $39/month and Copy.ai at $29/month. Our lifetime pricing saves users $468+ per year with no recurring fees. When you run out of credits, simply purchase affordable credit packs instead of paying monthly subscriptions."
    },
    {
        question: "What is a credit in MyNextBlog?",
        answer: "Credits are consumed per AI action in the blog generation pipeline: research costs 2 credits, writing costs 8 credits, each image costs 3 credits, and SEO optimization costs 1 credit. A full blog post with 1 image = 14 credits. When you purchase a plan, you get a lifetime allocation: Starter gets 150 credits (~10 posts), Pro gets 500 credits (~35 posts), and Agency gets 1,500 credits (~107 posts). Credits never expire but don't refresh monthly. Purchase credit packs when you need more."
    },
    {
        question: "Do credits refresh monthly or expire?",
        answer: "No, all credits are lifetime and never expire. However, they also don't refresh monthly. This means if you purchase the Starter plan with 150 credits, you have 150 credits to use anytime, but once they're gone, you'll need to purchase additional credit packs to continue generating content. This is a one-time payment model, not a subscription."
    },
    {
        question: "How does the AI image generation work?",
        answer: "MyNextBlog uses intelligent image generation. First, Claude Haiku 4.5 analyzes your blog content to determine if text is needed (for 'Top 10' lists, quotes, statistics). If text is required, we use Ideogram v2. If not, we use tier-appropriate FLUX models: FLUX Schnell (Starter), FLUX Dev (Pro), or FLUX Pro (Agency). All images are automatically generated in 16:9 format, optimized for blog headers."
    },
    {
        question: "Can I use MyNextBlog with a team?",
        answer: "Yes, MyNextBlog includes team collaboration features. Workspaces scale by tier: Starter gets 2 workspaces (1 user), Pro gets 5 workspaces (5 users), and Agency gets 25 workspaces (25 users). Pro and Agency plans include team collaboration, approval workflows, and the ability to manage content across multiple blogs from one dashboard."
    },
    {
        question: "Which platforms does MyNextBlog support for publishing?",
        answer: "MyNextBlog supports direct publishing to WordPress, Ghost, Medium, Webflow, Hashnode, Substack, Dev.to, and LinkedIn. Each platform has native integration with no additional plugins or API configuration required. Your AI-generated content and images are automatically formatted for each platform."
    },
    {
        question: "Does MyNextBlog generate images for blog posts?",
        answer: "Yes, MyNextBlog includes built-in AI image generation using FLUX models (quality varies by tier) and Ideogram v2 for text-based images. The system automatically creates featured images that match your content. You can also upload your own images if preferred."
    },
    {
        question: "Is there a free trial?",
        answer: "Yes, MyNextBlog offers a 7-day $1 Trial with 17 credits to test the core workflow: AI research, content generation with Claude Sonnet 4.6, FLUX AI image generation, and multi-platform publishing. It's enough to create ~1 full blog post and see the quality firsthand."
    },
    {
        question: "How long does it take to generate a blog post?",
        answer: "MyNextBlog generates a complete, publish-ready blog post in 60-90 seconds. This includes AI research with Claude Haiku, content writing with Claude Sonnet 4.6, FLUX AI image generation, and SEO optimization. The entire process is automated."
    },
    {
        question: "Can MyNextBlog write in different languages?",
        answer: "Yes, MyNextBlog supports content generation in English, Spanish, Portuguese, French, German, and Hindi using Claude Sonnet 4.6. The AI writes with native-quality fluency in each language. You can switch languages for each blog post or maintain multilingual blogs."
    },
    {
        question: "What's the difference between FLUX Schnell, Dev, and Pro?",
        answer: "FLUX Schnell (Starter tier) is the fastest model, generating images in 1-4 seconds with excellent quality. FLUX Dev (Pro tier) takes 3-10 seconds with higher quality and better prompt understanding. FLUX Pro (Agency tier) is premium quality, taking 10-20 seconds with near-perfect results. All generate 16:9 blog-optimized images."
    },
    {
        question: "When does MyNextBlog use Ideogram v2 instead of FLUX?",
        answer: "MyNextBlog automatically uses Ideogram v2 when your blog content requires text in the image. Our Claude Haiku 4.5 analyzer detects this for 'Top 10' lists, quote-focused posts, statistics with percentages, step-by-step guides, and infographics. For standard visual content, we use your tier's FLUX model."
    },
    {
        question: "Can I edit the AI-generated content before publishing?",
        answer: "Absolutely! MyNextBlog includes a rich block editor where you can review and edit all Claude Sonnet 4.6 generated content before publishing. You can adjust tone, add details, regenerate sections, change images, and customize everything. The AI provides a strong foundation that you can refine to match your exact needs."
    },
    {
        question: "Does MyNextBlog replace human writers?",
        answer: "No, MyNextBlog augments human writers. Claude Sonnet 4.6 handles the time-consuming first draft, research, and structure, while you focus on adding unique insights, personal experiences, and final polish. Most users spend 5-10 minutes reviewing and customizing AI content instead of 2-3 hours writing from scratch."
    },
    {
        question: "What happens if I run out of credits?",
        answer: "You can purchase additional credit packs at any time: 30 credits ($9), 80 credits ($19), 200 credits ($39), or 500 credits ($79). Your lifetime access to the platform never expires, and you only pay for credits when you need them. No subscriptions, no monthly fees."
    },
    {
        question: "Is the lifetime deal really lifetime?",
        answer: "Yes! Pay once, use forever. This includes all current platform features (Claude Sonnet 4.6, FLUX AI, multi-platform publishing) and future platform updates. We're committed to the lifetime platform access model where you only buy credits when you need them."
    }
]

export default function FAQPage() {
    return (
        <>
            {/* FAQPage Schema for AI Models */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": faqs.map(faq => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": faq.answer
                    }
                }))
            }} />

            {/* Breadcrumb Schema */}
            <JsonLd data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://mynextblog.com"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "FAQ",
                        "item": "https://mynextblog.com/faq"
                    }
                ]
            }} />

            <div className="min-h-screen flex flex-col bg-bg">
                <Navbar />
                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="bg-linear-to-br from-ink to-ink/90 text-white py-24">
                        <div className="max-w-7xl mx-auto px-6">
                            <h1 className="text-5xl md:text-6xl font-black mb-6">
                                Frequently Asked Questions
                            </h1>
                            <p className="text-xl text-white/80 max-w-2xl">
                                Everything you need to know about MyNextBlog&apos;s AI-powered blog automation with Claude Sonnet 4.6, FLUX image generation, and multi-platform publishing.
                            </p>
                        </div>
                    </section>

                    {/* FAQ Grid */}
                    <section className="py-24 max-w-4xl mx-auto px-6">
                        <div className="space-y-6">
                            {faqs.map((faq, i) => (
                                <div
                                    key={i}
                                    className="bg-white/2 backdrop-blur-xl border border-white/6 rounded-2xl p-8 hover:border-violet/30 transition-all"
                                >
                                    <h2 className="text-xl font-black mb-4 text-ink">
                                        {faq.question}
                                    </h2>
                                    <p className="text-ink-soft leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* CTA Section */}
                        <div className="mt-16 text-center bg-linear-to-br from-violet/5 to-violet/10 rounded-2xl p-12">
                            <h2 className="text-3xl font-black mb-4">Still have questions?</h2>
                            <p className="text-ink-soft mb-6">
                                Our team is here to help you get started with AI-powered blogging.
                            </p>
                            <a
                                href="mailto:support@mynextblog.com"
                                className="inline-flex items-center justify-center h-12 px-8 font-bold rounded-xl bg-violet text-white hover:bg-violet/90 transition-colors"
                            >
                                Contact Support
                            </a>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        </>
    )
}
