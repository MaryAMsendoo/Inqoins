import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-semibold text-ink">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3 text-ink-muted">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          className={`
            w-full bg-card border rounded-lg px-4 py-2.5
            text-sm text-ink placeholder:text-ink-faint
            outline-none transition-all duration-200
            hover:border-line-dark
            focus:border-brand focus:ring-2 focus:ring-brand-light
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-down focus:border-down' : 'border-line'}
            ${leftIcon ? 'pl-10' : ''}
            ${rightIcon ? 'pr-10' : ''}
            ${className}
          `}
          {...props}
        />

        {rightIcon && (
          <div className="absolute right-3 text-ink-muted">
            {rightIcon}
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-down font-medium">{error}</p>
      )}
      {hint && !error && (
        <p className="text-xs text-ink-muted">{hint}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
export default Input