import { CalendarCheck } from 'lucide-react'
import { OPENING_HOURS, SITE } from '../data/site'
import { PAGE_KEYS, PAGE_META } from '../data/routes'
import { openWhatsApp } from '../lib/contact'
import { useI18n } from '../i18n/useI18n'
import { useMounted } from '../hooks/useMounted'
import { Link } from '../router'
import { Logo } from './ui/Logo'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui/SocialIcons'
import { ButtonLink } from './ui/Button'
import { LanguageSwitcher } from './ui/LanguageSwitcher'

export function Footer() {
  const { t, pick, to } = useI18n()
  const f = t.footer
  const mounted = useMounted()
  const year = mounted ? new Date().getFullYear() : __BUILD_YEAR__

  return (
    <footer className="grain relative overflow-hidden bg-charcoal text-ivory">
      {/* Closing call to action */}
      <div className="container-x border-b border-ivory/10 py-20 text-center lg:py-28">
        <p className="eyebrow">{f.ctaEyebrow}</p>
        <p className="display mx-auto mt-6 max-w-3xl text-4xl sm:text-6xl">
          {f.ctaA} <em className="text-beige">{f.ctaB}</em>
        </p>
        <ButtonLink to={to('reservations')} variant="gold" arrow className="mt-10">
          {f.book}
        </ButtonLink>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">{pick(SITE.description)}</p>
          <div className="mt-8 flex gap-2">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.instagram}
              className="flex size-11 items-center justify-center border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon />
            </a>
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.facebook}
              className="flex size-11 items-center justify-center border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <nav aria-label={f.explore} className="lg:col-span-2">
          <h2 className="eyebrow">{f.explore}</h2>
          <ul className="mt-5 space-y-1 text-sm">
            {PAGE_KEYS.map((key) => (
              <li key={key}>
                <Link to={to(key)} className="inline-block py-1.5 text-ivory/65 transition-colors hover:text-ivory">
                  {pick(PAGE_META[key].label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow">{f.contact}</h2>
          <address className="mt-6 space-y-4 text-sm not-italic text-ivory/65">
            <p>
              {SITE.address.street}
              <br />
              {SITE.address.city}
            </p>
            <p>
              <button
                type="button"
                onClick={() => openWhatsApp(t.contact.whatsappMessage)}
                className="link-line tap-area inline-flex cursor-pointer items-center gap-2 text-ivory/80 hover:text-ivory"
              >
                <WhatsAppIcon className="size-4 text-gold" />
                {f.whatsapp}
              </button>
            </p>
            <p>
              <Link to={to('reservations')} className="link-line tap-area inline-flex items-center gap-2 text-ivory/80 hover:text-ivory">
                <CalendarCheck aria-hidden className="size-4 text-gold" strokeWidth={1.5} />
                {f.bookOnline}
              </Link>
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow">{f.hours}</h2>
          <dl className="mt-6 space-y-2 text-sm">
            {OPENING_HOURS.map((h) => (
              <div key={h.days.en} className="flex justify-between gap-4 sm:justify-start lg:justify-between">
                <dt className="text-ivory/50 sm:w-40 lg:w-auto">{pick(h.days)}</dt>
                <dd className={`whitespace-nowrap ${h.closed ? 'italic text-ivory/40' : 'text-ivory/80'}`}>
                  {pick(h.hours)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-ivory/10 pb-24 pt-8 text-xs text-ivory/40 sm:flex-row sm:items-center sm:justify-between sm:pb-8 sm:pr-24 lg:pr-28">
        <p>
          © {year} {SITE.name}. {f.rights} {f.credit}
        </p>
        <LanguageSwitcher />
      </div>
    </footer>
  )
}
