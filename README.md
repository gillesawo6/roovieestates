# Rovie Estates — website

Marketing website for **Rovie Estates**, an apartment hotel at 5050 Rovie Street, behind Police Molyko, Buea (SW Cameroon).
A visual showroom: property film, rooms, amenities, services, offers, careers and contact. It is not a booking engine.

Built with **React 19 + Vite**, **React Router 7**, **GSAP (ScrollTrigger, SplitText)**, **Lenis** smooth scrolling and
**Lucide** icons. Images are generated as responsive AVIF/WebP/JPEG at build time by `vite-imagetools`.

## Commands

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve dist/ locally
npm run media:video  # optimise the property film (needs ffmpeg, see below)
npm run media:logo   # regenerate the transparent logo from logo-main.png
```

## Pages and URLs

The existing site's URLs are kept so old links and search results still work:

| Page | URL |
|---|---|
| Home | `/` |
| About Us | `/hotel-about-us` (`#mission` anchor kept) |
| Rooms | `/hotel-rooms` |
| Amenities | `/hotel-amenities` (`#furnished-apartments`, `#restaurants-bars-and-fitness-center`, `#gallery`) |
| Other Services | `/hotel-other-services` |
| Offers | `/hotel-offers` |
| Careers | `/hotel-careers` |
| Contact Us | `/hotel-contact-us` (accepts `?enquiry=…` to pre-fill the message) |
| Our Location | `/hotel-our-location` |
| Rovie Hotel, Douala | `/hotel-rovie-hotel-ndogpassi-near-douala-airport` |
| Privacy Policy | `/privacy-policy` |

## Where things live

```
src/
  data/site.js          ← all business facts and page copy (single source of truth)
  data/privacy.js       ← privacy policy text
  data/video.json       ← which video files the site plays (rewritten by media:video)
  lib/media.js          ← every photograph, imported once
  styles/tokens.css     ← design tokens (brand gold, neutrals, type scale, glass, motion)
  components/home/      ← CinematicHero, ScrollVideoStory, AlternatingImageReveal
  components/motion/    ← SmoothScroll (Lenis), Reveal, SplitReveal, Parallax, Magnetic, TiltCard
  components/ui/        ← Button, Picture, PageHero, CtaBand, ImageGallery (+ lightbox), VideoDialog, Seo
  components/layout/    ← SiteNavigation (header + full-screen menu), SiteFooter, ScrollToTop, Layout
  components/forms/     ← ContactForm, CareersForm, field components, submission
  pages/                ← one file per route (inner pages are code-split)
  assets/               ← organised working copies of the photographs and logos
assets/                 ← the original asset folder, untouched
public/media/           ← property film
```

## Interaction system

One timing system in `src/styles/tokens.css`, mirrored for GSAP in `src/lib/gsap.js` (`MOTION`): press feedback
100–160ms, hover ~180ms, dropdowns ~240ms, menus/drawers ~480ms, editorial reveals ~900ms+. Entrances use a strong
ease-out, on-screen movement ease-in-out, and exits are faster than entrances. Movement-based hover effects only run
for precise pointers (`@media (hover: hover) and (pointer: fine)`).

| Piece | Where | Notes |
|---|---|---|
| Smooth scrolling | `motion/SmoothScroll.jsx` | Lenis on mouse/trackpad only, driven by GSAP's ticker; native scrolling on touch and reduced motion |
| Scroll reveals | `motion/Reveal.jsx`, `SplitReveal.jsx` | `variant` up/fade/clip/scale, `stagger`, `exit` (scrubbed fade-out leaving the top), `enter={false}` |
| Parallax | `motion/Parallax.jsx` | photographs only, halved on touch, off under reduced motion |
| Magnetic buttons | `motion/Magnetic.jsx` via `<Button magnetic>` | limited travel, icon leads, elastic settle from the current position |
| Cursor spotlight | `motion/Spotlight.jsx` | dark sections only (hero, film, services, CTA, footer, a few dark heroes) |
| Cursor label | `motion/CursorLabel.jsx` | "View" over gallery photos, "Drag" over the photo rail |
| Drag rail | `motion/useDragScroll.js` | mouse drag with 10px hysteresis, momentum projection, snaps to a photo |
| Tilt | `motion/TiltCard.jsx` | rail photos only |
| Dividers | `motion/Divider.jsx` | gold hairlines that draw in |
| "More" dropdown | `layout/NavDropdown.jsx` | disclosure pattern, arrow keys, Escape, outside click, hover intent |
| Section nav | `ui/SectionNav.jsx` | sticky scrollspy on Rooms and Amenities |
| Hover-reveal list | `ui/HoverRevealList.jsx` | services index; photo follows the cursor, inline thumbnails on touch |

