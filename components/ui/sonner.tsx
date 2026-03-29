"use client"

import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

export function Toaster({ ...props }: ToasterProps) {
    return (
        <Sonner
            theme="light"
            className="toaster group"
            position="bottom-right"
            toastOptions={{
                classNames: {
                    toast:
                        "group toast group-[.toaster]:bg-white group-[.toaster]:text-ink group-[.toaster]:border group-[.toaster]:border-black/[0.06] group-[.toaster]:shadow-lg group-[.toaster]:shadow-black/[0.04] group-[.toaster]:rounded-2xl group-[.toaster]:px-4 group-[.toaster]:py-3",
                    description: "group-[.toast]:text-ink-muted group-[.toast]:text-[13px]",
                    actionButton:
                        "group-[.toast]:bg-violet group-[.toast]:text-white group-[.toast]:rounded-lg group-[.toast]:font-semibold",
                    cancelButton:
                        "group-[.toast]:bg-surface-2 group-[.toast]:text-ink-soft group-[.toast]:rounded-lg",
                    success: "group-[.toaster]:border-green/20",
                    error: "group-[.toaster]:border-rose/20",
                },
            }}
            {...props}
        />
    )
}
