import { ArrowUpRight } from 'lucide-react'
import { SIGNATURE_DISHES } from '../data/content'
import { Link } from '../router'
import { ButtonLink } from './ui/Button'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Photo } from './ui/Photo'
import { useI18n } from '../i18n/useI18n'

export function SignatureDishes({ showMenuLink = false }: { showMenuLink?: boolean }) {
  const { t, pick, to } = useI18n()
  const s = t.signature

  return (
    <section aria-labelledby="signature-title" className="section-y bg-ivory-deep">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="signature-title"
            eyebrow={s.eyebrow}
            title={
              <>
                {s.titleA} <em className="text-olive">{s.titleB}</em>
              </>
            }
          />
          <Reveal delay={0.15} className="max-w-xs">
            <p className="text-sm leading-relaxed text-muted">
              {s.intro}
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-12">
          {SIGNATURE_DISHES.map((dish, i) => (
            <Reveal as="li" key={dish.name} delay={i * 0.12} className={i === 1 ? 'md:mt-24' : ''}>
              <article className="group">
                <Link
                  to={to('reservations')}
                  className="relative block aspect-[4/5] overflow-hidden bg-beige/40"
                >
                  <Photo
                    photo={dish.photo}
                    alt={pick(dish.alt)}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-elegant)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-charcoal/75 via-charcoal/0 to-charcoal/0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-charcoal/45 to-transparent" />
                  <span aria-hidden className="absolute left-5 top-5 font-serif text-sm italic text-ivory/90">
                    N° 0{i + 1}
                  </span>
                  <span className="absolute right-5 top-5 bg-ivory px-3 py-1.5 font-serif text-lg text-charcoal">
                    €{dish.price}
                  </span>
                  <span className="absolute inset-x-5 bottom-5 flex translate-y-3 items-center justify-between text-[0.65rem] uppercase tracking-[0.25em] text-ivory opacity-0 transition-all duration-700 ease-[var(--ease-elegant)] group-hover:translate-y-0 group-hover:opacity-100">
                    {s.reserveToTaste}
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.25} />
                  </span>
                </Link>

                <div className="pt-7">
                  <p className="eyebrow">{pick(dish.origin)}</p>
                  <h3 className="mt-3 font-serif text-[1.85rem] leading-tight text-charcoal">{dish.name}</h3>
                  <span
                    aria-hidden
                    className="mt-5 block h-px w-10 bg-gold transition-all duration-700 ease-[var(--ease-elegant)] group-hover:w-24"
                  />
                  <p className="mt-5 text-sm leading-relaxed text-muted">{pick(dish.description)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        {showMenuLink && (
          <Reveal className="mt-20 flex justify-center lg:mt-24">
            <ButtonLink to={to('menu')} variant="outline-dark" arrow>
              {s.fullMenu}
            </ButtonLink>
          </Reveal>
        )}
      </div>
    </section>
  )
}
