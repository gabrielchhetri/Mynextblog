import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1.5 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-all duration-200 overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-violet-dim text-violet [a&]:hover:bg-violet/25",
        secondary:
          "border-border bg-surface-2 text-ink-soft [a&]:hover:bg-surface-3",
        destructive:
          "border-transparent bg-rose-dim text-rose [a&]:hover:bg-rose/25 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        outline:
          "border-border text-ink-soft [a&]:hover:bg-surface-2 [a&]:hover:text-foreground",
        success:
          "border-transparent bg-green-dim text-green [a&]:hover:bg-green/25",
        warning:
          "border-transparent bg-gold-dim text-gold [a&]:hover:bg-gold/25",
        info:
          "border-transparent bg-sky-dim text-sky [a&]:hover:bg-sky/25",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
