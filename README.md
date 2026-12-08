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

# audits and screenshots (start the production build first: npm run build && npm start)
npm run audit        # Lighthouse, every page, mobile + desktop -> docs/lighthouse/
npm run screenshots  # before/after screenshots -> docs/screenshots/
node scripts/a11y.mjs  # axe-core WCAG 2.1 AA + overflow check at 320-1440px
```

## Deploy on Vercel

No settings, environment variables or database are needed.

1. Push the code to GitHub (`main` branch of `vasudha-ui-1`).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New… → Project**.
3. Pick the `vasudha-ui-1` repository and click **Import**.
4. Leave everything as detected (Framework: **Next.js**, build `next build`) and click **Deploy**.
5. After about a minute you get a live link (`https://vasudha-ui-1.vercel.app` or similar) to share with the client.

Every later `git push` to `main` redeploys automatically. To use the hotel's own domain, open the project → **Settings → Domains** and follow the DNS steps shown there.

## Tech

| | |
|---|---|
| Framework | Next.js 16 (App Router; pages prerendered, Booking and Contact server-rendered to read their query) · React 19 · TypeScript |
| Styling | Tailwind CSS v4, tokens defined in `src/app/globals.css` (`@theme`) |
| Fonts | **Egista** (headings) + **French** (subheadings, buttons, navigation) via `next/font/local`; Jost (body) and Cormorant Garamond (fallback glyphs) via `next/font/google`. All self-hosted, no layout shift |
| Images | `next/image`: AVIF/WebP, responsive `sizes`, lazy below the fold |
| Motion | Scroll progress → CSS custom properties, transform/opacity only (GPU), `prefers-reduced-motion` respected |

## Folder structure

```
docs/screenshots/         before (current site) / after (redesign) screenshots
docs/lighthouse/          Lighthouse report screenshots + summary.md
scripts/                  lighthouse.mjs, screenshots.mjs, a11y.mjs (audit tooling)
public/images/            hotel photography (from the current site)
public/videos/            hotel footage (room tour, exterior) + poster frames
src/
  app/                    routes: one folder per page
    rooms/page.tsx        Rooms list (filters, comparison table)
    rooms/[id]/page.tsx   Room details (static: deluxe, executive, suite)
    sneak-peek/page.tsx   Sneak Peek (arch portal + six hotel spaces; /gallery redirects here)
    about/page.tsx        About (story, highlights, arrival)
    offers/page.tsx       Offers (weekend, extended, group stays)
    location/page.tsx     Location (area map, landmarks, directions)
    contact/page.tsx      Contact (validated enquiry form, phone, WhatsApp, email)
    policies/page.tsx     Policies (tabs) + FAQ
    booking/page.tsx      Five-step booking flow (mock)
    layout.tsx            fonts, skip link, header, footer
    page.tsx              Home
    not-found.tsx         404
    globals.css           design tokens + motion system
  components/
    layout/               Header, Footer, Logo, PageHero
    home/                 Journey (cinematic hero), RoomTour, BookingBar, HomeSections
    rooms/                RoomsExplorer, RoomCompare, RoomGallery, StayCard, HelpChoosing
    sneak-peek/           SneakPeek, Portal, ArchFrame, Hotspot, CinemaVideo, InstagramMoments
    forms/                Field (label, hint, error/valid states)
    location/             AreaMap
    contact/              ContactForm
    policies/             PolicyTabs
    booking/              BookingFlow
    ui/                   Button, Icon, Reveal, TiltCard, SectionHeading, AmbientVideo, Lightbox
  data/                   site.ts, rooms.ts, amenities.ts, media.ts, sneakPeek.ts, policies.ts (static content)
  lib/validation.ts       field validators + date helpers (UTC-safe)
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
| `rose-500` | `#9c4d61` | Tags, error text (AA on beige and rose-100) |
| `ink` / `muted` | `#24131f` / `#66545f` | Body text |
| `ease-luxe` | `cubic-bezier(.22,1,.36,1)` | All transitions |

Type scale:

