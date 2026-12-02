# Azuma Solutions website (Next.js)

New site for **azumasolution.com**, replacing the WordPress build. The decisions behind it live in the
Project Bible (Claude Docs): palette, type, sitemap, SEO and hosting.

Status: **All pages built**, written for the U.S. market: Home, Services (one page, six categories), About, Contact (working form on Netlify), Careers,
Insights + article, Privacy, Terms, Disclaimer, 404. Pricing is left out until the client confirms prices
(`/pricing` redirects to `/contact`). The old per-service URLs redirect (308) to `/services#<category>`.

## Two sides, one site

- `/` is a chooser: **Financial & Tax Solutions** (left) or **Digital Solutions** (right). It is the only page that shows both.
- **Finance side** (`src/app/(finance)/`, teal): home at `/finance`, plus Services, About, Insights, Careers, Contact and the legal pages.
  It never links to or mentions the digital side.
- **Digital side** (`src/app/(digital)/`, gold): home at `/digital`, one page per service at `/digital/services/<id>`, and
  `/digital/contact`. Services, features, steps and FAQs are HiScale's, word for word (`src/lib/digital.ts`).
- Each side has its own nav, footer and phone tab bar (`src/lib/sides.ts`); the gold accent is `.sideDigital` in the CSS module.
- Client figures and some client cards in `src/lib/digital.ts` are **dummy details** marked `DUMMY`: confirm before launch.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static home page)
```

## Stack

- Next.js 16.4 (App Router) + React 19.2, TypeScript. `npm run dev` uses Turbopack; `npm run build` uses webpack (see Deploy)
- CSS Modules with design tokens in `src/app/globals.css` (Ink & Teal palette from the logo)
- Plus Jakarta Sans (headings) + Inter (body), self-hosted from `@fontsource-variable` via `next/font/local`
- lucide-react icons
- cobe (WebGL dotted globe, ~5 KB) for the Worldwide section
- `output: "standalone"` + `server.js` for Hostinger Node.js hosting (same setup as HiScale)

## Where things are

| Path | What |
| --- | --- |
| `src/lib/site.ts` | **Single source of truth**: phone, WhatsApp, email, nav, service categories, regions/cities for the globe, audiences, process, founders, FAQ |
| `src/app/layout.tsx` | Fonts and site-wide metadata |
| `src/app/page.tsx` | Home page + Organization/AccountingService JSON-LD |
| `src/components/site/` | Shared design system: Shell (nav, footer, tab bar, WhatsApp button, reveal), PageHero, CategoryCards, Worldwide + WorldGlobe, Steps, Audiences, Why, ContactForm, LegalPage, home sections |
| `src/components/site/site.module.css` | All styles (one CSS module) |
| `src/app/**/page.tsx` | One file per page; article pages are generated from `site.ts` |
| `public/__forms.html` | Netlify Forms registration for the consultation form |
| `public/brand/`, `public/people/` | Logo files and founder photos (from the live site) |
| `public/photos/` | Stock photos from Unsplash (free licence); credits in `public/photos/CREDITS.md` |
| `docs/screens/` | Screenshots of the current build |

## Design notes

- The home page is short and keyword-first (owner feedback): hero, trust bar, keyword marquee, a bento of 6 service
  categories (40+ services as keyword chips, plus "Don't see your need? Ask us"), 4 audience photo cards
  ("Who we serve"), the Worldwide globe, Why Azuma, founders, CTA. Process, FAQ and insights move to inner pages (data stays in `site.ts`).
- "Alive" like HiScale: drifting light in the hero and page background, a team photo that tilts with the pointer and
  slowly zooms, a notification card cycling client updates, breathing cash-flow bars, floating pills, a two-row keyword
  marquee, photo tiles that zoom on hover, staggered scroll reveal and a pulsing WhatsApp button.

- Pinned layouts (one side stays put while the other scrolls, desktop only): Services page photos, How it works
  (with a fill line), About → Track record, Contact details and FAQ, and the article's "In this article" box.
- Services read as broad, not a short list: six categories, each listing its services; the Services page shows
  every category with a photo and full list, with a sticky category bar.
- Worldwide section (after "Who we serve"): a slowly rotating dotted globe (cobe) with 28 city markers and amber
  arcs from the Chicago hub. The region list auto-cycles every few seconds (United States, Canada, Europe, Africa,
  Middle East, Pakistan, Southeast Asia);
  clicking a region turns the globe to it and shows city labels (CSS anchor positioning on cobe's marker anchors).
  Drag to spin. Starts only when scrolled near; static under reduced motion.

- Follows the house style of the HiScale, Fecto and ASINAS sites: floating glass pill nav, glass panels over a
  soft colour field, sticky section headings, a scroll-linked process rail, scroll reveal, dark CTA card and an
  iOS-style tab bar on phones.
- Motion respects `prefers-reduced-motion`; glass respects `prefers-reduced-transparency`.
- Backgrounds are never flat white: a fixed teal/ink colour field with a fine ledger grid behind the glass, a dark
  photographic hero (photo + ink overlay + teal glow + grid), a tinted band behind "How it works" and a photo CTA.
- `Tight` wraps `. , -` in large headings to pull in Plus Jakarta Sans' wide punctuation spacing.

## To confirm with the client before launch

U.S. market wording (the site is written for U.S. clients: U.S. spelling, AP-style numbers, IRS form names,
U.S. entity types). Claims still to be fact-checked by the client:

- [ ] No "CA" / "Chartered Accountant" / "Certified" in the copy: U.S. readers read "certified" as CPA. Tagline is now
  "Accurate. Compliant. Affordable." If anyone on the team is a CPA, Enrolled Agent or has a PTIN, add it (`FOUNDERS`)
- [ ] "Audit Readiness & Support" (not "Audit & Assurance"): only licensed CPA firms issue audit/attest reports. The
  disclaimer says Azuma doesn't issue attest reports: confirm that's true for Azuma and the Chicago partner
- [ ] About → Track record and new services come from the team's experience (anonymous, no names or employers).
  The globe shows Europe and Southeast Asia, but the team's client base is listed as the U.S., Canada, Africa and the
  Middle East: keep or drop those two regions
- [ ] U.S. CPA licensure is in progress for the team: decide whether to mention it once it's granted (not before)
- [ ] Shahzeb Khan (third partner): credentials, title and bio from his LinkedIn; his own photo is in place on a plain white background (cut out from the picture he sent; swap in a studio headshot later if he has one)
- [ ] Chicago partner office (hero strip, About, globe hub): name, address and how to describe the partnership
- [ ] The U.S. state the LLC is registered in (terms: governing law) and a U.S. business address
- [ ] Federal + state returns, Form 5472, FBAR/FATCA, 1040-NR, sales tax, S corp elections: confirm each is offered
- [ ] Privacy policy mentions IRC Section 7216 (tax return information) and state privacy rights: have counsel review
- [ ] Article (April 2025): Solo 401(k) limit corrected to $70,000 for 2025. Energy credits it mentions were later
  cut back by 2025 legislation; consider a dated note or a new 2026 article

- [ ] Services marked `// confirm` in `SERVICE_CATEGORIES` (`site.ts`): not on the current site, added to show range
- [ ] Globe: the regions and cities in `REGIONS` (seven regions, including Africa), and the "Clients in seven regions" line
- [ ] Careers copy
- [ ] Privacy, Terms and Disclaimer: plain-English drafts, have the client (ideally counsel) review
- [ ] Contact form: in Netlify, turn on form notifications (Forms → consultation → Email) so requests reach info@

