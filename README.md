# Vertex

Multi-page site for **Vertex**, an independent software consultancy in Rotterdam.
Built with Next.js 16 (App Router, Turbopack), React 19, and plain CSS.

## Design: "The Turning Point"

A vertex is where a line bends. One cobalt line runs flat under the hero,
bends at an orange vertex dot (which leans toward the pointer), and climbs out
of the top-right corner.

- **Palette:** paper `#F1F2EC`, ink `#0B102A`, cobalt `#1D33F2`, tangerine
  `#FF5B1A`, pale blue `#D5DCFF`
- **Type:** Bricolage Grotesque (display) and Instrument Sans (body), loaded
  via `next/font/google` and self-hosted
- **Color fields:** paper heroes, alternating cobalt / ink / paper story bands,
  a tangerine contact band, an ink footer
- **No** cards, shadows, gradients, rounded pills, or scroll-reveal effects.
  One entrance moment (the line draws in) and pointer/feedback motion only.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, services overview, the Turning Point Finder, contact band |
| `/services` | Service index with figures, includes, and the finder |
| `/services/[slug]` | Service detail: meta strip, deliverables, four phases, related work, FAQ, next service, contact band |
| `/work` | Filterable case studies (All / Product engineering / Platform modernisation / Cloud and reliability) |
| `/work/[slug]` | Case study: headline metrics, challenge, approach, client quote, next case |
| `/about` | Stats, story, four principles, team, link to work |
| `/contact` | Inline booking form, studio facts, "what happens next", FAQ |
| anything else | Styled 404 ("This page took a wrong turn.") |

All pages are statically generated (service and case-study slugs come from
`src/lib/services.js` and `src/lib/work.js` via `generateStaticParams`).

## Features

- **Booking dialog** — every "Book an intro call" button opens a native
  `<dialog>` modal with focus trapping, Escape/backdrop close, scroll lock, and
  focus restoration. The form validates name, email, and message inline, then
  composes an email (recipient, subject, and body) from the details. The
  visitor sends it from their own mail app via "Open email app" or copies the
  composed message — there is no backend.
- **Inline booking form on `/contact`** — the same `BookingForm` component as
  the dialog, rendered in the page with its own id prefix so both can coexist.
- **Service-specific booking** — "Talk about this" / "Talk about this service"
  buttons preselect that service as the topic.
- **Turning Point Finder** (home and `/services`) — pick what's slowing you down
  and the cobalt panel recommends a service, links to its detail page, and
  offers a "Talk about this" button with the topic preselected.
- **Work filter** — client-side filter chips with counts; the list updates
  instantly, keeps `aria-pressed` state, and announces the result count.
- **FAQ accordions** — native `<details>`/`<summary>` on service and contact
  pages.
- **Route-aware navigation** — Services / Work / About / Contact via
  `next/link`; the current section is underlined with `aria-current="page"`.
  Below 720px the links collapse into a menu panel that closes on navigation,
  link click, Escape, or when the viewport grows past 720px.
- **No public email address** — the contact address is not shown anywhere on
  the site. Booking requests are addressed behind the scenes: the form composes
  the message and hands it to the visitor's own email app.
- **Skip link**, back-to-top link, and reduced-motion support.

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — start the production server

## Structure

- `src/app/layout.js` — root layout: fonts, metadata (title template), skip
  link, Navbar, `<main id="main">`, Footer, BookingDialog
- `src/app/page.js` — home: Hero, Services, TurningPointFinder, ContactBand
- `src/app/services/page.js`, `src/app/services/[slug]/page.js`
- `src/app/work/page.js`, `src/app/work/[slug]/page.js`
- `src/app/about/page.js`, `src/app/contact/page.js`, `src/app/not-found.js`
- `src/app/globals.css` — tokens, layout, and all component styles
- `src/lib/services.js` — services: copy, includes, deliverables, phases, FAQ, related work
- `src/lib/work.js` — case studies: metrics, challenge, approach, quote, tags
- `src/lib/booking.js` — the hidden recipient address (`CONTACT_EMAIL`, used
  only to address the composed message), topics, time windows, and the
  mailto/subject/body builders
- `src/components/Navbar.js` — client: route-aware links, active state, mobile menu
- `src/components/Hero.js` / `HeroLine.js` — hero copy and the interactive line
- `src/components/PageHero.js` — shared inner-page hero
- `src/components/Services.js` / `ServiceFigure.js` — home services list and line figures
- `src/components/TurningPointFinder.js` — client: the interactive picker
- `src/components/WorkFilter.js` — client: filter chips + case-study list
- `src/components/Faq.js` — `<details>` accordion
- `src/components/ContactBand.js` — tangerine contact band
- `src/components/Footer.js` — brand blurb, Explore / Services / Studio columns
- `src/components/BookCallButton.js` — client button that opens the dialog
- `src/components/BookingDialog.js` — client: the modal + `BookingForm`
- `src/components/BookingForm.js` — client: shared form, validation, composed message

## Using a real form backend

The booking form intentionally needs no server. To send submissions directly
instead, replace the `setSent({ mailto, ... })` step in
`src/components/BookingForm.js` with a `fetch` POST to your endpoint (or a
form service) and keep the same success panel. Update `CONTACT_EMAIL` in
`src/lib/booking.js` to change the hidden recipient address (it is defined
there once and never rendered).

## Accessibility notes

- Visible `:focus-visible` outlines, inverted for the dark and orange bands
- Native `<dialog>` modal with an inert background; focus moves to the first
  field on open, to the confirmation heading after submit, and back to the
  trigger on close
- Form errors are linked with `aria-describedby` and `aria-invalid`
- `aria-pressed` on finder options and filter chips; `aria-live` status for the
  finder panel and the filter result count
- `aria-expanded` / `aria-controls` on the mobile menu button
- `prefers-reduced-motion` disables the line animation, pointer response,
  menu/dialog/card animations, and transitions

## Notes

- JavaScript (no TypeScript), plain CSS, one font pair, three runtime
  dependencies (`next`, `react`, `react-dom`).
- All copy, figures, clients, and quotes are placeholder content.
- Next.js 16 conventions were verified against `node_modules/next/dist/docs/`.
