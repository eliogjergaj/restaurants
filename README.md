# La Tavola: Modern Italian Restaurant Website

A responsive, bilingual (**Albanian first, English second**) multi-page website for **La Tavola**,
a modern Italian restaurant. Built with React, TypeScript, Vite, Tailwind CSS v4 and Motion.
Every page is prerendered to static HTML for SEO.

Guests book a table through **WhatsApp** or **email**. The restaurant's phone number and email
address are **never displayed** on the site and are **not stored in this repository**.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the two values (see "Private contact settings")
npm run dev                  # development server at http://localhost:5173
npm run build                # type-check, build, and prerender every page to dist/
npm run preview              # serve the production build at http://localhost:4173
```

## Private contact settings

Reservations are delivered to private channels configured in `.env.local`. Git ignores this file,
so the details never reach GitHub.

| Variable | What it does |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | The WhatsApp number that receives reservations. Any format works (`069 123 4567`, `+355 69 123 4567`). It is embedded in the build in encoded form and only used when a guest taps a WhatsApp button. It never appears as text on the page or in the HTML. |
| `VITE_WEB3FORMS_ACCESS_KEY` | Key for email delivery through [Web3Forms](https://web3forms.com) (free, 250 emails a month). The destination email address is stored in your Web3Forms account, not in the website. |

**Getting the email key (one-time, about one minute):**

1. Open [web3forms.com](https://web3forms.com), enter the email address that should **receive**
   reservations, and click *Create Access Key*.
2. The key arrives in that inbox. Paste it into `.env.local` as `VITE_WEB3FORMS_ACCESS_KEY=…`.
3. Restart `npm run dev` or rebuild.

Until a key is set, the form offers WhatsApp only. The WhatsApp/Email choice appears automatically
once the key exists.

**What guests can and cannot see:** the number and email are not shown anywhere on the site. When a
guest chooses WhatsApp, their WhatsApp app opens a chat with the restaurant, so WhatsApp itself shows
the number they are messaging. No website can prevent that. With email, the guest never sees the
restaurant's address.

### How a reservation arrives

- **WhatsApp:** the guest's WhatsApp opens with a ready-made message, written in the guest's language,
  containing their name, date, time, number of guests, special requests and a reference such as
  `LT-7KQ2MX`. The guest taps *Send*.
- **Email:** a message arrives in the restaurant inbox, always written in Albanian, with the subject
  `Rezervim i ri: <name> · <date>, ora <time> · <n> persona` and all details. It notes the guest's
  language. Replying to the email goes straight to the guest.

The form validates the reservation before sending. It checks opening days (closed on Mondays), lunch
and dinner seatings, Sunday's earlier close, a 90-day booking window and up to 10 guests online.
Larger groups are directed to WhatsApp.

## Pages, languages and SEO

| Page | Albanian (primary) | English |
| --- | --- | --- |
| Home | `/` | `/en` |
| Our Story | `/historia` | `/en/our-story` |
| Menu | `/menuja` | `/en/menu` |
| Gallery | `/galeria` | `/en/gallery` |
| Reservations | `/rezervime` | `/en/reservations` |
| Contact | `/kontakt` | `/en/contact` |
| Unknown URL | `404.html`: bilingual, HTTP 404, `noindex` | |

- **Prerendered HTML.** `npm run build` writes each page in each language to its own file.
  Search engines get the full content without running JavaScript. React then takes over the
  existing HTML in the browser (hydration).
- **Language signals.** Each page has the correct `<html lang>`, `hreflang` links to its counterpart
  in the other language (with `x-default` pointing to Albanian) and `og:locale`. The same pairs are
  listed in `sitemap.xml`.
- **Metadata per page and language.** Titles, descriptions and canonical URLs live in `src/data/routes.ts`.
- **SQ / EN switcher** in the header, mobile menu and footer. It keeps the visitor on the same page.

### Translations

- Interface text: `src/i18n/ui.ts`. The Albanian dictionary is the source of truth. TypeScript fails
  the build if any English key is missing or extra.
- Content: `src/data/menu.ts`, `src/data/content.ts` and `src/data/site.ts` hold each text as
  `{ sq: '…', en: '…' }` next to shared data such as prices.
- Dish names stay in Italian in both languages.

## Project structure

```
scripts/prerender.mjs     Build step: one HTML file per page and language, 404.html, sitemap.xml, robots.txt
src/
  App.tsx                 App shell: picks the page and language from the URL, keeps <head> in sync
  router.tsx              Small History-API router and <Link>
  entry-server.tsx        Server entry used at build time to prerender pages
  pages/index.tsx         Page components (Home, Our Story, Menu, Gallery, Reservations, Contact, 404)
  i18n/                   Languages, interface dictionaries, useI18n() hook
  data/                   Routes and SEO metadata, restaurant details, menu, gallery, reviews
  lib/
    contact.ts            Private channels: WhatsApp link and Web3Forms email delivery
    reservations.ts       Validation, seating rules, WhatsApp message and email content
    images.ts             Unsplash photo IDs and responsive URL helpers
  hooks/                  Scroll lock, scroll position, mounted state, accessible dialogs
  components/             Navbar, Hero, PageHero, About, Menu, SignatureDishes, Gallery,
                          Reservations, Testimonials, Contact, Footer, BackToTop, ui/…
```

## Deploying

1. Set `VITE_WHATSAPP_NUMBER` and `VITE_WEB3FORMS_ACCESS_KEY` as **environment variables** on your host
   (Netlify, Vercel and Cloudflare Pages all have a settings page for them). The build uses them;
   `.env.local` stays on your computer.
2. Build command: `npm run build`. Publish directory: `dist`.
3. The host must serve `/menuja` from `menuja/index.html` and unknown URLs from `404.html`.
   Netlify, Vercel, Cloudflare Pages and GitHub Pages do this by default. For Nginx:

   ```nginx
   location / {
     try_files $uri $uri/index.html =404;
   }
   error_page 404 /404.html;
   ```

Before launch:

- Replace the placeholder domain `https://latavola.example` in `SITE_URL` (`src/data/routes.ts`)
  and in `index.html`.
- Replace the example street address in `src/data/site.ts` and `index.html`.
- Replace the social media links in `src/data/site.ts`.
- Replace the sample reviews in `src/data/content.ts`. They are labelled as samples on the site.
- After the site is live, submit `https://your-domain/sitemap.xml` in Google Search Console.

## Photography

Images come from Unsplash under the [Unsplash License](https://unsplash.com/license) and are served
by its CDN, which handles resizing and format selection. Replace them with the restaurant's own
photography by changing the IDs or URLs in `src/lib/images.ts`.
