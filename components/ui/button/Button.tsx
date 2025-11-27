import * as React from 'react'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  fullWidth?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  rounded?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'primary', 
    size = 'md', 
    loading = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    rounded = false,
    disabled,
    children,
    ...props 
  }, ref) => {
    
    const baseStyles = `
      inline-flex items-center justify-center
      font-medium transition-all duration-200
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      transform active:scale-[0.98]
      whitespace-nowrap
    `
    
    const variants = {
      primary: `
        bg-primary-500 hover:bg-primary-600 dark:hover:bg-primary-400
        text-white
        shadow-sm hover:shadow-md
        focus:ring-primary-500/50
      `,
      secondary: `
        bg-neutral-100 hover:bg-neutral-200
        dark:bg-neutral-800 dark:hover:bg-neutral-700
        text-neutral-900 dark:text-neutral-100
        shadow-sm hover:shadow-md
        focus:ring-neutral-500/50
      `,
      outline: `
        border-2 border-neutral-300 dark:border-neutral-600
        hover:border-primary-500 dark:hover:border-primary-400
        text-neutral-700 dark:text-neutral-200
        hover:text-primary-600 dark:hover:text-primary-400
        bg-transparent hover:bg-neutral-50 dark:hover:bg-neutral-800/50
        focus:ring-primary-500/50
      `,
      ghost: `
        text-neutral-700 dark:text-neutral-300
        hover:bg-neutral-100 dark:hover:bg-neutral-800
        hover:text-neutral-900 dark:hover:text-neutral-100
        focus:ring-neutral-500/50
      `,
      danger: `
        bg-error hover:bg-red-600 dark:bg-error-dark dark:hover:bg-red-500
        text-white
        shadow-sm hover:shadow-md
        focus:ring-error/50
      `,
      success: `
        bg-success hover:bg-green-600 dark:bg-success-dark dark:hover:bg-green-400
        text-white
        shadow-sm hover:shadow-md
        focus:ring-success/50
      `,
    }
    
    const sizes = {
      xs: 'h-7 px-3 text-xs gap-1.5 min-w-[60px]',
      sm: 'h-9 px-4 text-sm gap-2 min-w-[80px]',
      md: 'h-10 px-5 text-sm gap-2 min-w-[100px]',
      lg: 'h-11 px-6 text-base gap-2.5 min-w-[120px]',
      xl: 'h-12 px-8 text-lg gap-3 min-w-[140px]',
    }
    
    const radiusStyles = rounded ? 'rounded-full' : 'rounded-xl'
    
    const isDisabled = disabled || loading
    
    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          radiusStyles,
          fullWidth && 'w-full',
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {loading && iconPosition === 'left' && (
          <Loader2 className="animate-spin" />
        )}
        {!loading && icon && iconPosition === 'left' && icon}
        {children}
        {!loading && icon && iconPosition === 'right' && icon}
        {loading && iconPosition === 'right' && (
          <Loader2 className="animate-spin" />
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button