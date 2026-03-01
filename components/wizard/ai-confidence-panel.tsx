"use client"

import { motion } from "framer-motion"
import { Target, BookOpen, Fingerprint, Shield, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ConfidenceScore {
    name: string
    score: number
    icon: React.ElementType
    color: string
    description: string
}

interface AIConfidencePanelProps {
    seoScore?: number
    readabilityScore?: number
    originalityScore?: number
    factCheckScore?: number
}

export function AIConfidencePanel({
    seoScore = 85,
    readabilityScore = 92,
    originalityScore = 97,
    factCheckScore = 88
}: AIConfidencePanelProps) {
    const scores: ConfidenceScore[] = [
        {
            name: "SEO Score",
            score: seoScore,
            icon: Target,
            color: seoScore >= 80 ? "text-green-500" : seoScore >= 60 ? "text-amber-500" : "text-red-500",
            description: "Keyword optimization",
        },
        {
            name: "Readability",
            score: readabilityScore,
            icon: BookOpen,
            color: readabilityScore >= 80 ? "text-green-500" : readabilityScore >= 60 ? "text-amber-500" : "text-red-500",
            description: "Grade 8 reading level",
        },
        {
            name: "Originality",
            score: originalityScore,
            icon: Fingerprint,
            color: originalityScore >= 80 ? "text-green-500" : originalityScore >= 60 ? "text-amber-500" : "text-red-500",
            description: "Unique content",
        },
        {
            name: "Fact Check",
            score: factCheckScore,
            icon: Shield,
            color: factCheckScore >= 80 ? "text-green-500" : factCheckScore >= 60 ? "text-amber-500" : "text-red-500",
            description: "Verified claims",
        },
    ]

    const CircularProgress = ({ score, color }: { score: number; color: string }) => {
        const size = 56
        const strokeWidth = 5
        const radius = (size - strokeWidth) / 2
        const circumference = radius * 2 * Math.PI
        const offset = circumference - (score / 100) * circumference

        return (
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="-rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        className="text-muted/20"
                    />
                    <motion.circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={color}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold">{score}</span>
                </div>
            </div>
        )
    }

    const averageScore = Math.round((seoScore + readabilityScore + originalityScore + factCheckScore) / 4)

    return (
        <Card>
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        AI Confidence
                    </CardTitle>
                    <div className={`text-sm font-semibold ${averageScore >= 80 ? 'text-green-500' : averageScore >= 60 ? 'text-amber-500' : 'text-red-500'
                        }`}>
                        {averageScore}% Overall
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-4 gap-4">
                    {scores.map((item) => {
                        const Icon = item.icon
                        return (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col items-center text-center"
                            >
                                <CircularProgress score={item.score} color={item.color} />
                                <div className="mt-2">
                                    <div className="flex items-center justify-center gap-1 text-xs font-medium">
                                        <Icon className={`w-3 h-3 ${item.color}`} />
                                        {item.name}
                                    </div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5">
                                        {item.description}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
