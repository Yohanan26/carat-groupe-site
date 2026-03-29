import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center text-[10px] tracking-[0.3em] uppercase font-light transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-brand-black text-white hover:bg-brand-black/80',
        outline: 'border border-brand-black text-brand-black hover:bg-brand-black hover:text-white',
        gold: 'bg-brand-gold text-white hover:bg-brand-gold/90',
        'outline-white': 'border border-white/50 text-white hover:bg-white hover:text-brand-black',
        ghost: 'text-brand-black/60 hover:text-brand-black border border-transparent hover:border-brand-gray',
      },
      size: {
        default: 'px-10 py-3.5',
        sm: 'px-6 py-2.5',
        lg: 'px-12 py-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
)
Button.displayName = 'Button'

export { Button, buttonVariants }
