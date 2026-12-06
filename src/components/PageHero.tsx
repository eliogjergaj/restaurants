import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import { photoSrcSet, photoUrl, type PhotoKey } from '../lib/images'
import { Link } from '../router'
import { useI18n } from '../i18n/useI18n'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  intro?: string
  photo: PhotoKey
  alt: string
  /** Breadcrumb label for the current page. */
  crumb: string
  /** CSS object-position for the background image. */
  position?: string
}

const ease = [0.22, 1, 0.36, 1] as const

/** Cinematic banner at the top of every inner page, holding the page's single <h1>. */
export function PageHero({ eyebrow, title, intro, photo, alt, crumb, position = 'center' }: PageHeroProps) {
  const reduce = useReducedMotion()
  const { t, to } = useI18n()
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  })

  return (
    <section
      aria-labelledby="page-title"
      className="grain relative isolate flex min-h-[62svh] items-end overflow-hidden bg-charcoal sm:min-h-[68svh] lg:min-h-[72svh]"
    >
      <motion.img
        src={photoUrl(photo, 1920)}
        srcSet={photoSrcSet(photo, [768, 1280, 1920])}
        sizes="100vw"
        alt={alt}
        fetchPriority="high"
        decoding="async"
        style={{ objectPosition: position }}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-charcoal/50" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(23,23,23,0.95)_0%,rgba(23,23,23,0.35)_55%,rgba(23,23,23,0.55)_100%)]"
      />

      <div className="container-x pb-16 pt-36 sm:pb-20 lg:pb-24">
        <motion.nav {...rise(0.15)} aria-label={t.pageHero.breadcrumb}>
          <ol className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-ivory/55">
            <li>
              <Link to={to('home')} className="transition-colors hover:text-gold">
                {t.pageHero.home}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3" strokeWidth={1.5} />
            </li>
            <li aria-current="page" className="text-ivory/85">
              {crumb}
            </li>
          </ol>
        </motion.nav>

        <motion.p {...rise(0.25)} className="eyebrow mt-10 flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-gold" />
          {eyebrow}
        </motion.p>
        <motion.h1
          {...rise(0.35)}
          id="page-title"
          className="display mt-6 max-w-4xl text-[2.9rem] text-ivory sm:text-7xl lg:text-[5.5rem]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...rise(0.5)} className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-ivory/70 sm:text-lg">
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  )
}
