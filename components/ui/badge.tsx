import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gradient-to-b from-[#5FB3EC] to-[#4A90E2] text-white shadow-md hover:from-[#4A90E2] hover:to-[#3A7BC8]",
        secondary:
          "border-transparent bg-gradient-to-b from-[#7DD3C0] to-[#6BC6B8] text-white shadow-md hover:from-[#6BC6B8] hover:to-[#5AB5A5]",
        destructive:
          "border-transparent bg-red-500 text-white shadow hover:bg-red-600",
        outline: "text-foreground border-[#4A90E2] bg-white/60 backdrop-blur-sm hover:bg-white/75",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

