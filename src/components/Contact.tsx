import { useState } from 'react'
import { CalendarCheck, Clock, MapPin, Navigation } from 'lucide-react'
import { OPENING_HOURS, SITE } from '../data/site'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { ButtonLink, Button } from './ui/Button'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui/SocialIcons'
import { openWhatsApp } from '../lib/contact'
import { Link } from '../router'
import { useI18n } from '../i18n/useI18n'

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapQuery)}`
const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=16&output=embed`

/** Decorative street-map illustration shown until the guest chooses to load Google Maps. */
function MapIllustration() {
  return (
    <svg aria-hidden viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <rect width="600" height="450" fill="#e9e1d3" />
      <g fill="#ddd2bf">
        <rect x="30" y="30" width="150" height="110" />
        <rect x="210" y="20" width="120" height="70" />
        <rect x="360" y="40" width="200" height="90" />
        <rect x="40" y="180" width="110" height="150" />
        <rect x="380" y="170" width="180" height="120" />
        <rect x="30" y="360" width="200" height="80" />
        <rect x="270" y="330" width="120" height="110" />
        <rect x="430" y="320" width="150" height="110" />
      </g>
      <path d="M0 160 C 150 150, 300 175, 600 150" stroke="#f5f0e8" strokeWidth="18" fill="none" />
      <path d="M190 0 C 200 150, 180 300, 240 450" stroke="#f5f0e8" strokeWidth="14" fill="none" />
      <path d="M350 0 L 340 160 L 410 450" stroke="#f5f0e8" strokeWidth="10" fill="none" />
      <path d="M0 320 C 200 330, 400 300, 600 310" stroke="#f5f0e8" strokeWidth="10" fill="none" />
      <path d="M0 410 C 120 380, 200 440, 600 400" stroke="#c9d3c4" strokeWidth="26" fill="none" opacity="0.7" />
      <rect x="215" y="190" width="130" height="110" fill="#d9d3bd" />
      <ellipse cx="280" cy="245" rx="40" ry="28" fill="#cfd5be" />
    </svg>
  )
}

export function Contact() {
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapReady, setMapReady] = useState(false)
  const { t, pick, to } = useI18n()
  const c = t.contact

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-ivory">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          eyebrow={c.eyebrow}
          title={
            <>
              {c.titleA} <em className="text-olive">{c.titleB}</em>
            </>
          }
          intro={c.intro}
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <address className="not-italic">
              <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                <li className="flex gap-5 py-6">
                  <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.25} />
                  <div>
                    <h3 className="eyebrow !text-muted">{c.address}</h3>
                    <p className="mt-2 font-serif text-2xl text-charcoal">{SITE.address.street}</p>
                    <p className="text-muted">{SITE.address.city}</p>
                    <p className="mt-2 inline-block border border-gold/40 px-2 py-0.5 text-[0.66rem] uppercase tracking-[0.15em] text-gold-deep">
                      {pick(SITE.address.note)}
                    </p>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <CalendarCheck aria-hidden className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.25} />
                  <div>
                    <h3 className="eyebrow !text-muted">{c.reach}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.reachText}</p>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                      <button
                        type="button"
                        onClick={() => openWhatsApp(c.whatsappMessage)}
                        className="link-line tap-area inline-flex cursor-pointer items-center gap-2 pb-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal"
                      >
                        <WhatsAppIcon className="size-4 text-olive" />
                        {c.whatsapp}
                      </button>
                      <Link
                        to={to('reservations')}
                        className="link-line tap-area inline-flex items-center gap-2 pb-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-charcoal"
                      >
                        <CalendarCheck aria-hidden className="size-4 text-olive" strokeWidth={1.5} />
                        {c.bookOnline}
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Clock aria-hidden className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.25} />
                  <div className="flex-1">
                    <h3 className="eyebrow !text-muted">{c.hours}</h3>
                    <dl className="mt-3 space-y-1.5 text-sm">
                      {OPENING_HOURS.map((h) => (
                        <div key={h.days.en} className="flex justify-between gap-4">
                          <dt className="text-muted">{pick(h.days)}</dt>
                          <dd className={h.closed ? 'italic text-muted' : 'text-charcoal'}>{pick(h.hours)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>
            </address>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={directionsUrl} target="_blank" rel="noopener noreferrer" variant="dark">
                <Navigation aria-hidden className="size-3.5" strokeWidth={1.5} />
                {c.directions}
                <span className="sr-only">{c.directionsSr}</span>
              </ButtonLink>
              <div className="flex gap-2">
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${c.newTab}`}
                  className="flex size-12 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Facebook ${c.newTab}`}
                  className="flex size-12 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-beige/40 sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]">
              {mapLoaded ? (
                <>
                  {!mapReady && (
                    <div role="status" className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                      {c.loadingMap}
                    </div>
                  )}
                  <iframe
                    title={c.mapTitle}
                    src={embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setMapReady(true)}
                    className="absolute inset-0 h-full w-full border-0 grayscale-[0.35] sepia-[0.15]"
                  />
                </>
              ) : (
                <>
                  <MapIllustration />
                  <div className="absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
                    <span className="bg-charcoal px-4 py-2 font-serif text-lg tracking-[0.2em] text-ivory shadow-lg">
                      LA TAVOLA
                    </span>
                    <span aria-hidden className="h-6 w-px bg-charcoal" />
                    <span aria-hidden className="relative flex size-4 items-center justify-center">
                      <span className="absolute size-full animate-ping rounded-full bg-gold/60" />
                      <span className="size-2.5 rounded-full bg-gold ring-4 ring-ivory" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-linear-to-t from-ivory via-ivory/90 to-transparent p-6 pt-16 sm:flex-row sm:items-end sm:justify-between sm:p-8 sm:pt-20">
                    <p className="max-w-xs text-xs leading-relaxed text-muted">
                      {c.mapPreview}
                    </p>
                    <Button variant="outline-dark" onClick={() => setMapLoaded(true)} className="shrink-0">
                      <MapPin aria-hidden className="size-3.5" strokeWidth={1.5} />
                      {c.loadMap}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
