import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from '../../router'

type Variant = 'gold' | 'light' | 'dark' | 'outline-light' | 'outline-dark'

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 text-center sm:whitespace-nowrap py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ease-[var(--ease-elegant)] disabled:pointer-events-none disabled:opacity-60 cursor-pointer'

const variants: Record<Variant, { root: string; fill: string }> = {
  gold: { root: 'bg-gold text-charcoal hover:text-ivory', fill: 'bg-charcoal' },
  light: { root: 'bg-ivory text-charcoal hover:text-ivory', fill: 'bg-olive' },
  dark: { root: 'bg-charcoal text-ivory hover:text-charcoal', fill: 'bg-gold' },
  'outline-light': {
    root: 'border border-ivory/50 text-ivory hover:text-charcoal hover:border-ivory',
    fill: 'bg-ivory',
  },
  'outline-dark': {
    root: 'border border-charcoal/30 text-charcoal hover:text-ivory hover:border-charcoal',
    fill: 'bg-charcoal',
  },
}

interface CommonProps {
  variant?: Variant
  arrow?: boolean
  children: ReactNode
  className?: string
}

function Inner({ variant, arrow, children }: Required<Pick<CommonProps, 'variant'>> & CommonProps) {
  return (
    <>
      {/* Fill that sweeps up on hover */}
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-elegant)] group-hover:translate-y-0 ${variants[variant].fill}`}
      />
      <span className="relative z-10 inline-flex items-center gap-3">
        {children}
        {arrow && (
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-500 ease-[var(--ease-elegant)] group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        )}
      </span>
    </>
  )
}

export function ButtonLink({
  variant = 'gold',
  arrow,
  children,
  className = '',
  to,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string }) {
  const cls = `${base} ${variants[variant].root} ${className}`
  const inner = (
    <Inner variant={variant} arrow={arrow}>
      {children}
    </Inner>
  )
  // `to` = internal page (client-side navigation); `href` = external or anchor link.
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  return (
    <a className={cls} {...rest}>
      {inner}
    </a>
  )
}

export function Button({
  variant = 'gold',
  arrow,
  children,
  className = '',
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`${base} ${variants[variant].root} ${className}`} {...rest}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </button>
  )
}
