"use client"

import { useEffect } from "react"

/**
 * Warns users before leaving the page when there's unsaved work.
 * Attaches a `beforeunload` listener when `isDirty` is true.
 */
export function useUnsavedWarning(isDirty: boolean, message?: string) {
    useEffect(() => {
        if (!isDirty) return

        const handler = (e: BeforeUnloadEvent) => {
            e.preventDefault()
            // Modern browsers ignore custom messages, but setting returnValue is required
            e.returnValue = message || "You have unsaved changes. Are you sure you want to leave?"
            return e.returnValue
        }

        window.addEventListener("beforeunload", handler)
        return () => window.removeEventListener("beforeunload", handler)
    }, [isDirty, message])
}