Reduced motion keeps short fades but removes movement, parallax, magnetic/tilt/spotlight and the scroll-scrubbed
film. `prefers-reduced-transparency` makes glass solid; `prefers-contrast: more` strengthens borders and muted text.

## Brand

The gold comes from the existing site's stylesheet, not a guess: `#d9c479` (primary), and the metallic gradient
`#926428 → #ddca7e → #96692d` on charcoal `#1a1a1a`. `--gold-ink: #7f5b1d` is a darker gold used only for text on
light backgrounds, where the bright gold would fail contrast.

The logo is used as supplied. `logo-main-transparent.png` only removes the dark plate *around* the artwork (see
`scripts/process-logo.mjs`), so it can sit on video and glass. The mark itself is unchanged.

Typography: **Instrument Serif** (display headings) with **Manrope** (body and UI), both self-hosted.

## Forms

The old WordPress forms posted to PHP on the old server. This static build has no server, so:

- Set `VITE_CONTACT_FORM_ENDPOINT` and `VITE_CAREERS_FORM_ENDPOINT` (see `.env.example`) to an HTTPS form endpoint
  such as Formspree, Basin or your own API. The field names match the old forms (`First_Name`, `Email_Address`, …).
  The resume upload is sent as `attachment[]`.
- Without an endpoint, submitting opens the visitor's email app with the message ready to send to
  changmonjah@yahoo.fr. The page never says "sent" unless an endpoint confirmed it.

## Video

`public/media/rovie-estates.mp4` is the film from the existing Other Services page (640×368, 56 s, 12.4 MB at
~1.8 Mbit/s). It is used in three places:

- **Home hero:** loops the exterior sequence (0–7.3 s) over the sharp exterior photograph.
- **Home scroll story:** desktop scroll scrubs through four chapters (7.4 s to the end). Phones, reduced
  motion, Data Saver and slow connections get stacked chapters with stills and an opt-in "Watch the film" player.
- **Other Services hero:** plays the whole film.

**Already done in the browser:** the original film has only one key frame every 10 seconds, which made every
scroll-scrub seek take 100–370 ms (visible stutter). `public/media/story.mp4` (6.2 MB, a key frame every 0.25 s) and
`public/media/hero.mp4` (1 MB, the 7.3 s exterior loop) were re-encoded with WebCodecs using the dev-only tool
`tools/encode-video.html` (run `npm run dev`, start a local save endpoint, open `/tools/encode-video.html`).
Measured seek time dropped to ~8 ms average (21 ms worst), so scrubbing keeps up with a 60 Hz display in either
direction. The scrub engine (`ScrollVideoStory.jsx`) loads the whole walkthrough into memory before scrubbing, keeps
one seek in flight, and follows the scroll with a speed-capped critically damped curve, so even a fling plays as a
smooth fast-forward rather than a jump.

**Optional ffmpeg path:** `npm run media:video` produces equivalent encodes (`hero.mp4`, `story.mp4`, `full.mp4`)
and rewrites `src/data/video.json`. It needs ffmpeg, either on your PATH or via the bundled
`ffmpeg-static` package once its download script is allowed:

```bash
npm install-scripts approve ffmpeg-static
npm rebuild ffmpeg-static
npm run media:video
```

Video plays by default. It is skipped only for visitors with Data Saver on or on a 2G-class connection, and under
reduced motion, where photographs and an opt-in film player are shown instead. Add `?media=full` or `?media=lite` to
any URL to test either path.

## Deploying

`dist/` is a static single-page app, so every route must fall back to `index.html`:

- **Apache** (likely the current host): `public/.htaccess` is included and copied into `dist/`.
- **Vercel** (the current host, deploying `main`): `vercel.json` rewrites every route to `index.html` and sets long caching for `/assets` and `/media`. Vercel serves real files first, so images, video and scripts are unaffected.
- **Netlify:** `public/_redirects` is included.
- **Others:** configure a rewrite of all paths to `/index.html`.

`public/robots.txt`, `public/sitemap.xml` and `public/og-image.jpg` are included. Canonical URLs point to
`https://www.rovieestates.com`.

## Content still needed from Rovie Estates

- **Room rates:** the existing Offers page says "Prices here…". Rates show as "on request" until real figures are
  added in `src/pages/Offers.jsx`.
- **Rovie Hotel photos:** the existing Douala page says "Insert photos here..".
- **Real photographs** for the spa, restaurant and dry-cleaning services. The current ones come from the old site,
  are 400 px wide and appear to be stock images.
- **Social links:** the old footer pointed at facebook.com and twitter.com home pages, not Rovie profiles. Update
  them in `src/data/site.js`.
- **A higher-resolution film** (1080p or better) would make the full-screen hero noticeably sharper.
