import { Reveal, RevealImage } from './ui/Reveal'
import { Photo } from './ui/Photo'
import { ButtonLink } from './ui/Button'
import { useI18n } from '../i18n/useI18n'

/**
 * "teaser" (home page): the opening of the story with a link to /our-story.
 * "full" (/our-story): the complete story, always in the HTML for search engines.
 */
export function About({ variant = 'teaser' }: { variant?: 'teaser' | 'full' }) {
  const full = variant === 'full'
  const { t, to } = useI18n()
  const a = t.about

  return (
    <section id="story" aria-labelledby="story-title" className="section-y relative overflow-hidden bg-ivory">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Images: asymmetric, overlapping composition */}
        <div className="relative lg:col-span-6 lg:pr-10">
          <RevealImage className="aspect-[4/5] w-[86%] sm:w-[78%] lg:w-[86%]">
            <Photo
              photo="freshPasta"
              alt={a.img1Alt}
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="h-full w-full object-cover"
            />
          </RevealImage>
          <div className="absolute -bottom-10 right-0 w-[52%] border-[10px] border-ivory sm:w-[44%] lg:-bottom-16 lg:w-[50%]">
            <RevealImage className="aspect-[3/4]">
              <Photo
                photo="chefKitchen"
                alt={a.img2Alt}
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="h-full w-full object-cover"
              />
            </RevealImage>
          </div>
          <Reveal
            delay={0.3}
            className="absolute left-[-0.6rem] top-10 hidden origin-top-left -rotate-90 -translate-x-full text-[0.62rem] uppercase tracking-[0.4em] text-muted xl:block"
          >
            <span className="whitespace-nowrap">Cucina · Famiglia · Tradizione</span>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center pt-10 lg:col-span-6 lg:col-start-7 lg:pt-0 xl:col-span-5 xl:col-start-8">
          <Reveal>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              {a.eyebrow}
            </p>
            <h2 id="story-title" className="display mt-6 text-[2.5rem] text-charcoal sm:text-[3.4rem] lg:text-[3.6rem]">
              {a.titleA} <em className="text-olive">{a.titleB}</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 font-serif text-xl leading-snug text-ink sm:text-[1.4rem]">
              {a.lead}
            </p>
            <p className="mt-5 leading-relaxed text-muted">
              {a.p1}
            </p>
          </Reveal>

          {full && (
            <Reveal delay={0.12}>
                <div className="space-y-5 pt-5 leading-relaxed text-muted">
                  <p>{a.p2}</p>
                  <p>{a.p3}</p>
                  <blockquote className="border-l border-gold pl-6 font-serif text-xl italic leading-snug text-charcoal">
                    {a.quote}
                    <footer className="mt-3 font-sans text-[0.68rem] not-italic uppercase tracking-[0.25em] text-gold-deep">
                      {a.quoteBy}
                    </footer>
                  </blockquote>
                </div>
            </Reveal>
          )}

          <Reveal delay={0.15}>
            {full ? (
              <ButtonLink to={to('menu')} variant="outline-dark" arrow className="mt-10">
                {a.ctaMenu}
              </ButtonLink>
            ) : (
              <ButtonLink to={to('story')} variant="outline-dark" arrow className="mt-10">
                {a.ctaStory}
              </ButtonLink>
            )}
          </Reveal>
        </div>
      </div>

      {/* Philosophy pillars and key figures (full story page only) */}
      {full && (
        <div className="container-x mt-28 lg:mt-40">
          <div className="grid gap-px bg-charcoal/10 sm:grid-cols-3">
            {a.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="bg-ivory py-8 sm:px-8 sm:py-2 first:sm:pl-0 last:sm:pr-0">
                <span className="font-serif text-sm italic text-gold-deep">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl text-charcoal sm:text-[1.65rem]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <dl className="mt-20 grid grid-cols-3 border-y border-charcoal/10 py-10">
            {a.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="flex flex-col text-center">
                <dt className="order-2 mt-2 text-[0.6rem] uppercase tracking-[0.22em] text-muted sm:text-[0.68rem]">
                  {s.label}
                </dt>
                <dd className="order-1 font-serif text-4xl text-charcoal sm:text-6xl">{s.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      )}
    </section>
  )
}
