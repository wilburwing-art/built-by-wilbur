import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-1.5 text-t12",
  {
    variants: {
      variant: {
        default: "border-transparent bg-hydro text-paper",
        secondary: "border-transparent bg-paper-2 text-ink",
        outline: "border-rule text-ink-2",
        muted: "border-transparent bg-paper-2 text-ink-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