| Role | Font | Where |
|---|---|---|
| `display` / `font-display` | Egista 400 (ligatures off for legibility; emphasis shown in gold or plum, not italic) | H1/H2 headings, room names, prices |
| `eyebrow` | French 1.05rem, 0.14em tracking, uppercase | Subheadings and small labels |
| `font-accent` | French 1.02rem, 0.12em tracking, uppercase | Buttons, navigation, filter chips, text links |
| body | Jost 400, 1.65 line-height | Paragraphs, form fields |

French has letters only: numbers and punctuation in French text fall back to Jost glyph by glyph. Egista lacks `₹ – · →`, which come from Cormorant Garamond. Font files are in `src/app/fonts/`.

> **Font licence:** `French-FreeDemo` is a 1001fonts *free for personal use* demo (see `src/app/fonts/French-FreeDemo-EULA.txt`). A commercial licence from the author is needed before this site goes live for the hotel. Confirm Egista's licence with its designer (Biham Santoso) too.

## Components

| Component | Purpose |
|---|---|
| `Journey` | Pinned 520svh scroll scene with four beats: facade → corridor → room picker → suite + booking bar. On phones (portrait, like the footage) the facade and room layers play the hotel's own videos. Hidden panels are `inert` so keyboard focus never lands on invisible controls. |
| `RoomTour` | The hotel's room walk-through in a gold arch that opens and zooms as it scrolls in; chapter captions follow the video's playback time. |
| `AmbientVideo` | Silent inline video: loads nothing until on screen, pauses off screen, pause/play button, no autoplay for reduced-motion users, crops the recording's app-icon strip. |
| `Lightbox` | Native `<dialog>` viewer for photos and videos: focus trap, Esc, arrow keys, swipe, focus returns to the tile. |
| `RoomsExplorer` | Room type + guest filters with a live result count and a helpful empty state. |
| `RoomCompare` | Accessible comparison table (scrolls sideways on phones). |
| `StayCard` | Sticky reservation card on room pages: dates, guests, live nights × rate estimate, hands off to `/booking`. |
| `SneakPeek` | The Sneak Peek experience: portal, sticky wayfinder (I–VI, current space highlighted), six spaces with parallax depth, shared lightbox. |
| `Portal` | Indian-inspired ogee arch (pilasters, keystone, jali, golden inner glow) around the real facade. Scrolling, or "View rooms and rates", pushes the camera through the arch into the Grand Entrance; focus moves to its heading. |
| `ArchFrame` | Clips any media to an arch (round, segment, ogee, cusped) with SVG `clipPath`, gold outline, glow and an arch-shaped focus ring; optionally a full-size open button. |
| `Hotspot` | Disclosure buttons on photos (king bed, cove lighting, work desk…); Esc and outside-click close. |
| `CinemaVideo` | The room walk-through as a screening: poster, large play button, play/pause, seek, restart. Loads nothing until played; always muted. |
| `InstagramMoments` | Three public @vasudhastayinn posts; official Instagram embeds load only after "Show the posts here". |
| `BookingFlow` | Five steps (dates & guests, room, guest details, payment option, confirmation). Seeded from the query string, so the booking bar and room pages land on the right step. Validates dates, room capacity and guest details; focus moves to each step heading and to the first error; mock reference `VSI-XXXXXX` with print and WhatsApp. |
| `ContactForm` | Enquiry form with idle / error / valid states, errors on blur, a focusable error summary on submit, a character counter, the topic preset from `?enquiry=`, and a demo success panel. Nothing is sent. |
| `Field` | Shared form field: label, required mark, hint, error message wired with `aria-invalid` / `aria-describedby`, gold check when valid. |
| `PolicyTabs` | WAI-ARIA tabs (Arrow / Home / End keys) for hotel, booking, arrival and house policies. |
| `AreaMap` | Illustrated SVG area map with landmarks; loads the Google Maps embed only when asked (no third-party cost on page load). |
| `BookingBar` | Ivory check-availability form; validates dates and passes `checkin`, `checkout`, `guests`, `room` to `/booking`. |
| `Header` | Transparent over the hero, frosted plum on scroll; mobile menu dialog with focus trap and Esc. |
| `Footer` | Contact (phone, WhatsApp, email), address, site links. |
| `PageHero` | Interior-page hero with a Ken Burns zoom. |
| `Button` / `ButtonLink` | `gold`, `plum`, `outline`, `outlineLight` variants. |
| `Reveal` | Fade-up on scroll (IntersectionObserver). |
| `TiltCard` | Subtle 3D pointer tilt (mouse only). |
| `SectionHeading` | Eyebrow + H2 + lead, light/dark tones. |
| `Icon` | Inline line-icon set (decorative, `aria-hidden`). |

