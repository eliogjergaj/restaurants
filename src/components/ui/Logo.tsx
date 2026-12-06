interface LogoProps {
  tone?: 'light' | 'dark'
  className?: string
}

/** Wordmark: LA TAVOLA set in the display serif with a fine gold rule. */
export function Logo({ tone = 'light', className = '' }: LogoProps) {
  const color = tone === 'light' ? 'text-ivory' : 'text-charcoal'
  return (
    <span className={`inline-flex flex-col items-center leading-none ${color} ${className}`}>
      <span className="font-serif text-[1.55rem] font-medium tracking-[0.28em]">LA TAVOLA</span>{' '}
      <span className="mt-1.5 flex w-full items-center gap-2">
        <span aria-hidden className="h-px flex-1 bg-gold/70" />
        <span className="text-[0.56rem] font-medium uppercase tracking-[0.42em] text-gold">Roma</span>
        <span aria-hidden className="h-px flex-1 bg-gold/70" />
      </span>
    </span>
  )
}
