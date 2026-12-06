import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu as MenuIcon, X } from 'lucide-react'
import { OPENING_HOURS, SITE } from '../data/site'
import { PAGE_KEYS, PAGE_META } from '../data/routes'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { useScrollLock } from '../hooks/useScrollLock'
import { useI18n } from '../i18n/useI18n'
import { Link, useRouter } from '../router'
import { Logo } from './ui/Logo'
import { ButtonLink } from './ui/Button'
import { LanguageSwitcher } from './ui/LanguageSwitcher'
import { FacebookIcon, InstagramIcon } from './ui/SocialIcons'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(40)
  const { path } = useRouter()
  const { t, pick, to, page } = useI18n()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const wasOpen = useRef(false)

  useScrollLock(open)

  // Escape closes; focus moves into the panel on open and back to the toggle on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true
      const timer = window.setTimeout(() => firstLinkRef.current?.focus(), 250)
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
      window.addEventListener('keydown', onKey)
      return () => {
        window.clearTimeout(timer)
        window.removeEventListener('keydown', onKey)
      }
    }
    if (wasOpen.current) toggleRef.current?.focus()
  }, [open])

  // Close the mobile menu if the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Close the mobile menu whenever the page (or language) changes.
  useEffect(() => setOpen(false), [path])
  const close = () => setOpen(false)

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-700 ease-[var(--ease-elegant)] ${
        solid && !open
          ? 'bg-charcoal/90 py-3 shadow-[0_1px_0_rgba(184,154,101,0.18)] backdrop-blur-md'
          : open
            ? 'bg-transparent py-3'
            : 'bg-transparent py-5 lg:py-7'
      }`}
    >
      <nav aria-label={t.nav.mainLabel} className="container-x relative z-50 flex items-center justify-between gap-6">
        {/* Accessible name starts with the visible wordmark ("La Tavola Roma"), then says where it goes. */}
        <Link to={to('home')} onClick={close} className="shrink-0">
          <Logo />
          <span className="sr-only">, {t.nav.homeLabel}</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {PAGE_KEYS.map((key) => {
            const isActive = page === key
            return (
              <li key={key}>
                <Link
                  to={to(key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap py-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive ? 'text-ivory' : 'text-ivory/65 hover:text-ivory'
                  }`}
                >
                  {pick(PAGE_META[key].label)}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-500 ease-[var(--ease-elegant)] ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4">
          <LanguageSwitcher className="hidden sm:flex" />
          {/* Hidden only at 1024–1279px, where the full link list needs the room ("Rezervime" stays in it). */}
          <span className="hidden sm:block lg:hidden xl:block">
            <ButtonLink to={to('reservations')} onClick={close} variant="gold" className="!min-h-11 !px-6">
              {t.nav.book}
            </ButtonLink>
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="-mr-2 flex size-12 items-center justify-center text-ivory transition-colors hover:text-gold lg:hidden"
          >
            {open ? <X className="size-6" strokeWidth={1.25} /> : <MenuIcon className="size-6" strokeWidth={1.25} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.siteNav}
            className="grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-charcoal lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="container-x flex flex-1 flex-col pt-28 pb-10">
              <ul className="flex flex-col">
                {PAGE_KEYS.map((key, i) => (
                  <motion.li
                    key={key}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      to={to(key)}
                      onClick={close}
                      aria-current={page === key ? 'page' : undefined}
                      className="group flex items-baseline justify-between py-4 font-serif text-[2.1rem] leading-none text-ivory transition-colors hover:text-gold sm:text-5xl"
                    >
                      <span>{pick(PAGE_META[key].label)}</span>
                      <span className="font-sans text-[0.65rem] tracking-[0.2em] text-gold/70">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-auto pt-10"
              >
                <ButtonLink to={to('reservations')} onClick={close} variant="gold" arrow className="w-full">
                  {t.nav.book}
                </ButtonLink>
                <div className="mt-10 grid grid-cols-2 gap-6 text-sm text-ivory/60">
                  <div>
                    <p className="eyebrow mb-3">{t.nav.visit}</p>
                    <p>{SITE.address.street}</p>
                    <p>{SITE.address.city}</p>
                  </div>
                  <div>
                    <p className="eyebrow mb-3">{t.nav.hours}</p>
                    {OPENING_HOURS.filter((h) => !h.closed).map((h) => (
                      <p key={h.short.en} className="text-[0.8rem]">
                        <span className="text-ivory/80">{pick(h.short)}</span> {pick(h.hours)}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-between gap-4">
                  <div className="flex gap-3">
                    <a
                      href={SITE.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.nav.instagram}
                      className="flex size-11 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                    >
                      <InstagramIcon />
                    </a>
                    <a
                      href={SITE.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.nav.facebook}
                      className="flex size-11 items-center justify-center border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                    >
                      <FacebookIcon />
                    </a>
                  </div>
                  <LanguageSwitcher size="lg" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
