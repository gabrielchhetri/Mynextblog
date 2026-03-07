import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { AlertCircle, Search, Image as ImageIcon, CreditCard, Ban } from "lucide-react"

const problems = [
    {
        icon: Ban,
        title: "It sounds AI-written",
        desc: "Jasper and Writesonic start with a blank prompt and generate generic filler. The output is recognisable from the first sentence. It ranks poorly, converts worse, and embarrasses your brand."
    },
    {
        icon: Search,
        title: "No real research",
        desc: "Most tools skip the research step entirely. You still have to open 10 tabs, take notes, summarise sources, and paste context in manually, defeating the purpose of AI automation."
    },
    {
        icon: ImageIcon,
        title: "No images, or bad ones",
        desc: "Stock photos are generic. Generating images separately means context-free results and extra steps. Most AI writing tools do not even try."
    },
    {
        icon: CreditCard,
        title: "$50–$100 every month",
        desc: "Jasper costs $125/month. Writesonic $99. Surfer SEO $89. You pay whether you publish 30 posts or 0. The subscriptions pile up. The ROI is unclear."
    }
]

export function Problem() {
    const [currentFrame, setCurrentFrame] = useState(1)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFrame((prev) => (prev % 10) + 1)
        }, 150)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="py-24 md:py-32 bg-[#0A0D14] text-white relative overflow-hidden">
            {/* Background Mesh/Blobs for depth */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-24">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-4 block">The Problem</span>
                    <h2 className="text-3xl md:text-5xl lg:text-5xl font-black tracking-tighter mb-6 leading-[1.1]">
                        AI content tools promise a lot.<br />
                        <span className="text-white/60">Most deliver generic output.</span>
                    </h2>
                    <p className="text-lg text-white/50 leading-relaxed max-w-2xl mx-auto">
                        You&apos;ve tried the alternatives. The output sounds like it was written by someone who read about your topic but never lived it. That&apos;s because it was: by a model with no real research, no context, and no pipeline.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16 mb-16">
                    {/* Animated Broken Robot Piece */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative bg-black rounded-[40px] overflow-hidden border border-white/5 shadow-2xl"
                    >
                        <div className="aspect-video relative group">
                             <img 
                                src={`/3D elements/Failed AI Output-${currentFrame}.png`} 
                                alt="Failed AI Illustration"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                            <div className="absolute inset-x-0 bottom-0 p-8">
                                <span className="inline-block px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest mb-2">
                                    Competitor Output
                                </span>
                                <p className="text-sm font-bold text-white/80">
                                    Generic filler, hallucinated facts, and zero research.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Problem Cards */}
                    <div className="w-full lg:w-1/2 grid sm:grid-cols-2 gap-4">
                        {problems.map((problem, i) => {
                            const Icon = problem.icon
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/[0.08] hover:border-white/10 transition-all group"
                                >
                                    <div className="mb-4 h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <h4 className="text-lg font-bold mb-2">{problem.title}</h4>
                                    <p className="text-sm text-white/40 leading-relaxed">
                                        {problem.desc}
                                    </p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Final Quote Box */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto rounded-[40px] bg-gradient-to-br from-red-600/20 to-purple-600/20 p-12 text-center border border-white/5"
                >
                    <h3 className="text-2xl md:text-3xl font-black mb-4">
                        Stop paying for AI that creates more work than it saves.
                    </h3>
                    <p className="text-white/60">
                        MyNextBlog was built by blog owners for blog owners. We don&apos;t just generate text; we automate the entire pipeline.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
