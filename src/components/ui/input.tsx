import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'w-full bg-white border-2 border-brand-black px-4 py-3.5 text-sm font-medium text-brand-black placeholder:text-brand-black/50 focus:outline-none focus:border-brand-gold transition-colors duration-300',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }
