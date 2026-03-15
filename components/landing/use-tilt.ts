"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import { useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion"

interface UseTiltOptions {
    maxDeg?: number
    stiffness?: number
    damping?: number
}

interface UseTiltReturn {
    ref: React.RefObject<HTMLDivElement | null>
    rotateX: MotionValue<string>
    rotateY: MotionValue<string>
    mouseX: MotionValue<number>
    mouseY: MotionValue<number>
    onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void
    onMouseLeave: () => void
    isHoverDevice: boolean
}

export function useTilt({
    maxDeg = 6,
    stiffness = 300,
    damping = 30,
}: UseTiltOptions = {}): UseTiltReturn {
    const ref = useRef<HTMLDivElement>(null)
    const [isHoverDevice, setIsHoverDevice] = useState(true)

    // Check for hover capability (disables on touch-only devices)
    useEffect(() => {
        const mq = window.matchMedia("(hover: hover)")
        setIsHoverDevice(mq.matches)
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

    const onMouseMove = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            if (!ref.current || !isHoverDevice) return
            const rect = ref.current.getBoundingClientRect()
            x.set((e.clientX - rect.left - rect.width / 2) / rect.width)
            y.set((e.clientY - rect.top - rect.height / 2) / rect.height)
        },
        [x, y, isHoverDevice]
    )

    const onMouseLeave = useCallback(() => {
        x.set(0)
        y.set(0)
    }, [x, y])

    return { ref, rotateX, rotateY, mouseX, mouseY, onMouseMove, onMouseLeave, isHoverDevice }
}
