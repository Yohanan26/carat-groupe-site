import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center text-[8px] tracking-[0.3em] uppercase font-light px-3 py-1.5',
  {
    variants: {
      variant: {
        black: 'bg-brand-black text-white',
        gold: 'bg-brand-gold text-white',
        white: 'bg-white/90 text-brand-black',
        outline: 'border border-brand-gray text-brand-black/60',
      },
    },
    defaultVariants: {
      variant: 'black',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
