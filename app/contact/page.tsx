"use client"

import { Navbar } from "@/components/landing/navbar"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { ContactForm } from "@/components/contact/contact-form"
import { Mail, MapPin, Twitter, Github, MessageSquare, ArrowRight, HelpCircle } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function ContactPage() {
    const faqs = [
        {
            question: "What is the typical response time?",
            answer: "We aim to respond to all support inquiries within 24 hours. For Enterprise customers, we offer varying SLAs including 1-hour dedicated support."
        },
        {
            question: "Do you offer custom integrations?",
            answer: "Yes! Our Enterprise plan includes a dedicated solutions engineer who will help you integrate MyNextBlog into your existing CMS (WordPress, Webflow, Contentful, etc.)."
        },
        {
            question: "Where is MyNextBlog based?",
            answer: "We are a distributed remote-first team, with our headquarters physically located in San Francisco, CA."
        },
        {
            question: "Can I request a demo?",
            answer: "Absolutely. Fill out the form below and select 'Enterprise Sales' as the subject to book a personalized walkthrough with our team."
        }
    ]

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
            <Navbar />

            <section className="pt-32 pb-10 container mx-auto px-6 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start pt-10">

                    {/* Left Column: Info & Content */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
                                Scale your reach,<br />
                                <span className="bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent">natively.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-lg">
                                Whether you have a question about our API, need a custom Enterprise plan, or just want to say hello, our team is ready to answer.
                            </p>
                        </motion.div>

                        <div className="space-y-8 mb-20">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex items-start gap-4 p-6 rounded-2xl bg-white/3 backdrop-blur-xl border border-white/6 hover:bg-muted/80 transition-colors"
                            >
                                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email Us</h3>
                                    <p className="text-muted-foreground text-sm mb-2">For general inquiries and support.</p>
                                    <a href="mailto:support@mynextblog.com" className="text-primary font-medium hover:underline">support@mynextblog.com</a>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex items-start gap-4 p-6 rounded-2xl bg-white/3 backdrop-blur-xl border border-white/6 hover:bg-muted/80 transition-colors"
                            >
                                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <HelpCircle className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Help Center</h3>
                                    <p className="text-muted-foreground text-sm mb-2">Browse our documentation and tutorials.</p>
                                    <Link href="/docs" className="text-primary font-medium hover:underline inline-flex items-center">
                                        Visit Docs <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        {/* FAQ Section */}
                        <div className="mb-20">
                            <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
                            <Accordion type="single" collapsible className="w-full">
                                {faqs.map((faq, i) => (
                                    <AccordionItem key={i} value={`item-${i}`}>
                                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative"
                    >
                        {/* Form Glow */}
                        <div className="absolute -top-20 -right-20 w-100 h-100 bg-primary/20 rounded-full blur-[100px] pointer-events-none -z-10" />

                        <div className="bg-white/3 backdrop-blur-xl border border-white/6 rounded-3xl p-8 md:p-10 shadow-2xl shadow-primary/5">
                            <h3 className="text-2xl font-bold mb-2">Send us a message</h3>
                            <p className="text-muted-foreground mb-8">Fill out the form below and we&apos;ll get back to you shortly.</p>
                            <ContactForm />
                        </div>
                    </motion.div>

                </div>
            </section>

            <CTA />
            <Footer />
        </div>
    )
}

