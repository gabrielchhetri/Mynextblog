"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Home } from "lucide-react"

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-bg px-6 relative overflow-x-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet/[0.03] rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo/[0.03] rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center max-w-2xl relative z-10">
                {/* Floating 404 */}
                <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <p className="text-[7rem] sm:text-[9rem] leading-none font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-violet via-indigo to-teal select-none">
                        404
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                >
                    <h1 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">
                        Lost in the content pipeline
                    </h1>
                    <p className="mt-3 text-ink-soft text-[15px] leading-relaxed max-w-sm mx-auto">
                        This page doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-8 flex items-center justify-center gap-3"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-ink/10 hover:bg-ink/90 active:scale-[0.97] dark-btn transition-all duration-200"
                    >
                        <Home className="w-4 h-4" />
                        Go home
                    </Link>
                    <button
                        onClick={() => history.back()}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-2 border border-black/[0.06] px-6 py-2.5 text-sm font-semibold text-ink hover:bg-surface-3 active:scale-[0.97] transition-all duration-200 cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go back
                    </button>
                </motion.div>
            </div>
        </div>
    )
}
