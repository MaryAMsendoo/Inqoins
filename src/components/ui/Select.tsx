import { type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

export default function Select({
  label,
  error,
  options,
  className = '',
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-semibold text-ink">
          {label}
        </label>
      )}

      <div className="relative">
        <select
          className={`
            w-full appearance-none bg-card border rounded-lg px-4 py-2.5 pr-10
            text-sm text-ink
            outline-none transition-all duration-200
            hover:border-line-dark
            focus:border-brand focus:ring-2 focus:ring-brand-light
            ${error ? 'border-down' : 'border-line'}
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
        />
      </div>

      {error && (
        <p className="text-xs text-down font-medium">{error}</p>
      )}
    </div>
  )
}