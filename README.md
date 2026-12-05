# Vasudha Stay Inn — UI Redesign

A cinematic, scroll-driven redesign of [vasudhastayinn.com](https://vasudhastayinn.com/) for Vasudha Stay Inn, Jagtial. **UI only**: every booking, enquiry and availability screen runs on static/mock data. There is no backend.

> The guest *arrives*: they stand before the facade at dusk, walk through the doors into the corridor, choose a room and glide into the suite, where the booking bar rises to meet them.

---

## How to run

Requirements: Node.js 20+ (built on Node 24) and npm.

```bash
npm install
npm run dev          # http://localhost:3000  (add -- -p 3200 to change the port)
npm run build        # production build
npm start            # serve the production build
npm run lint
```

Deploy: import the repo in Vercel. It detects Next.js and needs no settings or environment variables.

## Tech

| | |
|---|---|
| Framework | Next.js 16 (App Router, static prerendering) · React 19 · TypeScript |
| Styling | Tailwind CSS v4, tokens defined in `src/app/globals.css` (`@theme`) |
| Fonts | Cormorant Garamond (display) + Jost (text) via `next/font` (self-hosted, no layout shift) |
| Images | `next/image`: AVIF/WebP, responsive `sizes`, lazy below the fold |
| Motion | Scroll progress → CSS custom properties, transform/opacity only (GPU), `prefers-reduced-motion` respected |

## Folder structure

```
public/images/            hotel photography (from the current site)
src/
  app/                    routes: one folder per page
    layout.tsx            fonts, skip link, header, footer
    page.tsx              Home
    not-found.tsx         404
    globals.css           design tokens + motion system
  components/
    layout/               Header, Footer, Logo, PageHero
    home/                 Journey (cinematic hero), BookingBar, HomeSections
    ui/                   Button, Icon, Reveal, TiltCard, SectionHeading
  data/                   site.ts, rooms.ts, amenities.ts (static content)
```

## Design tokens

| Token | Value | Use |
|---|---|---|
| `plum-950` | `#190a17` | Night backgrounds, footer, hero veil |
| `plum-900` | `#261024` | Headings on light, primary buttons |
| `plum-600` | `#66325e` | Accent italics |
| `beige-50` | `#fcf8f2` | Page background |
| `beige-100` / `200` | `#f6efe4` / `#ece1d0` | Alternate sections, dividers |
| `gold-300` | `#e2c88d` | CTAs, eyebrows on dark, focus ring family |
| `gold-400` | `#cfa962` | Focus outline, icon accents |
| `gold-700` | `#765820` | Eyebrows on light (AA contrast) |
| `rose-100` / `200` | `#f8e7e6` / `#f0d2d4` | Offer cards, selection, soft glows |
| `rose-500` | `#a85a6d` | Tags, error text |
| `ink` / `muted` | `#24131f` / `#66545f` | Body text |
| `ease-luxe` | `cubic-bezier(.22,1,.36,1)` | All transitions |

Type scale: `display` (Cormorant 500, tight leading) for H1/H2, `eyebrow` (Jost 500, 0.28em tracking, uppercase) for labels, Jost 400 body at 1.65 line-height.

## Components

| Component | Purpose |
|---|---|
| `Journey` | Pinned 520svh scroll scene with four beats: facade → corridor → room picker → suite + booking bar. Hidden panels are `inert` so keyboard focus never lands on invisible controls. |
| `BookingBar` | Ivory check-availability form; validates dates and passes `checkin`, `checkout`, `guests`, `room` to `/booking`. |
| `Header` | Transparent over the hero, frosted plum on scroll; mobile menu dialog with focus trap and Esc. |
| `Footer` | Contact (phone, WhatsApp, email), address, site links. |
| `PageHero` | Interior-page hero with a Ken Burns zoom. |
| `Button` / `ButtonLink` | `gold`, `plum`, `outline`, `outlineLight` variants. |
| `Reveal` | Fade-up on scroll (IntersectionObserver). |
| `TiltCard` | Subtle 3D pointer tilt (mouse only). |
| `SectionHeading` | Eyebrow + H2 + lead, light/dark tones. |
| `Icon` | Inline line-icon set (decorative, `aria-hidden`). |

## Accessibility

- Skip link, landmark regions, one `h1` per page, ordered headings
- Visible gold `:focus-visible` ring on every interactive element
- Alt text on all meaningful images (decorative layers use `alt=""`)
- Text colours checked for WCAG AA against their backgrounds
- Reduced-motion users get the content without zooms or tilt

## Project phases

| Phase | Scope | Status |
|---|---|---|
| **1. Foundation & cinematic Home** | Design system, fonts, layout shell, scroll-zoom journey, home sections, booking bar, 404, README | ✅ Done |
| **2. Real footage + Rooms & Gallery** | Swap stills for the hotel's zoom videos (scroll-scrubbed, poster frames, lazy loaded); Rooms list with filters; Room details (photo viewer, amenities, booking card); Gallery (filters, lightbox, keyboard) | Waiting on videos |
| **3. Content & booking screens** | About, Offers, Location (map + landmarks), Contact (validated form, phone, WhatsApp, email), Policies & FAQ, five-step Booking flow with mock confirmation | Planned |
| **4. Polish & hand-off** | Accessibility and responsive audit, performance (Lighthouse), before/after screenshots of every page, Lighthouse report screenshots, final README, Vercel deploy | Planned |

## Content source

Copy, room details, prices, amenities, address and contact details are taken from the current site, [vasudhastayinn.com](https://vasudhastayinn.com/). Rates are indicative and shown for design purposes.
