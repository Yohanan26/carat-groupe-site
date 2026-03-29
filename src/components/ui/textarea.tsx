import * as React from 'react'
import { cn } from '@/lib/utils'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full bg-white border-2 border-brand-black px-4 py-3.5 text-sm font-medium text-brand-black placeholder:text-brand-black/50 focus:outline-none focus:border-brand-gold transition-colors duration-300 resize-none min-h-[120px]',
        className
      )}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'

export { Textarea }
