"use client"

import Link from "next/link"
import { Sparkles } from "lucide-react"
import { motion } from "framer-motion"

interface LogoProps {
    withIcon?: boolean
    collapsed?: boolean
    className?: string
    link?: boolean
    color?: "default" | "white"
}

export function Logo({ withIcon = true, collapsed = false, className = "", link = true, color = "default" }: LogoProps) {
    const isWhite = color === "white"

    const content = (
        <div className={`flex items-center gap-3 transition-all duration-300 group/logo overflow-hidden ${className}`}>
            {collapsed ? (
                <div className="relative h-9 w-9 flex items-center justify-center shrink-0">
                    <motion.div
                        initial={false}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="h-9 w-9 rounded-xl bg-linear-to-br from-violet to-teal flex items-center justify-center shadow-[0_4px_12px_rgba(139,92,246,0.3)]"
                    >
                        <Sparkles className="h-5 w-5 text-white" />
                    </motion.div>
                </div>
            ) : (
                <div className="flex items-center gap-2.5 shrink-0">
                    {withIcon && (
                        <div className="h-9 w-9 rounded-xl bg-violet/10 border border-violet/20 flex items-center justify-center">
                            <Sparkles className="h-5 w-5 text-violet" />
                        </div>
                    )}
                    <span className={`text-xl font-display font-black tracking-tighter leading-none whitespace-nowrap ${isWhite ? "text-white" : "text-ink"}`}>
                        My<span className="bg-clip-text text-transparent bg-linear-to-r from-violet to-teal">NextBlog</span>
                    </span>
                </div>
            )}
        </div>
    )

    if (link) {
        return (
            <Link href="/" className="cursor-pointer">
                {content}
            </Link>
        )
    }

    return content
}
