# La Tavola: Modern Italian Restaurant Website

A responsive multi-page website for **La Tavola**, a fictional modern Italian restaurant.
Built with React, TypeScript, Vite, Tailwind CSS v4 and Motion. Every page is prerendered to static HTML for SEO.

> **Demo content.** La Tavola is fictional. The address, phone number, email and reviews are
> placeholders, and the reservation form is simulated. See "Going live" below.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # type-check, build, and prerender every page to dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Pages and SEO

| URL | Page | Contents |
| --- | --- | --- |
| `/` | Home | Hero, story teaser, chef's recommendations, reviews |
| `/our-story` | Our Story | The full story, the philosophy and key figures |
| `/menu` | Menu | Tabbed menu (all 24 dishes are in the HTML), full-menu dialog, signature dishes |
| `/gallery` | Gallery | Asymmetric grid with a lightbox |
| `/reservations` | Reservations | Booking form, opening hours, large parties |
| `/contact` | Contact | Address, hours, directions, map |
| any other URL | 404 | Branded "page not found", served with HTTP status 404 and marked `noindex` |

How a page gets indexed:

- **Prerendered HTML.** `npm run build` renders every route to its own file (`dist/menu/index.html`, …).
  Search engines and link previews get the full content without running JavaScript. React then takes
  over the existing HTML in the browser (hydration).
- **Metadata per page.** Each page has its own `<title>`, meta description, canonical URL and
  Open Graph tags, defined in `src/data/routes.ts`.
- **`sitemap.xml` and `robots.txt`** are generated in `dist/` at build time.
- **Real links.** Navigation uses normal `<a href="/menu">` links that crawlers follow. A small built-in
  router (`src/router.tsx`) swaps pages without a full reload and keeps the Back button working.
- One `<h1>` per page, breadcrumbs on inner pages, and `Restaurant` structured data.

### Deploying

Upload the contents of `dist/` to any static host. The host must serve `/menu` from `menu/index.html`
and unknown URLs from `404.html`. Netlify, Vercel, Cloudflare Pages and GitHub Pages do this by default.
For Nginx:

```nginx
location / {
  try_files $uri $uri/index.html =404;
}
error_page 404 /404.html;
```

Before launch, replace the placeholder domain `https://latavola.example` with the real one. It is set
in `SITE_URL` in `src/data/routes.ts` and in `index.html`.

## Features

| Area | What it does |
| --- | --- |
| Navigation | Sticky header that turns solid on scroll. The current page is highlighted. Full-screen animated mobile menu that closes with Escape and manages focus. Page changes are announced to screen readers. |
| Hero | Full-screen image with a parallax effect, staggered headline reveal, two calls to action and a scroll cue. |
| Our Story | Asymmetric layout of text and overlapping images. The home page shows a teaser that links to the full story page, which adds the philosophy pillars and key figures. |
| Signature Menu | Six categories in accessible tabs: arrow keys, Home and End all work. Each category has its own cross-fading photo and dietary labels (V, VG, GF, Signature). "View Full Menu" opens the whole menu in a dialog. |
| Chef's Recommendations | Three staggered dish cards with a hover zoom, a reveal and a link to booking. |
| Gallery | Nine images in an asymmetric grid. Clicking one opens a lightbox with keyboard, button and swipe navigation, a counter, captions, a loading state and preloading of the next images. |
| Reservations | Validated booking form: required fields, email and phone format, no Mondays, no past dates, a 90-day window, real lunch and dinner seatings, an earlier Sunday close and party size. Shows inline errors, an error summary, a loading state, a confirmation with a reference number and an offline error. Clearly marked as simulated. |
| Testimonials | Carousel that plays automatically, pauses on hover or focus and does not play for users who turn off motion. Has previous/next buttons and progress indicators. |
| Contact | Address, phone, email and hours. "Get Directions" opens Google Maps. The interactive map loads only when the visitor clicks, so the page does not contact Google before then. Social links. |
| Footer | Closing call to action, navigation, contact details, opening hours, social links and copyright. |
| Global | Back-to-top button, smooth scrolling, scroll reveal animations, a skip link and support for reduced motion. |

## Project structure

```
scripts/prerender.mjs     Build step: writes one HTML file per page, 404.html, sitemap.xml, robots.txt
src/
  App.tsx                 App shell: picks the page for the URL, updates title and meta tags
  router.tsx              Small History-API router and the <Link> component
  entry-server.tsx        Server entry used at build time to prerender pages
  pages/index.tsx         The seven pages (Home, Our Story, Menu, Gallery, Reservations, Contact, 404)
  index.css               Tailwind theme (brand colours, fonts, easing) and base styles
  data/
    routes.ts             Page URLs, titles, descriptions and SITE_URL
    site.ts               Name, address, contact, hours and seatings
    menu.ts               Menu categories and dishes
    content.ts            Signature dishes, gallery images and testimonials
  lib/
    images.ts             Unsplash photo IDs and responsive URL/srcset helpers
    reservations.ts       Validation, seating rules and the simulated booking service
    scroll.ts             Smooth section scrolling with URL hash sync
  hooks/                  Scroll lock, scroll position, mounted state and accessible dialog behaviour
  components/
    Navbar, Hero, PageHero, About, Menu, SignatureDishes, Gallery,
    Reservations, Testimonials, Contact, Footer, BackToTop
    menu/                 DishRow, DietaryLegend, FullMenuDialog
    gallery/              Lightbox
    reservations/         Field
    ui/                   Button, Reveal, SectionHeading, Photo, Logo, SocialIcons
```

You can change most of the content in `src/data/` without touching the components.

## Going live: integration checklist

1. **Reservations.** The form is simulated and sends no data anywhere.
   - Replace the body of `submitReservation()` in `src/lib/reservations.ts` with a call to your
     booking backend (for example `POST /api/reservations`) or a provider such as TheFork,
     OpenTable, Resy or SevenRooms.
   - Map the response to `ReservationConfirmation`.
   - Keep validating on the server as well. The browser checks only help visitors fill in the form.
   - Remove the "Demo booking form" notices in `src/components/Reservations.tsx`.
   - Confirmation emails need a backend or an email service (for example Postmark or SendGrid).
2. **Business details and domain.** Update `src/data/site.ts` (address, `mapQuery`, phone, email,
   social URLs and hours) and `SITE_URL` in `src/data/routes.ts`. Also update the JSON-LD structured
   data and URLs in `index.html`. All of these currently use placeholders and the `latavola.example` domain.
   After the site is live, submit `https://your-domain/sitemap.xml` in Google Search Console.
3. **Map.** The embed uses Google Maps' keyless `output=embed` URL. For a branded map, use the
   Maps Embed API with an API key.
4. **Reviews.** Replace the sample testimonials in `src/data/content.ts` with real ones, or with a reviews widget.
5. **Photography.** Images come from Unsplash under the [Unsplash License](https://unsplash.com/license)
   and are served by its CDN, which handles resizing and format selection. Replace them with the
   restaurant's own photography by changing the IDs or URLs in `src/lib/images.ts`.

## Performance and SEO notes

- Responsive `srcset` and `sizes` on every photo. Images below the fold load lazily. The hero image is preloaded with high fetch priority.
- Semantic structure: one `h1`, one `h2` per section, landmarks, labelled dialogs, ARIA tabs and a skip link.
- Meta description, Open Graph and Twitter tags, and `Restaurant` structured data (marked as fictional).
- Only four runtime dependencies: `react`, `react-dom`, `motion` and `lucide-react`. The router is built in.
