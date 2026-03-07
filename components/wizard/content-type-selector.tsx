"use client"

import { motion } from "framer-motion"
import { FileText, Share2, Mail, Package, Layout, Sparkles } from "lucide-react"

interface ContentType {
    id: string
    name: string
    icon: React.ElementType
    description: string
    wordRange: string
    credits: number
    color: string
}

const contentTypes: ContentType[] = [
    {
        id: "blog",
        name: "Blog Post",
        icon: FileText,
        description: "Long-form SEO-optimized article",
        wordRange: "1,500 - 3,000 words",
        credits: 1,
        color: "from-blue-500 to-blue-600",
    },
    {
        id: "social",
        name: "Social Thread",
        icon: Share2,
        description: "Engaging social media content",
        wordRange: "150 - 300 words",
        credits: 0.5,
        color: "from-pink-500 to-rose-500",
    },
    {
        id: "newsletter",
        name: "Newsletter",
        icon: Mail,
        description: "Email newsletter content",
        wordRange: "500 - 1,000 words",
        credits: 1,
        color: "from-amber-500 to-orange-500",
    },
    {
        id: "product",
        name: "Product Copy",
        icon: Package,
        description: "Product descriptions & sales copy",
        wordRange: "200 - 500 words",
        credits: 0.5,
        color: "from-green-500 to-emerald-500",
    },
    {
        id: "landing",
        name: "Landing Page",
        icon: Layout,
        description: "Conversion-focused page copy",
        wordRange: "800 - 1,500 words",
        credits: 1,
        color: "from-purple-500 to-violet-500",
    },
]

interface ContentTypeSelectorProps {
    selectedType: string
    onSelect: (type: string) => void
}

export function ContentTypeSelector({ selectedType, onSelect }: ContentTypeSelectorProps) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>What are you creating?</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {contentTypes.map((type) => {
                    const Icon = type.icon
                    const isSelected = selectedType === type.id

                    return (
                        <motion.button
                            key={type.id}
                            onClick={() => onSelect(type.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative p-4 rounded-xl border-2 transition-all text-left ${isSelected
                                    ? 'border-primary bg-primary/5 shadow-lg'
                                    : 'border-white/6 hover:border-primary/50 bg-white/3'
                                }`}
                        >
                            {/* Icon */}
                            <div className={`w-10 h-10 rounded-lg bg-linear-to-br ${type.color} flex items-center justify-center mb-3`}>
                                <Icon className="w-5 h-5 text-white" />
                            </div>

                            {/* Content */}
                            <h3 className="font-semibold text-sm mb-1">{type.name}</h3>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                                {type.description}
                            </p>

                            {/* Credits badge */}
                            <div className="mt-2 inline-flex items-center gap-1 text-xs bg-white/6 px-2 py-0.5 rounded-full">
                                <Sparkles className="w-3 h-3" />
                                {type.credits} credit{type.credits !== 1 ? 's' : ''}
                            </div>

                            {/* Selected indicator */}
                            {isSelected && (
                                <motion.div
                                    layoutId="selectedIndicator"
                                    className="absolute top-2 right-2 w-3 h-3 rounded-full bg-primary"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </motion.button>
                    )
                })}
            </div>
        </div>
    )
}

export { contentTypes }
export type { ContentType }