## Sneak Peek (`/sneak-peek`)

Replaces the gallery (old `/gallery` links redirect permanently). Visitors step through an arch into six spaces: **I The Grand Entrance, II The Guest Rooms, III The Executive Rooms, IV The Common Areas, V The Amenities, VI The Hotel Experience**.

- **2.5D, not 3D.** Only flat photographs and short footage exist, so depth comes from layered arch frames, scroll parallax, a pointer tilt (mouse only) and a scroll-driven "walk" into the corridor. No 3D engine or animation library: scroll progress goes into CSS variables and only `transform`/`opacity` animate.
- **Media used:** all 10 hotel photographs already on the site (facade, deluxe ×2, suite ×2, executive ×2, corridor, vanity, shower), the hotel's own `exterior-day.mp4` and `room-tour.mp4` clips (muted, play on request), and 3 public Instagram posts from [@vasudhastayinn](https://www.instagram.com/vasudhastayinn/) through Instagram's official embed. No stock imagery.
- **Instagram limits:** without signing in, Instagram shows only three posts of the profile. Nothing was downloaded or copied from Instagram; the embeds load from Instagram only after the visitor asks (it may set its own cookies), and each card links to the original post.
- **Accessibility:** wayfinder with `aria-current`, hotspots as disclosure buttons, viewer with focus trap / Esc / arrows / swipe, no audio ever autoplays, and reduced-motion users get a static portal (the button jumps straight to the first space).

## Accessibility

- Skip link, landmark regions, one `h1` per page, ordered headings
- Visible gold `:focus-visible` ring on every interactive element
- Alt text on all meaningful images (decorative layers use `alt=""`)
- Text colours checked for WCAG AA against their backgrounds
- Reduced-motion users get the content without zooms or tilt
- Forms: real labels, required marks, inline errors linked by `aria-describedby`, an error summary that takes focus, and focus moved to the first invalid field

## Project phases

| Phase | Scope | Status |
|---|---|---|
| **1. Foundation & cinematic Home** | Design system, fonts, layout shell, scroll-zoom journey, home sections, booking bar, 404, README | ✅ Done |
| **2. Real footage + Rooms & Gallery** | Hotel footage on Home (room tour section, mobile journey), Rooms list with filters and comparison, Room details (photo mosaic, lightbox, amenities, video tour, booking card), Gallery (filters, photos + videos, lightbox) | ✅ Done |
| **3. Content & booking screens** | About, Offers, Location (map + landmarks), Contact (validated form, phone, WhatsApp, email), Policies & FAQ, five-step Booking flow with mock confirmation | ✅ Done |
| **4. Polish & hand-off** | Accessibility and responsive audit, performance (Lighthouse), before/after screenshots of every page, Lighthouse report screenshots, final README, Vercel deploy steps | ✅ Done |
| **5. Sneak Peek** | Gallery replaced by an immersive 2.5D walk-through: arch portal with camera-forward entry, six spaces in arch frames with hotspots and parallax, cinema video, Instagram embeds | ✅ Done |

## Screenshots & audits

### Before / after

Desktop at 1440px, mobile at 390px. "Before" is the current live site. The redesigned Home is a scroll-driven scene, so it is shown as four frames of the journey plus the sections below.

