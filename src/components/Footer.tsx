import { OPENING_HOURS, SITE } from '../data/site'
import { ROUTES } from '../data/routes'
import { Link } from '../router'
import { Logo } from './ui/Logo'
import { FacebookIcon, InstagramIcon } from './ui/SocialIcons'
import { ButtonLink } from './ui/Button'
import { useMounted } from '../hooks/useMounted'

export function Footer() {
  const mounted = useMounted()
  const year = mounted ? new Date().getFullYear() : __BUILD_YEAR__

  return (
    <footer className="grain relative overflow-hidden bg-charcoal text-ivory">
      {/* Closing call to action */}
      <div className="container-x border-b border-ivory/10 py-20 text-center lg:py-28">
        <p className="eyebrow">Buon appetito</p>
        <p className="display mx-auto mt-6 max-w-3xl text-4xl sm:text-6xl">
          Your table is <em className="text-beige">waiting.</em>
        </p>
        <ButtonLink to="/reservations" variant="gold" arrow className="mt-10">
          Book a Table
        </ButtonLink>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/55">{SITE.description}</p>
          <div className="mt-8 flex gap-2">
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (opens in a new tab)"
              className="flex size-11 items-center justify-center border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon />
            </a>
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook (opens in a new tab)"
              className="flex size-11 items-center justify-center border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {ROUTES.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="link-line text-ivory/65 transition-colors hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow">Contact</h2>
          <address className="mt-6 space-y-3 text-sm not-italic text-ivory/65">
            <p>
              {SITE.address.street}
              <br />
              {SITE.address.city}
            </p>
            <p>
              <a href={SITE.phoneHref} className="link-line hover:text-ivory">
                {SITE.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="link-line break-all hover:text-ivory">
                {SITE.email}
              </a>
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow">Opening Hours</h2>
          <dl className="mt-6 space-y-2 text-sm">
            {OPENING_HOURS.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 sm:justify-start lg:justify-between">
                <dt className="text-ivory/50 sm:w-36 lg:w-auto">{h.days}</dt>
                <dd className={h.closed ? 'italic text-ivory/40' : 'text-ivory/80'}>{h.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-ivory/10 pb-24 pt-8 text-xs sm:pb-8 sm:pr-24 lg:pr-28 text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {SITE.name}. All rights reserved.
        </p>
        <p>Fictional restaurant concept. Contact details are placeholders. Photography via Unsplash.</p>
      </div>
    </footer>
  )
}
