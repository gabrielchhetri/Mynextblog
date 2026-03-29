"use client"

import Link from "next/link"

interface LogoProps {
    collapsed?: boolean
    className?: string
    link?: boolean
    color?: "default" | "white"
}

export function Logo({ collapsed = false, className = "", link = true, color = "default" }: LogoProps) {
    const isWhite = color === "white"

    const content = (
        <div className={`flex items-center transition-all duration-300 ${className}`}>
            {collapsed ? (
                <span
                    className={`text-[24px] font-black leading-none select-none ${isWhite ? "text-white" : "text-ink"}`}
                    style={{ fontFamily: "var(--font-logo)" }}
                >
                    Mn
                </span>
            ) : (
                <span
                    className="text-[22px] tracking-[-0.03em] leading-none whitespace-nowrap select-none"
                    style={{ fontFamily: "var(--font-logo)" }}
                >
                    <span className={`font-black ${isWhite ? "text-white" : "text-ink"}`}>My</span>
                    <span className="font-black bg-clip-text text-transparent bg-linear-to-r from-[#FBBF24] to-[#F97316]">Next</span>
                    <span className={`font-bold ${isWhite ? "text-white/60" : "text-ink/50"}`}>Blog</span>
                </span>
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
