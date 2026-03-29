"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion"

/**
 * Interactive AI Robot mascot — eyes + head track the mouse cursor.
 * Built entirely with CSS divs + framer-motion transforms. Zero deps added.
 */
export function AIRobot({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const prefersReducedMotion = useReducedMotion()

    // Raw mouse position relative to container center (−1 to 1)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smoothed values
    const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 })
    const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 })

    // Head transforms — subtle tilt
    const headRotateY = useTransform(smoothX, [-1, 1], [-12, 12])
    const headRotateX = useTransform(smoothY, [-1, 1], [8, -8])
    const headX = useTransform(smoothX, [-1, 1], [-6, 6])
    const headY = useTransform(smoothY, [-1, 1], [-3, 3])

    // Eye pupil transforms — eyes follow cursor more aggressively
    const pupilX = useTransform(smoothX, [-1, 1], [-4, 4])
    const pupilY = useTransform(smoothY, [-1, 1], [-3, 3])

    // Body slight lean
    const bodyRotateY = useTransform(smoothX, [-1, 1], [-4, 4])
    const bodyRotateX = useTransform(smoothY, [-1, 1], [2, -2])

    // Antenna wobble
    const antennaRotate = useTransform(smoothX, [-1, 1], [-15, 15])

    // Arm tracking
    const leftArmRotate = useTransform(smoothX, [-1, 1], [5, -10])
    const rightArmRotate = useTransform(smoothX, [-1, 1], [10, -5])

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!containerRef.current || prefersReducedMotion) return
        const rect = containerRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        // Normalize to −1..1 within a generous radius
        const nx = Math.max(-1, Math.min(1, (e.clientX - centerX) / 400))
        const ny = Math.max(-1, Math.min(1, (e.clientY - centerY) / 400))
        mouseX.set(nx)
        mouseY.set(ny)
    }, [mouseX, mouseY, prefersReducedMotion])

    const handleMouseLeave = useCallback(() => {
        mouseX.set(0)
        mouseY.set(0)
    }, [mouseX, mouseY])

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        return () => window.removeEventListener("mousemove", handleMouseMove)
    }, [handleMouseMove])

    // Blink effect
    const [isBlinking, setIsBlinking] = useState(false)
    useEffect(() => {
        const blink = () => {
            setIsBlinking(true)
            setTimeout(() => setIsBlinking(false), 150)
        }
        const interval = setInterval(blink, 3500 + Math.random() * 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div
            ref={containerRef}
            onMouseLeave={handleMouseLeave}
            className={`relative select-none ${className}`}
            style={{ perspective: "600px" }}
        >
            {/* Glow underneath robot */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-violet/20 blur-2xl rounded-full pointer-events-none" />

            {/* Robot container — floating animation */}
            <motion.div
                animate={prefersReducedMotion ? {} : {
                    y: [0, -8, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="relative"
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* === BODY === */}
                <motion.div
                    style={{
                        rotateY: bodyRotateY,
                        rotateX: bodyRotateX,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative flex flex-col items-center"
                >
                    {/* Antenna */}
                    <motion.div
                        style={{ rotate: antennaRotate }}
                        className="relative z-10 mb-[-2px] flex flex-col items-center origin-bottom"
                    >
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-teal to-green shadow-lg shadow-teal/30 glow-pulse-teal" />
                        <div className="w-[2px] h-4 bg-gradient-to-b from-teal/60 to-white/20 rounded-full" />
                    </motion.div>

                    {/* Head */}
                    <motion.div
                        style={{
                            rotateY: headRotateY,
                            rotateX: headRotateX,
                            x: headX,
                            y: headY,
                            transformStyle: "preserve-3d",
                        }}
                        className="relative z-20"
                    >
                        {/* Head shape */}
                        <div className="w-28 h-24 rounded-[28px] bg-gradient-to-b from-[#1E1E3A] to-[#16162A] border border-white/[0.08] shadow-xl shadow-black/30 relative overflow-hidden">
                            {/* Head shine */}
                            <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-white/[0.06] to-transparent rounded-t-[28px]" />

                            {/* Face plate */}
                            <div className="absolute inset-3 top-4 bottom-5 rounded-[18px] bg-[#12122A]/80 border border-white/[0.04] flex items-center justify-center gap-4">
                                {/* Left eye */}
                                <div className="relative w-8 h-8 rounded-full bg-gradient-to-b from-[#1a1a3a] to-[#0e0e20] border border-white/[0.06] flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet/20 to-transparent" />
                                    <motion.div
                                        style={{ x: pupilX, y: pupilY }}
                                        className="relative"
                                    >
                                        <div
                                            className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-violet to-indigo shadow-md shadow-violet/40 transition-all duration-150"
                                            style={{
                                                height: isBlinking ? "1px" : "14px",
                                            }}
                                        />
                                        {/* Eye highlight */}
                                        {!isBlinking && (
                                            <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-white/70" />
                                        )}
                                    </motion.div>
                                </div>

                                {/* Right eye */}
                                <div className="relative w-8 h-8 rounded-full bg-gradient-to-b from-[#1a1a3a] to-[#0e0e20] border border-white/[0.06] flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal/15 to-transparent" />
                                    <motion.div
                                        style={{ x: pupilX, y: pupilY }}
                                        className="relative"
                                    >
                                        <div
                                            className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-teal to-green shadow-md shadow-teal/40 transition-all duration-150"
                                            style={{
                                                height: isBlinking ? "1px" : "14px",
                                            }}
                                        />
                                        {!isBlinking && (
                                            <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-white/70" />
                                        )}
                                    </motion.div>
                                </div>
                            </div>

                            {/* Mouth — small LED strip */}
                            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-[3px]">
                                {[0.4, 0.7, 1, 0.7, 0.4].map((opacity, i) => (
                                    <div
                                        key={i}
                                        className="w-1.5 h-1 rounded-full bg-violet"
                                        style={{ opacity }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Ear accents */}
                        <div className="absolute top-6 -left-1.5 w-2 h-5 rounded-full bg-gradient-to-b from-violet/30 to-violet/10 border border-white/[0.04]" />
                        <div className="absolute top-6 -right-1.5 w-2 h-5 rounded-full bg-gradient-to-b from-teal/30 to-teal/10 border border-white/[0.04]" />
                    </motion.div>

                    {/* Neck */}
                    <div className="w-6 h-2 bg-gradient-to-b from-[#1a1a36] to-[#14142a] rounded-sm mx-auto z-10 border-x border-white/[0.03]" />

                    {/* Torso */}
                    <div className="relative w-24 h-20 rounded-2xl bg-gradient-to-b from-[#1a1a36] to-[#12122a] border border-white/[0.06] shadow-lg shadow-black/20 z-10 overflow-hidden">
                        {/* Chest light */}
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-xl bg-[#0e0e20] border border-white/[0.05] flex items-center justify-center">
                            <motion.div
                                animate={prefersReducedMotion ? {} : {
                                    opacity: [0.5, 1, 0.5],
                                    scale: [0.9, 1.05, 0.9],
                                }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="w-4 h-4 rounded-lg bg-gradient-to-br from-violet to-teal shadow-lg shadow-violet/30"
                            />
                        </div>

                        {/* Torso detail lines */}
                        <div className="absolute bottom-3 left-3 right-3 space-y-1.5">
                            <div className="h-[1px] bg-white/[0.04] rounded" />
                            <div className="h-[1px] bg-white/[0.03] rounded w-3/4 mx-auto" />
                        </div>

                        {/* Body shine */}
                        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-white/[0.04] to-transparent rounded-t-2xl" />
                    </div>

                    {/* Arms */}
                    <motion.div
                        style={{ rotate: leftArmRotate }}
                        className="absolute top-[108px] -left-2 origin-top-right z-0"
                    >
                        <div className="w-3 h-14 rounded-full bg-gradient-to-b from-[#1e1e3a] to-[#14142a] border border-white/[0.05]">
                            <div className="absolute bottom-0 w-4 h-4 rounded-full bg-gradient-to-br from-[#1a1a36] to-[#12122a] border border-white/[0.05] -left-0.5" />
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ rotate: rightArmRotate }}
                        className="absolute top-[108px] -right-2 origin-top-left z-0"
                    >
                        <div className="w-3 h-14 rounded-full bg-gradient-to-b from-[#1e1e3a] to-[#14142a] border border-white/[0.05]">
                            <div className="absolute bottom-0 w-4 h-4 rounded-full bg-gradient-to-br from-[#1a1a36] to-[#12122a] border border-white/[0.05] -left-0.5" />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Shadow on ground */}
            <motion.div
                animate={prefersReducedMotion ? {} : {
                    scale: [1, 0.85, 1],
                    opacity: [0.3, 0.15, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="mx-auto mt-2 w-20 h-3 bg-violet/20 rounded-full blur-md"
            />
        </div>
    )
}
