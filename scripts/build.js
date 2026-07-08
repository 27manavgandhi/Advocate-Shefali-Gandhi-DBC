#!/usr/bin/env node
// scripts/build.js
//
// Zero-dependency static site generator. Reads data/business.js (the one
// source of truth) and writes:
//   index.html, manifest.json, sitemap.xml, js/data.generated.js
//
// Run with: node scripts/build.js
// No `npm install` required — everything here is Node's standard library
// plus the two tiny local helper modules in this folder.

const fs = require("fs");
const path = require("path");

const business = require("../data/business.js");
const { getWhatsAppLink, getTelLink, getMailtoLink } = require("./links.js");
const { getMapsEmbedSrc, getDirectionsLink } = require("./maps.js");

const ROOT = path.join(__dirname, "..");

// ---------------------------------------------------------------------
// Derived values
// ---------------------------------------------------------------------
const waLink = getWhatsAppLink(business.phone.raw, business.whatsappMessage);
const telLink = getTelLink(business.phone.raw);
const mailLink = getMailtoLink(business.email);
const mapsEmbedSrc = getMapsEmbedSrc(business.name, business.address.full);
const directionsLink = getDirectionsLink(business.name, business.address.full);
const year = new Date().getFullYear();

const icons = {
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7.5 11.5 12 16l4.5-4.5"/><path d="M5 17.5v2A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-2"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.3-3.5A7.96 7.96 0 0 1 4 12Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.3 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.3 1L6.6 10.8Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 6.5 12 13l8-6.5"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/></svg>`,
  go: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// "civil matters, criminal matters, and property matters" — proper Oxford
// list, not a comma-spliced run-on.
function listJoin(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

// "the Rohini Courts Complex and the Delhi High Court" — for flowing prose.
// The compact hero label (a tag-style line, not a sentence) intentionally
// skips this and lists courts bare.
function courtsProse(courts) {
  return listJoin(courts.map((c) => `the ${c}`));
}

// ---------------------------------------------------------------------
// Section builders
// ---------------------------------------------------------------------

function heroCtas(idPrefix) {
  return `
          <button class="btn btn-primary btn-block" data-save-contact type="button">
            ${icons.download} Save Contact
          </button>
          <div class="btn-row">
            <a class="btn btn-secondary" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">
              ${icons.chat} WhatsApp
            </a>
            <a class="btn btn-secondary" href="${esc(telLink)}">
              ${icons.phone} Call
            </a>
          </div>`;
}

function practiceCards() {
  return business.practiceAreas
    .map(
      (area, i) => `
          <div class="card reveal" style="transition-delay:${80 + i * 70}ms">
            <h3>${esc(area.name)}</h3>
            <p>${esc(area.note)}</p>
          </div>`
    )
    .join("");
}

const enrollmentLine = business.enrollment.number
  ? `Enrollment No. ${esc(business.enrollment.number)}`
  : `Enrollment No. <em class="placeholder">to be confirmed and added</em>`;

const lawDegreeLine = business.enrollment.lawDegree
  ? esc(business.enrollment.lawDegree)
  : `<em class="placeholder">Academic qualifications to be confirmed and added</em>`;

const hoursLine = business.consultationHours
  ? esc(business.consultationHours)
  : "Consultation hours to be confirmed \u2014 call or message on WhatsApp to check availability.";

// ---------------------------------------------------------------------
// JSON-LD (Attorney — matches the visible page content 1:1, nothing more)
// ---------------------------------------------------------------------
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: business.name,
  jobTitle: business.designation,
  telephone: business.phone.display,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.line1}, ${business.address.line2}`,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.postalCode,
    addressCountry: "IN",
  },
  url: business.site.url,
  areaServed: business.courts,
  knowsAbout: business.practiceAreas.map((a) => a.name),
};

// ---------------------------------------------------------------------
// index.html
// ---------------------------------------------------------------------
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(business.site.title)}</title>
<meta name="description" content="${esc(business.site.description)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${esc(business.site.url)}">
<meta name="theme-color" content="${esc(business.site.themeColor)}">

<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(business.site.title)}">
<meta property="og:description" content="${esc(business.site.description)}">
<meta property="og:url" content="${esc(business.site.url)}">
<meta property="og:image" content="${esc(business.site.url)}/assets/icons/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(business.site.title)}">
<meta name="twitter:description" content="${esc(business.site.description)}">
<meta name="twitter:image" content="${esc(business.site.url)}/assets/icons/og-image.png">

<link rel="icon" type="image/svg+xml" href="assets/icons/icon-mark.svg">
<link rel="icon" type="image/png" sizes="32x32" href="assets/icons/icon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="assets/icons/icon-16.png">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="manifest.json">

<link rel="preload" href="assets/fonts/LibreBaskerville-Regular.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="assets/fonts/InstrumentSans-Regular.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="css/styles.css">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
</head>
<body>
<div class="ambient-bg"><div class="ambient-vignette"></div></div>
<a class="visually-hidden" href="#main">Skip to content</a>

