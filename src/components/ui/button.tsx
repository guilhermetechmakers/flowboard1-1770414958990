import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg' | 'icon'
  isLoading?: boolean
  asChild?: boolean
}

const base =
  'inline-flex items-center justify-center font-medium rounded-button transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50'
const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] shadow-card',
  secondary: 'border-2 border-primary text-primary bg-transparent hover:bg-primary/5 hover:scale-[1.02] active:scale-[0.98]',
  outline: 'border border-border bg-transparent hover:bg-surface hover:border-primary/50',
  ghost: 'hover:bg-surface',
}
const sizes = {
  sm: 'h-8 px-3 text-sm',
  default: 'h-10 py-3 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
  icon: 'h-9 w-9 p-0',
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', isLoading, asChild, children, disabled, ...props }, ref) => {
    const combinedClassName = cn(base, variants[variant], sizes[size], className)
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(combinedClassName, (children as React.ReactElement<{ className?: string }>).props.className),
      })
    }
    return (
      <button
        ref={ref}
        className={combinedClassName}
        disabled={disabled ?? isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'
export { Button }
