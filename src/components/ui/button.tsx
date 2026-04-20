import { type ReactNode, type ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'success'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  fullWidth?: boolean
  loading?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover border border-brand hover:border-brand-hover',
  outline: 'bg-transparent text-brand border border-brand hover:bg-brand-light',
  ghost:   'bg-transparent text-ink-muted border border-transparent hover:bg-card-alt hover:text-ink',
  danger:  'bg-down text-white border border-down hover:opacity-90',
  success: 'bg-up text-white border border-up hover:opacity-90',
}

const sizeClasses: Record<Size, string> = {
  sm: 'text-xs font-semibold px-4 py-2 rounded-lg',
  md: 'text-sm font-bold px-5 py-2.5 rounded-lg',
  lg: 'text-base font-bold px-7 py-3.5 rounded-xl',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </button>
  )
}