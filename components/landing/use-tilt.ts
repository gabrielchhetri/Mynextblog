"use client"

import { useCallback, useEffect, useState } from "react"
import { useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion"

interface UseTiltOptions {
    maxDeg?: number
    stiffness?: number
    damping?: number
}

interface UseTiltReturn {
    rotateX: MotionValue<string>
    rotateY: MotionValue<string>
    updateTilt: (element: HTMLDivElement, clientX: number, clientY: number) => void
    resetTilt: () => void
}

export function useTilt({
    maxDeg = 6,
    stiffness = 300,
    damping = 30,
}: UseTiltOptions = {}): UseTiltReturn {
    const [isHoverDevice, setIsHoverDevice] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches
    )

    useEffect(() => {
        const mq = window.matchMedia("(hover: hover)")
        const handler = (e: MediaQueryListEvent) => setIsHoverDevice(e.matches)
        mq.addEventListener("change", handler)
        return () => mq.removeEventListener("change", handler)
    }, [])

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useSpring(x, { stiffness, damping })
    const mouseY = useSpring(y, { stiffness, damping })

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [`${maxDeg}deg`, `-${maxDeg}deg`])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [`-${maxDeg}deg`, `${maxDeg}deg`])

    const updateTilt = useCallback(
        (element: HTMLDivElement, clientX: number, clientY: number) => {
            if (!isHoverDevice) return
            const rect = element.getBoundingClientRect()
            x.set((clientX - rect.left - rect.width / 2) / rect.width)
            y.set((clientY - rect.top - rect.height / 2) / rect.height)
        },
        [isHoverDevice, x, y]
    )

    const resetTilt = useCallback(() => {
        x.set(0)
        y.set(0)
    }, [x, y])

    return { rotateX, rotateY, updateTilt, resetTilt }
}
