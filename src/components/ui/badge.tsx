import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-forest/15 bg-forest/10 text-forest',
        leaf: 'border-leaf/25 bg-leaf/12 text-leaf-dark',
        beige: 'border-beige-deep/70 bg-beige/60 text-harvest-deep',
        harvest: 'border-harvest/25 bg-harvest/12 text-harvest-deep',
        forest: 'border-forest-mid bg-forest text-cream',
        light: 'border-cream/25 bg-cream/12 text-cream backdrop-blur-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
