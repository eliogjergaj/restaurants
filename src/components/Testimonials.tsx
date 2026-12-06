import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/content'
import { Reveal } from './ui/Reveal'
import { useI18n } from '../i18n/useI18n'

const AUTOPLAY_MS = 8000

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`size-3.5 ${i < rating ? 'fill-gold text-gold' : 'text-ivory/30'}`}
          strokeWidth={1}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const { t: dict, pick } = useI18n()
  const tr = dict.testimonials
  const count = TESTIMONIALS.length
  const t = TESTIMONIALS[index]

  const go = useCallback(
    (delta: number) => {
      setDirection(delta)
      setIndex((i) => (i + delta + count) % count)
    },
    [count],
  )

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="grain section-y relative overflow-hidden bg-olive text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -left-6 -top-16 select-none font-serif text-[22rem] leading-none text-ivory/[0.06] sm:text-[30rem]"
      >
        “
      </span>

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-4 !text-beige">
              <span aria-hidden className="h-px w-8 bg-beige/70" />
              {tr.eyebrow}
            </p>
            <h2 id="testimonials-title" className="display mt-6 text-[2.5rem] sm:text-5xl lg:text-[3.6rem]">
              {tr.titleA} <em className="text-beige">{tr.titleB}</em>
            </h2>

            <div className="mt-10 hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={tr.prev}
                className="flex size-12 cursor-pointer items-center justify-center border border-ivory/30 transition-colors hover:border-ivory hover:bg-ivory hover:text-olive"
              >
                <ChevronLeft className="size-5" strokeWidth={1} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={tr.next}
                className="flex size-12 cursor-pointer items-center justify-center border border-ivory/30 transition-colors hover:border-ivory hover:bg-ivory hover:text-olive"
              >
                <ChevronRight className="size-5" strokeWidth={1} />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <div className="relative min-h-[23rem] sm:min-h-[19rem] lg:min-h-[21rem]" aria-live={paused ? 'polite' : 'off'}>
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={tr.slide(index + 1, count)}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 30 }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -30 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <figure>
                  <Stars rating={t.rating} label={tr.rated(t.rating)} />
                  <blockquote className="mt-7 font-serif text-[1.55rem] leading-[1.35] sm:text-[2rem] lg:text-[2.2rem]">
                    <p>“{pick(t.quote)}”</p>
                  </blockquote>
                  <figcaption className="mt-9 flex items-center gap-4">
                    <span aria-hidden className="flex size-12 items-center justify-center border border-beige/40 font-serif text-lg text-beige">
                      {t.name
                        .split(/\s|&/)
                        .filter(Boolean)
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <span>
                      <span className="block text-sm font-medium tracking-wide">{t.name}</span>
                      <span className="block text-xs text-ivory/60">{pick(t.detail)}</span>
                    </span>
                  </figcaption>
                  </figure>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress + mobile controls */}
            <div className="mt-10 flex items-center justify-between gap-6">
              <div className="flex flex-1 gap-2" role="group" aria-label={tr.choose}>
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setDirection(i > index ? 1 : -1)
                      setIndex(i)
                    }}
                    aria-label={tr.show(i + 1, item.name)}
                    aria-current={i === index ? 'true' : undefined}
                    className="group relative h-11 flex-1 cursor-pointer"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ivory/25" />
                    <span
                      key={i === index ? `active-${index}` : i}
                      className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-beige"
                      style={
                        i === index && !reduce
                          ? {
                              width: '0%',
                              animation: `testimonial-progress ${AUTOPLAY_MS}ms linear forwards`,
                              animationPlayState: paused ? 'paused' : 'running',
                            }
                          : { width: i < index || (i === index && reduce) ? '100%' : '0%' }
                      }
                      onAnimationEnd={() => go(1)}
                    />
                  </button>
                ))}
              </div>
              <p className="font-serif text-sm tabular-nums text-ivory/70">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </p>
              <div className="flex gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={tr.prev}
                  className="flex size-11 items-center justify-center border border-ivory/30"
                >
                  <ChevronLeft className="size-5" strokeWidth={1} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={tr.next}
                  className="flex size-11 items-center justify-center border border-ivory/30"
                >
                  <ChevronRight className="size-5" strokeWidth={1} />
                </button>
              </div>
            </div>
            <p className="mt-6 text-[0.68rem] uppercase tracking-[0.2em] text-ivory/40">{tr.sample}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
