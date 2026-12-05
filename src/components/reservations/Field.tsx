import type { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: ReactNode
  optional?: boolean
  className?: string
  children: ReactNode
}

/** Label, control and accessible error/hint text for a single form field. */
export function Field({ id, label, error, hint, optional, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
        <span>
          {label}
          {!optional && (
            <span aria-hidden className="ml-1 text-gold">
              *
            </span>
          )}
        </span>
        {optional && <span className="font-normal normal-case tracking-normal text-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-[0.78rem] leading-snug text-error">
          <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-[0.75rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export const inputClass = (invalid: boolean) =>
  `mt-2 block w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 py-3 text-[0.98rem] text-charcoal placeholder:text-charcoal/35 transition-colors duration-300 focus:outline-none focus:ring-0 ${
    invalid ? 'border-error focus:border-error' : 'border-charcoal/25 hover:border-charcoal/50 focus:border-gold'
  }`