<main class="page" id="main">

  <section class="hero">
    <div class="wrap hero-inner">
      <img class="nameplate reveal" src="assets/icons/nameplate.svg" width="300" height="168"
           alt="SG monogram, engraved brass nameplate">

      <div class="stack reveal" style="transition-delay:70ms">
        <h1 class="hero-name">${esc(business.name)}</h1>
        <p class="hero-designation">${esc(business.designation)}</p>
      </div>

      <span class="tape centered reveal" style="transition-delay:130ms" aria-hidden="true"></span>

      <p class="hero-courts reveal" style="transition-delay:170ms">${business.courts.map(esc).join(" &middot; ")}</p>

      <div class="cta-stack reveal" data-hero-ctas style="transition-delay:210ms">${heroCtas()}
      </div>

      <div class="quick-contact reveal" style="transition-delay:250ms">
        <a href="${esc(telLink)}">${icons.phone} ${esc(business.phone.display)}</a>
        <a href="${esc(mailLink)}">${icons.mail} ${esc(business.email)}</a>
      </div>
    </div>
  </section>

  <section class="profile">
    <div class="wrap">
      <div class="paper reveal">
        <span class="eyebrow">Profile</span>
        <h2 class="section-heading" style="margin-top:10px">Practising Advocate</h2>
        <p class="lede">${esc(business.name)} is a practising advocate based in Rohini, New Delhi, appearing before ${esc(courtsProse(business.courts))}.</p>
        <p>Her practice areas include ${esc(listJoin(business.practiceAreas.map((a) => a.name.toLowerCase())))}.</p>
        <div class="paper-meta">
          <span>${enrollmentLine}</span>
          <span>${lawDegreeLine}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="practice">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Areas of Practice</span>
        <h2 class="section-heading" style="margin-top:10px">Where she appears</h2>
      </div>
      <div class="practice-grid">${practiceCards()}
      </div>
    </div>
  </section>

  <section class="contact">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Contact</span>
        <h2 class="section-heading" style="margin-top:10px">Get in touch</h2>
      </div>

      <div class="contact-list reveal">
        <a class="contact-row" href="${esc(telLink)}">
          <span class="icon">${icons.phone}</span>
          <span><span class="label">Phone</span><span class="value">${esc(business.phone.display)}</span></span>
          <span class="go">${icons.go}</span>
        </a>
        <a class="contact-row" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">
          <span class="icon">${icons.chat}</span>
          <span><span class="label">WhatsApp</span><span class="value">${esc(business.phone.display)}</span></span>
          <span class="go">${icons.go}</span>
        </a>
        <a class="contact-row" href="${esc(mailLink)}">
          <span class="icon">${icons.mail}</span>
          <span><span class="label">Email</span><span class="value">${esc(business.email)}</span></span>
          <span class="go">${icons.go}</span>
        </a>
        <a class="contact-row" href="${esc(directionsLink)}" target="_blank" rel="noopener noreferrer">
          <span class="icon">${icons.pin}</span>
          <span><span class="label">Office</span><span class="value">${esc(business.address.full)}</span></span>
          <span class="go">${icons.go}</span>
        </a>
      </div>

      <div class="map-frame reveal">
        <iframe src="${esc(mapsEmbedSrc)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                title="Map showing office location: ${esc(business.address.full)}"></iframe>
      </div>

      <p class="hours-note reveal">${hoursLine}</p>
    </div>
  </section>

</main>

<footer>
  <div class="wrap footer-inner">
    <img class="nameplate-mini" src="assets/icons/nameplate.svg" alt="" aria-hidden="true">
    <div class="cta-stack">${heroCtas()}
    </div>
    <p class="footer-address">${esc(business.address.full)}</p>
    <p class="footer-disclosure">${esc(business.footerDisclosure)}</p>
    <p class="footer-meta">&copy; <span data-year>${year}</span> ${esc(business.name)}</p>
  </div>
</footer>

<div class="sticky-cta">
  <div class="btn-row">
    <button class="btn btn-primary" data-save-contact type="button">${icons.download} Save</button>
    <a class="btn btn-secondary" href="${esc(waLink)}" target="_blank" rel="noopener noreferrer">${icons.chat} WhatsApp</a>
    <a class="btn btn-secondary" href="${esc(telLink)}">${icons.phone} Call</a>
  </div>
</div>

<script src="js/data.generated.js"></script>
<script src="js/vcard.js"></script>
<script src="js/main.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), html);

// ---------------------------------------------------------------------
// js/data.generated.js — ONLY the fields the client actually needs
// (vcard.js). Deliberately not a full dump of data/business.js: internal
// bookkeeping fields (yearsOfExperience, footerDisclosure text, etc.)
// have no runtime use in the browser and shouldn't ship just because
// they exist in the source file.
// ---------------------------------------------------------------------
const publicData = {
  name: business.name,
  designation: business.designation,
  phone: business.phone,
  email: business.email,
  address: business.address,
  courts: business.courts,
  site: { url: business.site.url },
};
const dataJs = `// AUTO-GENERATED by scripts/build.js from data/business.js — do not edit
// by hand, edit data/business.js and re-run \`node scripts/build.js\`.
// Trimmed to what js/vcard.js needs at runtime — see data/business.js for
// the full source of truth (practice areas, enrollment, disclosure text,
// etc. are baked directly into index.html instead, they're not needed as
// live data in the browser).
window.BUSINESS = ${JSON.stringify(publicData, null, 2)};
`;
fs.writeFileSync(path.join(ROOT, "js", "data.generated.js"), dataJs);

// ---------------------------------------------------------------------
// manifest.json
// ---------------------------------------------------------------------
const manifest = {
  name: business.site.title,
  short_name: business.name,
  description: business.site.description,
  start_url: ".",
  display: "standalone",
  background_color: business.site.themeColor,
  theme_color: business.site.themeColor,
  icons: [
    { src: "assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "assets/icons/icon-mark.svg", sizes: "any", type: "image/svg+xml" },
  ],
};
fs.writeFileSync(path.join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2));

// ---------------------------------------------------------------------
// sitemap.xml
// ---------------------------------------------------------------------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${esc(business.site.url)}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);

console.log("Built: index.html, js/data.generated.js, manifest.json, sitemap.xml");
console.log("WhatsApp link:", waLink);
console.log("Maps embed src:", mapsEmbedSrc);
