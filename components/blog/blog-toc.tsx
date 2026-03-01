"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface BlogTOCProps {
    headings: { title: string; id: string }[]
}

export function BlogTOC({ headings }: BlogTOCProps) {
    const [activeId, setActiveId] = useState("")

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id)
                    }
                })
            },
            { rootMargin: "-100px 0px -60% 0px" }
        )

        headings.forEach(({ id }) => {
            const element = document.getElementById(id)
            if (element) observer.observe(element)
        })

        return () => observer.disconnect()
    }, [headings])

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault()
        const element = document.getElementById(id)
        if (element) {
            // Offset for fixed header
            const y = element.getBoundingClientRect().top + window.scrollY - 100
            window.scrollTo({ top: y, behavior: 'smooth' })
            setActiveId(id)
        }
    }

    if (headings.length === 0) return null

    return (
        <nav className="space-y-1 relative border-l border-muted/30 ml-2">
            {/* Progress Line */}
            <motion.div
                className="absolute left-[-1px] top-0 w-[2px] bg-primary h-6 rounded-full"
                animate={{
                    top: (() => {
                        const index = headings.findIndex(h => h.id === activeId)
                        return index !== -1 ? index * 36 : 0 // approx height of link
                    })()
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            {headings.map((heading) => (
                <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    onClick={(e) => handleClick(e, heading.id)}
                    className={`block py-2 pl-6 text-sm transition-all duration-300 border-l-2 border-transparent hover:text-primary ${activeId === heading.id
                            ? "text-primary font-medium scale-105 origin-left"
                            : "text-muted-foreground"
                        }`}
                >
                    {heading.title}
                </a>
            ))}
        </nav>
    )
}
