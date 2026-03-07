"use client"

import { Check, CreditCard, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useMotionValue, useTransform, useMotionTemplate } from "framer-motion"
import { useState, MouseEvent } from "react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
    const x = useMotionValue(0.5)
    const y = useMotionValue(0.5)

    const rotateX = useTransform(y, [0, 1], [5, -5])
    const rotateY = useTransform(x, [0, 1], [-5, 5])

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect()
        x.set((clientX - left) / width)
        y.set((clientY - top) / height)
    }

    function handleMouseLeave() {
        x.set(0.5)
        y.set(0.5)
    }

    return (
        <motion.div
            style={{ perspective: 1000 }}
            className={`relative ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                style={{ rotateX, rotateY }}
                className="relative h-full transition-all duration-200"
            >
                <motion.div
                    className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-300 z-20 mix-blend-overlay rounded-3xl"
                    style={{
                        background: useMotionTemplate`
                            linear-gradient(
                                ${useTransform(x, v => v * 360)}deg,
                                transparent,
                                rgba(255, 255, 255, 0.1) 40%,
                                rgba(255, 255, 255, 0.4) 50%,
                                rgba(255, 255, 255, 0.1) 60%,
                                transparent
                            )
                        `,
                    }}
                />
                {children}
            </motion.div>
        </motion.div>
    )
}

interface SubscriptionPlansProps {
    activeTier?: string
}

export function SubscriptionPlans({ activeTier }: SubscriptionPlansProps) {
    const [isLoading, setIsLoading] = useState<string | null>(null)

    const normalizeTier = (t?: string) => {
        if (!t) return "No Lifetime Deal"
        if (t === "starter_ltd") return "Starter LTD"
        if (t === "pro_ltd") return "Pro LTD"
        if (t === "agency_ltd") return "Agency LTD"
        if (t === "trial") return "$1 Pro Trial"
        return t
    }

    // H-6: Derive currentPlan directly instead of syncing state via useEffect
    const currentPlan = normalizeTier(activeTier)

    const handleUpgrade = async (planName: string) => {
        setIsLoading(planName)
        // Dodo Payments Redirect Implementation will go here
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsLoading(null)
        toast.info(`Redirecting to Dodo Payments for ${planName}...`)
    }

    const plans = [
        {
            name: "Creator",
            price: "$59",
            badge: "Lifetime Deal",
            desc: "For solo bloggers & creators",
            features: [
                "100 Credits / mo",
                "Standard Research",
                "Advanced Writing Engine",
                "WordPress Integration",
            ],
        },
        {
            name: "Scale-up",
            price: "$99",
            badge: "Best Value",
            desc: "For content powerhouses & scaling teams",
            features: [
                "300 Credits / mo",
                "Deep-Dive Research",
                "Multilingual Support",
                "Full SEO Analysis",
                "Flux.1 Image Generation",
                "Priority Rendering"
            ],
            popular: true
        },
        {
            name: "Enterprise",
            price: "$199",
            badge: "Limited Spots",
            desc: "For agencies & large organizations",
            features: [
                "1,000 Credits / mo",
                "Multi-Workspace Manager",
                "Team Access (5 Members)",
                "White labeling",
                "API Access (Early Access)",
                "Dedicated 1:1 Onboarding"
            ],
        }
    ]

    return (
        <div className="space-y-12 pb-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest animate-pulse">
                    <Sparkles className="w-3 h-3" />
                    Limited Lifetime Launch
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-linear-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
                    Unlock Unlimited Potential
                </h2>
                <p className="text-lg text-muted-foreground">
                    No monthly fees. Pay once, use forever.
                    <span className="block font-medium text-foreground mt-2">The only AI content engine with deep research and native multilingual support.</span>
                </p>

                {/* Trial CTA */}
                <div className="pt-6">
                    <div className="p-1 rounded-2xl bg-linear-to-r from-primary/20 via-purple-500/20 to-primary/20 inline-block">
                        <div className="px-6 py-3 rounded-xl bg-background flex items-center gap-6 border border-white/10 shadow-lg">
                            <div className="text-left">
                                <p className="text-sm font-bold">$1 PRO TRIAL</p>
                                <p className="text-xs text-muted-foreground italic">7 Days • 15 Credits • Full Pro Features</p>
                            </div>
                            <Button
                                size="sm"
                                className="rounded-lg h-9 bg-primary"
                                onClick={() => handleUpgrade("$1 Trial")}
                            >
                                Start Trial
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan, i) => {
                    const isCurrent = currentPlan === plan.name
                    return (
                        <TiltCard
                            key={i}
                            className={`group rounded-3xl p-0 h-full ${plan.popular ? '' : ''}`}
                        >
                            <div className={`relative h-full p-8 rounded-3xl border transition-all duration-500 flex flex-col bg-white/3 backdrop-blur-xl ${plan.popular
                                ? 'border-primary shadow-[0_0_50px_rgba(var(--primary),0.1)] ring-1 ring-primary/20'
                                : 'hover:border-primary/30 border-muted/20'
                                }`}>
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <div className="bg-primary text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                                            Recommended
                                        </div>
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <motion.span
                                            key={plan.price}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-5xl font-black tracking-tightest"
                                        >
                                            {plan.price}
                                        </motion.span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 ml-1">USD</span>
                                    </div>
                                    <p className="text-xs font-bold text-muted-foreground mt-4 leading-relaxed">{plan.desc}</p>
                                </div>

                                <ul className="space-y-4 mb-10 flex-1">
                                    {plan.features.map((feat, fI) => (
                                        <li key={fI} className="flex items-center gap-3 group/feat">
                                            <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover/feat:scale-110 ${plan.popular ? 'bg-primary/20' : 'bg-green-500/10'}`}>
                                                <Check className={`h-3 w-3 ${plan.popular ? 'text-primary' : 'text-green-500'}`} />
                                            </div>
                                            <span className="text-xs font-bold text-foreground/80">{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    size="lg"
                                    variant={plan.popular ? "default" : "outline"}
                                    className={cn(
                                        "w-full rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] transition-all duration-300",
                                        plan.popular ? 'shadow-2xl shadow-primary/20 hover:-translate-y-1' : 'border-muted/30 hover:bg-muted/50'
                                    )}
                                    disabled={isCurrent || isLoading !== null}
                                    onClick={() => handleUpgrade(plan.name)}
                                >
                                    {isLoading === plan.name ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Processing...
                                        </>
                                    ) : isCurrent ? (
                                        <>
                                            <Check className="mr-2 h-3 w-3" />
                                            Active Plan
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="mr-2 h-3 w-3" />
                                            Initialize Pro Account
                                        </>
                                    )}
                                </Button>
                            </div>
                        </TiltCard>
                    )
                })}
            </div>
        </div>
    )
}