- [ ] Which number is WhatsApp (`site.ts` uses +1 (920) 473-1934, as the live hero button does)
- [ ] "Free consultation" wording and the FAQ answers on pricing and the consultation
- [ ] Promises: "Every return reviewed before filing", "Deadlines met", "Fees agreed up front" (Why Azuma)
- [ ] "Bookkeeping" as a named service (the current site only says financial statements and reporting)
- [ ] Founder bios and titles
- [ ] The hero's workspace visual is illustrative only; confirm the client is comfortable with it
- [ ] Stock photos (hero, audiences, article, CTA): replace with real Azuma photos when available

## Forms

The consultation form posts to Netlify Forms (registered in `public/__forms.html`). Submissions appear in the
Netlify dashboard under Forms; add an email notification there. On another host (e.g. Hostinger) the post fails
gracefully and visitors are shown the email and WhatsApp alternatives; switch it to a Server Action + SMTP then.

## Deploy (Hostinger Business plan, Node.js)

Push to a GitHub repo, connect GitHub in hPanel, then deploy the branch as a Node.js app to a staging
subdomain first. See the Project Bible's "Hosting, deployment & security" section.

Two build settings exist for Hostinger, the same fixes the HiScale site needed:

- `npm run build` runs `next build --webpack`. Turbopack's production build crashes on Hostinger's build servers
  ("node process exited before we could connect to it" while processing `globals.css` through PostCSS).
- `postbuild` copies `public/` and `.next/static/` into `.next/standalone/`, which `server.js` starts. Next.js
  leaves them out of the standalone output, and without them the site loads with no CSS, scripts or images.
