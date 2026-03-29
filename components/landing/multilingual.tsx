"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const languages = [
    { flag: "🇬🇧", name: "English" },
    { flag: "🇪🇸", name: "Spanish" },
    { flag: "🇫🇷", name: "French" },
    { flag: "🇩🇪", name: "German" },
    { flag: "🇧🇷", name: "Portuguese" },
    { flag: "🇮🇳", name: "Hindi" },
]

export function Multilingual() {
    const router = useRouter()

    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    {/* Left — Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display font-bold text-3xl md:text-[2.75rem] leading-[1.15] tracking-tight text-ink mb-5">
                            Stay connected
                            <br />across every place
                            <br />your audience
                            <br />reads.
                        </h2>
                        <p className="text-ink-soft text-[15px] leading-relaxed mb-8 max-w-md">
                            Publish to WordPress, Ghost, Medium, and more. Write natively in 6 languages — no translation layer needed.
                        </p>

                        <Button
                            onClick={() => router.push("/signup")}
                            className="h-11 px-7 rounded-full font-semibold text-sm bg-ink hover:bg-ink/90 text-white shadow-sm transition-all duration-200 dark-btn"
                        >
                            Start $1 Trial
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </motion.div>

                    {/* Right — Platform cards */}
                    <div className="grid grid-cols-2 gap-5">
                        {/* Large platform cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl border border-black/[0.06] p-6 flex flex-col items-center justify-center text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-surface-2 flex items-center justify-center mb-4">
                                <span className="text-2xl font-bold text-ink">W</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">WordPress</h3>
                            <p className="text-xs text-ink-muted">Native REST API Publishing</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl border border-black/[0.06] p-6 flex flex-col items-center justify-center text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-surface-2 flex items-center justify-center mb-4">
                                <span className="text-2xl font-bold text-ink">M</span>
                            </div>
                            <h3 className="font-bold text-sm mb-1">Medium</h3>
                            <p className="text-xs text-ink-muted">Direct Cross-Posting</p>
                        </motion.div>

                        {/* Language flags row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="col-span-2 bg-surface-2/60 rounded-2xl p-5"
                        >
                            <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-3">6 Native Languages</p>
                            <div className="flex items-center gap-3 flex-wrap">
                                {languages.map((lang) => (
                                    <div key={lang.name} className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 border border-black/[0.04]">
                                        <span className="text-sm">{lang.flag}</span>
                                        <span className="text-xs font-medium text-ink-soft">{lang.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
