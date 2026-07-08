# Shefali Gandhi, Advocate — Digital Visiting Card

A single-page digital visiting card, built to be scanned from a QR code on
a physical visiting card, chamber door, or case file. Its whole job is two
taps: **save her contact** and **start a conversation** (WhatsApp or call).

## About this build

This was built to the `digital-visiting-card` skill's stack (Next.js,
TypeScript, Tailwind, Framer Motion) — but the environment it was built in
had no network access, so `npm install` could not reach the npm registry
at all. Rather than hand over a Next.js source tree that could never
actually be installed or verified in that environment, this was built as
a **dependency-free static site**: plain HTML/CSS/JS, a tiny zero-dependency
Node script standing in for the build step. Every functional requirement
is the same — real vCard generation, WhatsApp/tel/mailto deep links,
key-less Google Maps embed, PWA manifest, JSON-LD, self-hosted fonts,
scroll-reveal motion with `prefers-reduced-motion` support — and it was
fully verified end-to-end (see "How this was verified" below). It's also,
as a side effect, easier to host: no build pipeline, no Node runtime
required on the server, works on literally any static host.

## Project structure

```
data/business.js       ← THE SINGLE SOURCE OF TRUTH. Every fact and every
                          placeholder, with comments. Start here.
scripts/build.js        ← Regenerates index.html, manifest.json,
                          sitemap.xml, js/data.generated.js from data/business.js.
                          Pure Node, zero npm dependencies.
scripts/links.js         ← WhatsApp / tel / mailto link builders.
scripts/maps.js           ← Key-less Google Maps embed / directions builders.

index.html, manifest.json, sitemap.xml, js/data.generated.js
                            ← GENERATED FILES. Don't hand-edit these — edit
                              data/business.js and rebuild instead.

css/styles.css              ← All styling, design tokens, motion.
js/vcard.js                   ← Client-side vCard (.vcf) generator.
js/main.js                     ← Scroll reveal, sticky mobile CTA bar, vCard
                                  button wiring.
assets/fonts/                   ← Libre Baskerville + Instrument Sans
                                   (SIL OFL licensed — OFL.txt travels with
                                   each family, as the license requires).
assets/icons/                    ← Favicon, apple-touch-icon, manifest
                                    icons, OG share image, and the two
                                    nameplate SVGs.
robots.txt
```

## Fixing a wrong fact

Edit `data/business.js` — every field is commented as CONFIRMED,
SUGGESTED, or PLACEHOLDER. Then run:

```
node scripts/build.js
```

No `npm install` needed anywhere in this project, ever. That one command
regenerates `index.html`, `manifest.json`, `sitemap.xml`, and
`js/data.generated.js` so the fix shows up everywhere at once.

## Deploying

Upload everything to any static host (Netlify, Vercel, GitHub Pages,
Cloudflare Pages, or ordinary shared hosting) — there's no server, no
database, no build step required on the host itself. `data/` and
`scripts/` aren't needed by the live site (nothing in `index.html`
references them) but there's no harm in leaving them; keep them around so
future edits stay a 30-second fix instead of a hunt through the HTML.

## Before this goes live — open items

These are flagged in detail as comments in `data/business.js`, summarized
here:

1. **Courts of practice** ("Rohini Courts Complex · Delhi High Court") —
   a well-grounded inference from her office address, not something she
   stated directly. Confirm with her.
2. **Areas of practice** (Civil / Criminal / Matrimonial & Family /
   Property) — generic placeholders standing in for "all matters, all
   courts." Replace with her actual practice areas.
3. **Bar enrollment number and law degree** — left blank on purpose,
   not invented. Needs her real State Bar Council enrollment number.
4. **Consultation hours** — left as an honest placeholder.
5. **Footer disclosure line** — a suggested informational-site notice,
   offered for her (or her bar association's) judgment, not decided
   unilaterally.
6. **Site domain** — `https://shefaligandhi.example` is a placeholder
   (the reserved `.example` TLD), swap in the real domain once she has one.
7. **Years of experience (6 years)** — recorded in the data file but
   deliberately not shown anywhere in the visible copy. Rule 36 of the
   BCI Rules' sanctioned category list (name / address / contact /
   qualifications / areas of practice) doesn't include "years of
   experience" as its own category. See the compliance note at the top
   of `data/business.js` for the reasoning and sourcing — and have her or
   her bar association confirm the current rule before launch either way.

## How this was verified

Not just "the code compiles" — actually driven end-to-end in a headless
browser: the Save Contact button was clicked and the downloaded `.vcf`
inspected byte-for-byte; the WhatsApp link's encoded message was decoded
and diffed against the brief's exact wording; horizontal-overflow was
checked at 320/360/375/390/414/430/768/1024/1280/1440px with zero overflow
at any width; text/background contrast was checked both via computed
styles and real pixel sampling (gradients don't show up in computed
`backgroundColor`, so both methods were used); `prefers-reduced-motion`
was emulated and confirmed content is immediately visible with no motion;
the mobile sticky CTA bar's show/hide behavior was confirmed on scroll;
and the page was confirmed to render its name, address, and all three
contact CTAs with JavaScript entirely disabled (only the Save Contact
download itself requires JS, by nature — a file can't be generated
without it).

## Compliance note

This site's copy was written to stay inside Rule 36 of the Bar Council of
India Rules, 1975 (proviso added 2008): name, address, contact details,
qualifications, and areas of practice only — no superlatives, no
testimonials, no case outcomes, no comparative claims. This was checked
against current sources (including real 2024–2025 enforcement activity)
as of July 2026 — see the compliance note at the top of
`data/business.js`. This is a factual summary, not legal advice; have
Advocate Gandhi or her bar association confirm before this goes live.
