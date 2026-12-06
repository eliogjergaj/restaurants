import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Menu } from '../components/Menu'
import { SignatureDishes } from '../components/SignatureDishes'
import { Gallery } from '../components/Gallery'
import { Reservations } from '../components/Reservations'
import { Testimonials } from '../components/Testimonials'
import { Contact } from '../components/Contact'
import { PageHero } from '../components/PageHero'
import { ButtonLink } from '../components/ui/Button'
import { PAGE_META, PATHS } from '../data/routes'
import { useI18n } from '../i18n/useI18n'
import { Link } from '../router'

export function HomePage() {
  return (
    <>
      <Hero />
      <About variant="teaser" />
      <SignatureDishes showMenuLink />
      <Testimonials />
    </>
  )
}

export function StoryPage() {
  const { t, pick } = useI18n()
  const p = t.pages.story
  return (
    <>
      <PageHero
        crumb={pick(PAGE_META.story.label)}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <em className="text-beige">{p.titleB}</em>
          </>
        }
        intro={p.intro}
        photo="openKitchen"
        alt={p.alt}
      />
      <About variant="full" />
      <Testimonials />
    </>
  )
}

export function MenuPage() {
  const { t, pick } = useI18n()
  const p = t.pages.menu
  return (
    <>
      <PageHero
        crumb={pick(PAGE_META.menu.label)}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <em className="text-beige">{p.titleB}</em>
          </>
        }
        intro={p.intro}
        photo="tagliatelle"
        alt={p.alt}
      />
      <Menu />
      <SignatureDishes />
    </>
  )
}

export function GalleryPage() {
  const { t, pick } = useI18n()
  const p = t.pages.gallery
  return (
    <>
      <PageHero
        crumb={pick(PAGE_META.gallery.label)}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <em className="text-beige">{p.titleB}</em>
          </>
        }
        intro={p.intro}
        photo="interiorHall"
        alt={p.alt}
      />
      <Gallery />
    </>
  )
}

export function ReservationsPage() {
  const { t, pick } = useI18n()
  const p = t.pages.reservations
  return (
    <>
      <PageHero
        crumb={pick(PAGE_META.reservations.label)}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <em className="text-beige">{p.titleB}</em>
          </>
        }
        intro={p.intro}
        photo="interiorModern"
        alt={p.alt}
      />
      <Reservations />
    </>
  )
}

export function ContactPage() {
  const { t, pick } = useI18n()
  const p = t.pages.contact
  return (
    <>
      <PageHero
        crumb={pick(PAGE_META.contact.label)}
        eyebrow={p.eyebrow}
        title={
          <>
            {p.titleA} <em className="text-beige">{p.titleB}</em>
          </>
        }
        intro={p.intro}
        photo="terrace"
        alt={p.alt}
      />
      <Contact />
    </>
  )
}

/** Bilingual on purpose: a missing URL has no reliable language, so both are shown. */
export function NotFoundPage() {
  return (
    <section
      aria-labelledby="page-title"
      className="grain relative flex min-h-[80svh] items-center bg-charcoal pt-28 text-center"
    >
      <div className="container-x">
        <p className="eyebrow">Gabim 404 · Error 404</p>
        <h1 id="page-title" className="display mt-6 text-5xl text-ivory sm:text-7xl">
          Kjo Tavolinë <em className="text-beige">Nuk Ekziston</em>
        </h1>
        <p className="mt-3 font-serif text-xl italic text-ivory/50 sm:text-2xl" lang="en">
          This table doesn’t exist
        </p>
        <p className="mx-auto mt-8 max-w-md leading-relaxed text-ivory/65">
          Faqja që kërkoni mund të jetë zhvendosur. Ju ftojmë të ktheheni në sallë.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to={PATHS.sq.home} variant="gold" arrow>
            Kthehu në Kryefaqe
          </ButtonLink>
          <ButtonLink to={PATHS.sq.menu} variant="outline-light">
            Shiko Menunë
          </ButtonLink>
        </div>
        <p className="mt-10 text-sm text-ivory/50" lang="en">
          The page you are looking for may have moved.{' '}
          <Link to={PATHS.en.home} hrefLang="en" className="link-line text-gold">
            Continue in English
          </Link>
        </p>
      </div>
    </section>
  )
}
