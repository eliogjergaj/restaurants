import { useState } from 'react'
import { Expand } from 'lucide-react'
import { GALLERY, type GalleryImage } from '../data/content'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Photo } from './ui/Photo'
import { Lightbox } from './gallery/Lightbox'
import { InstagramIcon } from './ui/SocialIcons'
import { SITE } from '../data/site'
import { useI18n } from '../i18n/useI18n'

const SPAN: Record<GalleryImage['span'], string> = {
  large: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  wide: 'col-span-2',
  square: '',
}

const SIZES: Record<GalleryImage['span'], string> = {
  large: '(min-width: 1024px) 50vw, 100vw',
  wide: '(min-width: 1024px) 50vw, 100vw',
  tall: '(min-width: 1024px) 25vw, 50vw',
  square: '(min-width: 1024px) 25vw, 50vw',
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const { t, pick } = useI18n()
  const g = t.gallery

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y bg-ivory">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow={g.eyebrow}
            title={
              <>
                {g.titleA} <em className="text-olive">{g.titleB}</em>
              </>
            }
            intro={g.intro}
          />
          <Reveal delay={0.15}>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line tap-area inline-flex items-center gap-3 pb-1 text-[0.7rem] uppercase tracking-[0.24em] text-charcoal"
            >
              <InstagramIcon className="size-4 text-gold" />
              {g.follow}
              <span className="sr-only">{g.newTab}</span>
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid auto-rows-[44vw] grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-[220px] sm:gap-3 lg:mt-20 lg:auto-rows-[clamp(200px,17vw,280px)] lg:grid-cols-4 lg:gap-4">
          {GALLERY.map((img, i) => (
            <Reveal as="li" key={img.photo} delay={(i % 4) * 0.08} className={`${SPAN[img.span]} min-h-0`}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-haspopup="dialog"
                aria-label={g.viewLarger(pick(img.caption))}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden bg-beige/40"
              >
                <Photo
                  photo={img.photo}
                  alt={pick(img.alt)}
                  sizes={SIZES[img.span]}
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-elegant)] group-hover:scale-[1.07]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-4 bottom-4 flex translate-y-2 items-end justify-between text-left opacity-0 transition-all duration-700 ease-[var(--ease-elegant)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:inset-x-5 sm:bottom-5"
                >
                  <span className="font-serif text-lg italic text-ivory sm:text-xl">{pick(img.caption)}</span>
                  <Expand className="size-4 shrink-0 text-gold" strokeWidth={1.25} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox images={GALLERY} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </section>
  )
}
