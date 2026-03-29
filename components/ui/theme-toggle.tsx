"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"

type Theme = "light" | "dark"

export function ThemeToggle({ className }: { className?: string }) {
    const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot)
    const dark = theme === "dark"

    const toggle = () => {
        const nextTheme: Theme = dark ? "light" : "dark"
        document.documentElement.classList.toggle("dark", nextTheme === "dark")
        localStorage.setItem("theme", nextTheme)
        window.dispatchEvent(new Event("themechange"))
    }

    return (
        <button
            onClick={toggle}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={`p-2 rounded-xl transition-colors duration-200 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] cursor-pointer ${className ?? ""}`}
        >
            {dark ? (
                <Sun className="h-4 w-4 text-ink-muted" />
            ) : (
                <Moon className="h-4 w-4 text-ink-muted" />
            )}
        </button>
    )
}

function subscribeToTheme(callback: () => void) {
    if (typeof window === "undefined") return () => {}

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleMediaChange = () => callback()
    const handleStorageChange = (event: StorageEvent) => {
        if (event.key === "theme") callback()
    }
    const handleThemeChange = () => callback()

    mediaQuery.addEventListener("change", handleMediaChange)
    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("themechange", handleThemeChange)

    return () => {
        mediaQuery.removeEventListener("change", handleMediaChange)
        window.removeEventListener("storage", handleStorageChange)
        window.removeEventListener("themechange", handleThemeChange)
    }
}

function getThemeSnapshot(): Theme {
    if (typeof window === "undefined") return "light"

    const stored = localStorage.getItem("theme")
    if (stored === "light" || stored === "dark") return stored

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function getServerThemeSnapshot(): Theme {
    return "light"
}
