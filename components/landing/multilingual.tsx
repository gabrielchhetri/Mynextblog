"use client"

import { motion } from "framer-motion"
import { Globe } from "lucide-react"

const languages = [
    { flag: "🇬🇧", name: "English", market: "2B+ Speakers" },
    { flag: "🇪🇸", name: "Spanish", market: "485M+ Speakers" },
    { flag: "🇫🇷", name: "French", market: "280M+ Speakers" },
    { flag: "🇩🇪", name: "German", market: "135M+ Speakers" },
    { flag: "🇧🇷", name: "Portuguese", market: "215M+ Speakers" },
    { flag: "🇮🇳", name: "Hindi", market: "600M+ Speakers" }
]

export function Multilingual() {
    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-teal/60 mb-3 block">Multilingual</span>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 leading-[1.08] font-display">
                            Your competitors only{" "}
                            <span className="text-ink-muted">write in English.</span>
                        </h2>
                        <div className="space-y-4 text-base text-ink-soft leading-relaxed mb-8">
                            <p>
                                No other AI blog tool produces native-quality content in 6 languages simultaneously, in one pipeline, at no extra cost.
                            </p>
                            <p>
                                Claude researches in your target language. Claude writes in your target language. The SEO audit runs in your target language. The output is native because it was never English to begin with.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-white/2 border border-white/6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-5">
                                <Globe className="h-16 w-16" />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-widest text-teal mb-3">Market Opportunity</p>
                            <p className="text-sm text-ink-soft leading-relaxed">
                                485M+ Spanish, 280M+ French, 215M+ Portuguese, 600M+ Hindi speakers — all underserved by AI tools that produce obviously-translated content.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {languages.map((lang, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="p-5 rounded-xl bg-white/2 border border-white/6 text-center hover:border-teal/20 transition-colors flex flex-col justify-center"
                            >
                                <span className="text-3xl mb-2 block">{lang.flag}</span>
                                <span className="font-bold text-sm block">{lang.name}</span>
                                <span className="text-[10px] text-ink-muted font-semibold uppercase tracking-wider mt-0.5">{lang.market}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="lg:col-span-2 text-center text-sm text-ink-muted bg-white/2 border border-dashed border-white/6 py-3.5 rounded-xl">
                        Same credit cost for all 6 languages. A full post with 1 image = 14 credits.
                    </div>
                </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-150 w-150 bg-teal/5 blur-[120px] rounded-full" />
        </section>
    )
}
