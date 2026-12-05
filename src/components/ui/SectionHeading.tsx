import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'dark', id }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal as="header" className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow flex items-center gap-4 ${centered ? 'justify-center' : ''}`}>
        <span aria-hidden className="h-px w-8 bg-gold/70" />
        {eyebrow}
        {centered && <span aria-hidden className="h-px w-8 bg-gold/70" />}
      </p>
      <h2
        id={id}
        className={`display mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.25rem] ${tone === 'light' ? 'text-ivory' : 'text-charcoal'}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-[0.95rem] leading-relaxed sm:text-base ${tone === 'light' ? 'text-ivory/65' : 'text-muted'} ${centered ? 'mx-auto max-w-xl' : 'max-w-lg'}`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
