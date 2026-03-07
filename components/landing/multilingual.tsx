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
        <section className="py-24 md:py-32 bg-white/2 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4 block">Multilingual Support</span>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-8 leading-[1.1]">
                            Your competitors only <br />
                            <span className="text-muted-foreground/80">write in English.</span>
                        </h2>
                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-10">
                            <p>
                                No other AI blog tool on the market produces native-quality content in Spanish, French, German, Portuguese (Brazil), and Hindi at the same time, in a single pipeline, at no extra cost per post.
                            </p>
                            <p>
                                MyNextBlog does not translate your English post. Claude Haiku researches in your target language. Claude Sonnet writes in your target language. The SEO audit runs in your target language. The output is native because it was never English to begin with.
                            </p>
                        </div>

                        <div className="p-8 rounded-3xl bg-white/3 backdrop-blur-xl border border-white/6 shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                                <Globe className="h-12 w-12" />
                            </div>
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-4">Market Opportunity</p>
                            <p className="text-foreground/80 font-medium leading-relaxed">
                                485M+ Spanish speakers. 280M+ French speakers. 215M+ Brazilian Portuguese speakers. 600M+ Hindi speakers. All currently underserved by AI writing tools that produce awkward, obviously-translated content. MyNextBlog is the first tool built to serve all of them natively.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {languages.map((lang, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 rounded-2xl bg-white/3 backdrop-blur-xl border border-white/6 text-center hover:border-primary/30 transition-all group shadow-sm flex flex-col justify-center"
                            >
                                <span className="text-4xl mb-3 block">{lang.flag}</span>
                                <span className="font-bold block text-foreground group-hover:text-primary transition-colors">{lang.name}</span>
                                <span className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter mt-1">{lang.market}</span>
                            </motion.div>
                        ))}
                    </div>
                    <div className="lg:col-span-2 mt-8 text-center text-sm font-bold text-muted-foreground/60 bg-white/3 backdrop-blur-sm py-4 rounded-2xl border border-dashed border-white/6">
                        Same credit cost for all languages. A full post with 1 image costs 14 credits, regardless of whether it&apos;s in English, Spanish, French, German, Portuguese, or Hindi.
                    </div>
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-150 w-150 bg-primary/5 blur-[120px] rounded-full" />
        </section>
    )
}
