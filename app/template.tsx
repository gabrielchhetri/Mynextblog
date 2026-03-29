"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { sounds } from "@/lib/sounds"

export default function Template({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        sounds.navigate()
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    )
}
