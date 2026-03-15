"use client"

import Link from "next/link"
import Image from "next/image"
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
        <div className={`flex items-center gap-3 transition-all duration-300 group/logo ${className}`}>
            {collapsed ? (
                <div className="relative h-9 w-9 flex items-center justify-center shrink-0">
                    <motion.div
                        initial={false}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="h-9 w-9 rounded-xl overflow-hidden"
                    >
                        <Image
                            src="/logo-mark.webp"
                            alt="MyNextBlog"
                            width={72}
                            height={72}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            ) : (
                <div className="flex items-center gap-2.5 shrink-0">
                    {withIcon && (
                        <div className="h-9 w-9 rounded-xl overflow-hidden flex items-center justify-center">
                            <Image
                                src="/logo-mark.webp"
                                alt="MyNextBlog"
                                width={72}
                                height={72}
                                className="w-full h-full object-cover"
                            />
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
