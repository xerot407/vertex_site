# Vertex

Multi-page site for **Vertex**, an independent software consultancy in Rotterdam.
Built with Next.js 16 (App Router, Turbopack), React 19, and plain CSS.

## Design: "Calm by default"

The look is modelled on [ollama.com](https://ollama.com/): a white canvas, big
tight bold system-sans headlines, pill buttons, soft warm-grey bands, rounded
cards, and friendly black line-art characters.

- **Palette:** white `#FFFFFF`, ink `#000000` / `#1C1C1C`, body grey `#555555`,
  warm-soft band `#F7F6F4`, hairline `#E6E4E0`, black contrast band `#111111`.
  No colour accents — it is strictly monochrome.
- **Type:** the native system UI font stack (no web fonts to download or
  self-host). Headlines are bold with tight tracking; body copy is regular
  grey.
- **Shape language:** pill buttons, `18–24px` rounded cards and panels, soft
  warm-grey fields with hairline borders, no gradients.
- **Mascots and figures:** `VertexMark` (the rounded triangle with a face) is
  the logo; `HeroArt` is a hand-drawn line-art desk scene with two Vertex
  mascots that bob gently; `ServiceFigure` draws each service as a simple
  line icon.
- **Page rhythm:** centred white hero with the illustration, proof stats and
  client wordmarks; the services tab panel; the warm-grey finder band with a
  black result panel; a centred call-to-action; a quiet white footer.
- **Motion:** only subtle hover lifts, the mascot bob, the finder/tab panel
  fade-in, and the dialog entrance — all disabled under
  `prefers-reduced-motion`.

## Copy

The site copy was written with the `copywriting` skill from
[`coreyhaines31/marketingskills`](https://skills.sh/coreyhaines31/marketingskills/copywriting)
(v2.4.1, MIT), the most-installed copywriting skill on skills.sh.

- **Voice:** founder-led and plain. Short declarative sentences, concrete
  details from the case studies, British spelling (`modernise`, `prioritise`,
  `practise`). One or two deliberately quotable lines per page; everything
  else stays factual.
- **Structure:** each page names the reader's problem, says what we do about
  it, and closes with a 30-minute intro call. `ContactBand` gets page-specific
  `title` and `copy` on every page.
- **Avoided:** contrast reveals (`Not X. Y.`), negation lists, trailing
  pile-ons, em dashes in headlines and short copy, stock AI phrasing, and
  invented proof.
- **Source of truth:** service and case-study copy lives in
  `src/lib/services.js` and `src/lib/work.js`; page heroes and CTAs live in the
  page and component files.

All copy, figures, clients, and quotes are still placeholder content.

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
  and the dark result panel recommends a service, links to its detail page, and
  offers a "Talk about this" button with the topic preselected.
- **Work filter** — client-side filter chips with counts; the list updates
  instantly, keeps `aria-pressed` state, and announces the result count.
- **FAQ accordions** — native `<details>`/`<summary>` on service and contact
  pages.
- **Route-aware navigation** — Services / Work / About / Contact via
  `next/link`; the current section is underlined with `aria-current="page"`.
  On desktop, "Talk to us" (Contact) and "Book a call" sit on the right. Below
  780px the links collapse into a menu panel that closes on navigation, link
  click, Escape, or when the viewport grows past 780px.
- **No public email address** — the contact address is not shown anywhere on
  the site. Booking requests are addressed behind the scenes: the form composes
  the message and hands it to the visitor's own email app.
- **Skip link**, back-to-top link, and reduced-motion support.

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — start the production server

## Structure

- `src/app/layout.js` — root layout: metadata (title template), skip link,
  Navbar, `<main id="main">`, Footer, BookingDialog, Vercel Analytics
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
- `src/components/Hero.js` / `HeroArt.js` — hero copy, proof stats, client
  wordmarks, and the line-art desk scene
- `src/components/VertexMark.js` — the mascot logo mark (nav + footer)
- `src/components/PageHero.js` — shared centred inner-page hero
- `src/components/Services.js` / `ServiceFigure.js` — home services tab panel and line figures
- `src/components/TurningPointFinder.js` — client: the interactive picker
- `src/components/WorkFilter.js` — client: filter chips + case-study cards
- `src/components/Faq.js` — `<details>` accordion
- `src/components/ContactBand.js` — centred call-to-action band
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

- Visible `:focus-visible` outlines that follow the current text colour, so
  they stay visible on white, warm-grey, and black surfaces
- Native `<dialog>` modal with an inert background; focus moves to the first
  field on open, to the confirmation heading after submit, and back to the
  trigger on close
- Form errors are linked with `aria-describedby` and `aria-invalid`
- `aria-pressed` on finder options and filter chips; `aria-live` status for the
  finder panel and the filter result count
- `aria-expanded` / `aria-controls` on the mobile menu button
- `prefers-reduced-motion` disables the mascot bob, menu/dialog/card
  animations, and all transitions

## Notes

- JavaScript (no TypeScript), plain CSS, system fonts only, three runtime
  dependencies (`next`, `react`, `react-dom`) plus `@vercel/analytics`.
- All copy, figures, clients, and quotes are placeholder content.
- Next.js 16 conventions were verified against `node_modules/next/dist/docs/`.
