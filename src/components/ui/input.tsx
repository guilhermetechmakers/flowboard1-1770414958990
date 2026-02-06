import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, hasError, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'h-10 w-full rounded-input border bg-[rgb(var(--background))] px-3 py-2 text-[rgb(var(--foreground))]',
        'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
        'placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50',
        hasError && 'border-accent-error ring-2 ring-accent-error/20',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'
export { Input }
