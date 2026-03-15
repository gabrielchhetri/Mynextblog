"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const AccordionContext = React.createContext<{
    value: string | undefined
    setValue: (v: string | undefined) => void
}>({ value: undefined, setValue: () => { } })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Accordion = ({ children, type, collapsible, className, ...props }: any) => {
    const [value, setValue] = React.useState<string | undefined>(undefined)

    return (
        <AccordionContext.Provider value={{ value, setValue }}>
            <div className={cn("space-y-4", className)} {...props}>
                {children}
            </div>
        </AccordionContext.Provider>
    )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const AccordionItem = ({ children, value, className, ...props }: any) => {
    return (
        <div className={cn("border border-border rounded-xl overflow-hidden bg-surface/50 transition-colors duration-200", className)} {...props}>
            {React.Children.map(children, child => {
                if (React.isValidElement(child)) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    return React.cloneElement(child, { itemValue: value } as any)
                }
                return child
            })}
        </div>
    )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const AccordionTrigger = ({ children, itemValue, className, ...props }: any) => {
    const { value, setValue } = React.useContext(AccordionContext)
    const isOpen = value === itemValue

    return (
        <button
            onClick={() => setValue(isOpen ? undefined : itemValue)}
            className={cn(
                "flex w-full items-center justify-between p-4 font-medium transition-colors duration-200 hover:bg-surface-2 text-left",
                isOpen && "bg-surface-2",
                className
            )}
            {...props}
        >
            {children}
            <ChevronDown
                className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200",
                    isOpen && "rotate-180"
                )}
            />
        </button>
    )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const AccordionContent = ({ children, itemValue, className, ...props }: any) => {
    const { value } = React.useContext(AccordionContext)
    const isOpen = value === itemValue

    return (
        <AnimatePresence initial={false}>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                >
                    <div className={cn("px-4 pb-4 pt-0 text-sm", className)} {...props}>
                        {children}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