| Page | Before | After |
|---|---|---|
| Home | [desktop](docs/screenshots/before/home-desktop.jpg) · [mobile](docs/screenshots/before/home-mobile.jpg) | [desktop 1](docs/screenshots/after/home-1-desktop.jpg) · [2](docs/screenshots/after/home-2-desktop.jpg) · [3](docs/screenshots/after/home-3-desktop.jpg) · [4](docs/screenshots/after/home-4-desktop.jpg) · [sections](docs/screenshots/after/home-sections-desktop.jpg) / [mobile 1](docs/screenshots/after/home-1-mobile.jpg) · [sections](docs/screenshots/after/home-sections-mobile.jpg) |
| About | [desktop](docs/screenshots/before/about-desktop.jpg) · [mobile](docs/screenshots/before/about-mobile.jpg) | [desktop](docs/screenshots/after/about-desktop.jpg) · [mobile](docs/screenshots/after/about-mobile.jpg) |
| Rooms | [desktop](docs/screenshots/before/rooms-desktop.jpg) · [mobile](docs/screenshots/before/rooms-mobile.jpg) | [desktop](docs/screenshots/after/rooms-desktop.jpg) · [mobile](docs/screenshots/after/rooms-mobile.jpg) |
| Room details | [desktop](docs/screenshots/before/room-details-desktop.jpg) · [mobile](docs/screenshots/before/room-details-mobile.jpg) | [desktop](docs/screenshots/after/room-details-desktop.jpg) · [mobile](docs/screenshots/after/room-details-mobile.jpg) |
| Gallery → Sneak Peek | [desktop](docs/screenshots/before/gallery-desktop.jpg) · [mobile](docs/screenshots/before/gallery-mobile.jpg) | [desktop](docs/screenshots/after/sneak-peek-desktop.jpg) · [mobile](docs/screenshots/after/sneak-peek-mobile.jpg) |
| Offers | [desktop](docs/screenshots/before/offers-desktop.jpg) · [mobile](docs/screenshots/before/offers-mobile.jpg) | [desktop](docs/screenshots/after/offers-desktop.jpg) · [mobile](docs/screenshots/after/offers-mobile.jpg) |
| Location | [desktop](docs/screenshots/before/location-desktop.jpg) · [mobile](docs/screenshots/before/location-mobile.jpg) | [desktop](docs/screenshots/after/location-desktop.jpg) · [mobile](docs/screenshots/after/location-mobile.jpg) |
| Contact | [desktop](docs/screenshots/before/contact-desktop.jpg) · [mobile](docs/screenshots/before/contact-mobile.jpg) | [desktop](docs/screenshots/after/contact-desktop.jpg) · [mobile](docs/screenshots/after/contact-mobile.jpg) |
| Policies | [desktop](docs/screenshots/before/policies-desktop.jpg) · [mobile](docs/screenshots/before/policies-mobile.jpg) | [desktop](docs/screenshots/after/policies-desktop.jpg) · [mobile](docs/screenshots/after/policies-mobile.jpg) |
| Booking | [desktop](docs/screenshots/before/booking-desktop.jpg) · [mobile](docs/screenshots/before/booking-mobile.jpg) | [desktop](docs/screenshots/after/booking-desktop.jpg) · [mobile](docs/screenshots/after/booking-mobile.jpg) |
| 404 | [desktop](docs/screenshots/before/404-desktop.jpg) · [mobile](docs/screenshots/before/404-mobile.jpg) | [desktop](docs/screenshots/after/404-desktop.jpg) · [mobile](docs/screenshots/after/404-mobile.jpg) |

![Home, before](docs/screenshots/before/home-desktop.jpg)
![Home, after: arrival](docs/screenshots/after/home-1-desktop.jpg)
![Home, after: room picker](docs/screenshots/after/home-3-desktop.jpg)

### Lighthouse

Lighthouse 13, production build served locally. Full report screenshots for every page are in [`docs/lighthouse/`](docs/lighthouse/) (`<page>-mobile.png`, `<page>-desktop.png`).

