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
  return (
    <>
      <PageHero
        crumb="Our Story"
        eyebrow="Since 2009"
        title={
          <>
            A Family Table <em className="text-beige">in the Heart of Rome</em>
          </>
        }
        intro="Three generations of recipes, one simple belief: the table is where Italy truly lives."
        photo="openKitchen"
        alt="Chef working in La Tavola's open kitchen under warm pendant lights"
      />
      <About variant="full" />
      <Testimonials />
    </>
  )
}

export function MenuPage() {
  return (
    <>
      <PageHero
        crumb="Menu"
        eyebrow="Il Menù"
        title={
          <>
            Our Menu, <em className="text-beige">Made by Hand</em>
          </>
        }
        intro="Antipasti, fresh pasta rolled every morning, wood-fired pizza and Italian desserts, guided by the seasons."
        photo="tagliatelle"
        alt="Fresh tagliatelle tossed with sauce in a pan"
      />
      <Menu />
      <SignatureDishes />
    </>
  )
}

export function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="La Tavola in Pictures"
        title={
          <>
            Gallery <em className="text-beige">&amp; Atmosphere</em>
          </>
        }
        intro="Step inside our dining room, our kitchen and our summer terrace."
        photo="interiorHall"
        alt="Spacious restaurant dining hall with industrial lighting and large windows"
      />
      <Gallery />
    </>
  )
}

export function ReservationsPage() {
  return (
    <>
      <PageHero
        crumb="Reservations"
        eyebrow="Book a Table"
        title={
          <>
            Reservations <em className="text-beige">&amp; Private Dining</em>
          </>
        }
        intro="Lunch and dinner, Tuesday to Sunday. Book online for up to 10 guests."
        photo="interiorModern"
        alt="Elegant modern dining room with set tables and warm wood details"
      />
      <Reservations />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Find Us"
        title={
          <>
            Contact <em className="text-beige">&amp; Directions</em>
          </>
        }
        intro="A few steps from Piazza Navona, in Rome’s historic centre."
        photo="terrace"
        alt="Restaurant terrace with set tables overlooking the water at golden hour"
      />
      <Contact />
    </>
  )
}

export function NotFoundPage() {
  return (
    <section
      aria-labelledby="page-title"
      className="grain relative flex min-h-[80svh] items-center bg-charcoal pt-28 text-center"
    >
      <div className="container-x">
        <p className="eyebrow">Error 404</p>
        <h1 id="page-title" className="display mt-6 text-5xl text-ivory sm:text-7xl">
          This Table <em className="text-beige">Doesn’t Exist</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ivory/65">
          The page you are looking for may have moved. Let us show you back to the dining room.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/" variant="gold" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink to="/menu" variant="outline-light">
            View the Menu
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
