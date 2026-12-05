import { useRef, type MouseEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { photoSrcSet, photoUrl } from '../lib/images'
import { scrollToSection } from '../lib/scroll'
import { ButtonLink } from './ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToSection(id)
  }

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease },
  })

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10">
        <motion.img
          src={photoUrl('heroTable', 1920)}
          srcSet={photoSrcSet('heroTable', [768, 1280, 1920])}
          sizes="100vw"
          alt="Guests being served a beautifully plated dish at a candlelit table at La Tavola"
          fetchPriority="high"
          decoding="async"
          className="h-[118%] w-full object-cover object-[60%_center]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.6, ease }}
        />
      </motion.div>

      {/* Readability overlays: overall dim + a deep fade toward the copy */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-charcoal/45" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(23,23,23,0.95)_0%,rgba(23,23,23,0.55)_40%,rgba(23,23,23,0.15)_75%,rgba(23,23,23,0.5)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgba(23,23,23,0.7)_0%,rgba(23,23,23,0)_60%)] md:block"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative pb-24 pt-40 sm:pb-28 lg:pb-32"
      >
        <motion.p {...rise(0.3)} className="eyebrow flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-gold" />
          Authentic Italian Dining
        </motion.p>

        <h1 id="hero-title" className="display mt-7 max-w-5xl text-[3.1rem] text-ivory sm:text-7xl lg:text-[6.6rem] xl:text-[7.4rem]">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block"
              initial={reduce ? { opacity: 0 } : { y: '105%' }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              transition={{ duration: 1.3, delay: 0.45, ease }}
            >
              A Taste of Italy,
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="block italic text-beige"
              initial={reduce ? { opacity: 0 } : { y: '105%' }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              transition={{ duration: 1.3, delay: 0.6, ease }}
            >
              At Every Table.
            </motion.span>
          </span>
        </h1>

        <motion.p {...rise(0.9)} className="mt-7 max-w-md text-[0.95rem] leading-relaxed text-ivory/75 sm:text-lg">
          Experience authentic Italian cuisine, crafted with passion and served with elegance.
        </motion.p>

        <motion.div {...rise(1.05)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink to="/menu" variant="gold" arrow>
            Explore Our Menu
          </ButtonLink>
          <ButtonLink to="/reservations" variant="outline-light">
            Reserve a Table
          </ButtonLink>
        </motion.div>
      </motion.div>

      {/* Side details (desktop) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-32 right-14 hidden flex-col items-end gap-1 text-right text-[0.65rem] uppercase tracking-[0.3em] text-ivory/55 xl:flex"
      >
        <span>Est. 2009</span>
        <span className="text-gold">Roma · Centro Storico</span>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#story"
        onClick={go('story')}
        aria-label="Scroll to Our Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:flex [@media(max-height:640px)]:hidden flex-col items-center gap-3 p-2 text-ivory/60 transition-colors hover:text-gold"
      >
        <span className="text-[0.58rem] uppercase tracking-[0.4em]">Scroll</span>
        <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-ivory/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={reduce ? undefined : { y: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
      </motion.a>
    </section>
  )
}