| Page | Route | Form | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|
| home | `/` | mobile | 95 | 100 | 100 | 100 |
| about | `/about` | mobile | 85 | 100 | 100 | 100 |
| rooms | `/rooms` | mobile | 85 | 100 | 100 | 100 |
| room-details | `/rooms/suite` | mobile | 83 | 100 | 100 | 100 |
| sneak-peek | `/sneak-peek` | mobile | 100 | 100 | 100 | 100 |
| offers | `/offers` | mobile | 96 | 100 | 100 | 100 |
| location | `/location` | mobile | 83 | 100 | 100 | 100 |
| contact | `/contact` | mobile | 92 | 100 | 100 | 100 |
| policies | `/policies` | mobile | 85 | 100 | 100 | 100 |
| booking | `/booking` | mobile | 93 | 100 | 100 | 100 |
| home | `/` | desktop | 100 | 100 | 100 | 100 |
| about | `/about` | desktop | 100 | 100 | 100 | 100 |
| rooms | `/rooms` | desktop | 100 | 100 | 100 | 100 |
| room-details | `/rooms/suite` | desktop | 100 | 100 | 100 | 100 |
| sneak-peek | `/sneak-peek` | desktop | 100 | 100 | 100 | 100 |
| offers | `/offers` | desktop | 100 | 100 | 100 | 100 |
| location | `/location` | desktop | 100 | 100 | 100 | 100 |
| contact | `/contact` | desktop | 100 | 100 | 100 | 100 |
| policies | `/policies` | desktop | 100 | 100 | 100 | 100 |
| booking | `/booking` | desktop | 100 | 100 | 100 | 100 |

Accessibility, best practices and SEO are 100 on every page, mobile and desktop. Mobile performance uses Lighthouse's simulated slow-4G and 4× CPU throttling, so it moves with the load on the test machine: across runs, mobile pages scored between 83 and 100. Re-run `npm run audit` against the Vercel URL (`BASE_URL=https://… npm run audit`) for production numbers.

| Home, mobile | Booking, mobile | Home, desktop |
|---|---|---|
| ![Lighthouse home mobile](docs/lighthouse/home-mobile.png) | ![Lighthouse booking mobile](docs/lighthouse/booking-mobile.png) | ![Lighthouse home desktop](docs/lighthouse/home-desktop.png) |

### Accessibility and responsive audit (Phase 4)

`scripts/a11y.mjs` runs axe-core (WCAG 2.1 A/AA + best practices) on every route at 375px and 1440px, and checks for horizontal scrolling at 320, 375, 768, 1024 and 1440px. Final result: **no violations, no overflow** on all 14 routes. Fixed along the way:

- Headings split with `<br>` were read as one word ("yourselfat"). A space now sits before each break.
- The logo link's accessible name didn't match its visible text. It now reads "Vasudha Stay Inn · Jagtial (home page)".
- Gallery tiles: the button name now comes from the visible caption and photo description.
- `rose-500` darkened to `#9c4d61` so tags and error text pass AA on beige and rose backgrounds.
- Room pages scrolled sideways at 320px (date fields and amenity list). Both now stack on very narrow screens.
- Booking and Contact are server-rendered with their query values, so the form arrives in the first HTML instead of after JavaScript loads (faster first paint; also works before hydration).
## Video assets

Source: a 24 s portrait recording (450×798) supplied by the client. It was trimmed and re-encoded silently with Windows' built-in media encoder:

| File | Source range | Size | Use |
|---|---|---|---|
| `room-tour.mp4` | 0.0–18.4 s | 3.8 MB | Home room tour, mobile journey, room pages, Sneak Peek (Hotel Experience) |
| `exterior-day.mp4` | 18.55–20.6 s | 0.7 MB | Mobile journey opening, Sneak Peek (Grand Entrance) |

The promotional poster (21 s, different phone numbers) and the puja clip (22–24 s) were left out. To drop in higher-quality originals later, replace the files at the same paths and regenerate the `*-poster.jpg` frames.

## Content source

Copy, room details, prices, amenities, address and contact details are taken from the current site, [vasudhastayinn.com](https://vasudhastayinn.com/). Rates are indicative and shown for design purposes.
