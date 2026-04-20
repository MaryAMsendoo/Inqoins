import { type ReactNode } from 'react'

type BadgeVariant = 'primary' | 'success' | 'danger' | 'warning' | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  dot?: boolean
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-primary-light text-primary border-primary/20',
  success: 'bg-success-light text-success border-success/20',
  danger:  'bg-danger-light text-danger border-danger/20',
  warning: 'bg-warning-light text-warning border-warning/20',
  neutral: 'bg-surface-raised text-text-muted border-border',
}

const dotClasses: Record<BadgeVariant, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  danger:  'bg-danger',
  warning: 'bg-warning',
  neutral: 'bg-text-faint',
}

export default function Badge({
  variant = 'neutral',
  children,
  dot = false,
}: BadgeProps) {
  return (
    <span className={`
      inline-flex items-center gap-1.5
      text-xs font-semibold px-2.5 py-1
      rounded-full border
      ${variantClasses[variant]}
    `}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotClasses[variant]}`} />
      )}
      {children}
    </span>
  )
}