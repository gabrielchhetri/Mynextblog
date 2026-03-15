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
        if (!t) return "No Plan"
        if (t === "starter" || t === "starter_ltd") return "Starter"
        if (t === "pro" || t === "pro_ltd") return "Pro"
        if (t === "agency" || t === "agency_ltd") return "Agency"
        if (t === "trial") return "Trial"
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
            name: "Starter",
            price: "$39",
            comparePrice: "$97",
            badge: "Lifetime Deal",
            desc: "For solo creators & niche site builders",
            features: [
                "150 Lifetime Credits",
                "AI Images (FLUX Schnell + Ideogram v2)",
                "All 6 Native Languages",
                "2 Workspaces, 1 User",
                "Content Repurposing (Blog to Social)",
            ],
        },
        {
            name: "Pro",
            price: "$79",
            comparePrice: "$197",
            badge: "Most Popular",
            desc: "For professional content sites & teams",
            features: [
                "500 Lifetime Credits",
                "Premium AI Images (FLUX Dev + Ideogram v2)",
                "5 Workspaces, 5 Users",
                "Brand Voice Profiles (3 Voices)",
                "Bulk Generation (Up to 5 Posts)",
                "Content Repurposing + Calendar",
                "Priority Support"
            ],
            popular: true
        },
        {
            name: "Agency",
            price: "$149",
            comparePrice: "$397",
            badge: "Limited Spots",
            desc: "For agencies & large content operations",
            features: [
                "1,500 Lifetime Credits",
                "Premium AI Images (FLUX Pro + Ideogram v2)",
                "25 Workspaces, 25 Users",
                "10 Brand Voices",
                "Bulk Generation (Up to 25 Posts)",
                "White-Label + API Access (Beta)",
                "Dedicated Onboarding Call"
            ],
        }
    ]

    return (
        <div className="space-y-12 pb-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet/10 border border-violet/20 text-violet text-xs font-bold uppercase tracking-widest animate-pulse">
                    <Sparkles className="w-3 h-3" />
                    Limited Lifetime Launch
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-linear-to-b from-ink to-ink/50 bg-clip-text text-transparent">
                    Unlock Unlimited Potential
                </h2>
                <p className="text-lg text-ink-muted">
                    No monthly fees. Pay once, use forever.
                    <span className="block font-medium text-ink mt-2">The only AI content engine with deep research and native multilingual support.</span>
                </p>

                {/* Trial CTA */}
                <div className="pt-6">
                    <div className="p-1 rounded-2xl bg-linear-to-r from-violet/20 via-purple-500/20 to-violet/20 inline-block">
                        <div className="px-6 py-3 rounded-xl bg-bg flex items-center gap-6 border border-border shadow-lg">
                            <div className="text-left">
                                <p className="text-sm font-bold">$1 TRIAL</p>
                                <p className="text-xs text-ink-muted italic">7 Days • 17 Credits • Try the Full Workflow</p>
                            </div>
                            <Button
                                size="sm"
                                className="rounded-lg h-9 bg-violet"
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
                            <div className={`relative h-full p-8 rounded-3xl border transition-all duration-500 flex flex-col bg-white ${plan.popular
                                ? 'border-violet shadow-[0_0_50px_rgba(139,92,246,0.1)] ring-1 ring-violet/20'
                                : 'hover:border-violet/30 border-border'
                                }`}>
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <div className="bg-violet text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                                            Recommended
                                        </div>
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-ink-muted/60 mb-2">{plan.name}</h3>
                                    {plan.comparePrice && (
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-base text-ink-muted/40 line-through font-bold">{plan.comparePrice}</span>
                                            <span className="text-[9px] font-black uppercase tracking-wider bg-teal/10 text-teal border border-teal/20 px-1.5 py-0.5 rounded-full">
                                                Save {Math.round(((parseInt(plan.comparePrice.replace('$', '')) - parseInt(plan.price.replace('$', ''))) / parseInt(plan.comparePrice.replace('$', ''))) * 100)}%
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex items-baseline gap-1">
                                        <motion.span
                                            key={plan.price}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-5xl font-black tracking-tightest"
                                        >
                                            {plan.price}
                                        </motion.span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-ink-muted/40 ml-1">USD</span>
                                    </div>
                                    <p className="text-xs font-bold text-ink-muted mt-4 leading-relaxed">{plan.desc}</p>
                                </div>

                                <ul className="space-y-4 mb-10 flex-1">
                                    {plan.features.map((feat, fI) => (
                                        <li key={fI} className="flex items-center gap-3 group/feat">
                                            <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover/feat:scale-110 ${plan.popular ? 'bg-violet/20' : 'bg-green/10'}`}>
                                                <Check className={`h-3 w-3 ${plan.popular ? 'text-violet' : 'text-green'}`} />
                                            </div>
                                            <span className="text-xs font-bold text-ink/80">{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    size="lg"
                                    variant={plan.popular ? "default" : "outline"}
                                    className={cn(
                                        "w-full rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] transition-all duration-300",
                                        plan.popular ? 'shadow-2xl shadow-violet/20 hover:-translate-y-1' : 'border-border hover:bg-surface-2'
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
