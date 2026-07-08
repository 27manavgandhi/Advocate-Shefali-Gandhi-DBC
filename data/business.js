// data/business.js
//
// SINGLE SOURCE OF TRUTH for every fact and every assumption used on this
// site. Every generated file (index.html, sitemap.xml, manifest.json,
// js/data.generated.js) is derived from this one object — nothing else
// hardcodes these facts.
//
// TO FIX A WRONG FACT: edit the value below, save, then run:
//     node scripts/build.js
// That regenerates every output file from this source. One edit, not a
// find-and-replace across the project.
//
// Each field is one of three things:
//   CONFIRMED    given directly — safe to publish as-is
//   SUGGESTED    a reasonable placeholder proposed for approval — verify
//                 before launch, don't assume it's final
//   PLACEHOLDER  deliberately left blank because inventing a value here
//                 would mean publishing something false — get the real
//                 value from Advocate Gandhi, do not guess
//
// COMPLIANCE — read before editing copy fields:
// Advocates in India are bound by Rule 36 of the Bar Council of India
// Rules, 1975 (proviso added 2008). An advocate's website may state only:
// name, address, contact details, professional/academic qualifications,
// and areas of practice. Nothing else is sanctioned — no superlatives,
// no comparative claims, no testimonials/client names/case outcomes, no
// "X+ years/cases" credibility metrics, no claims of specialization
// beyond a plain list of practice areas. This was verified via multiple
// sources (SCC Online, PIB.gov.in, Lexology, LiveLaw) as of July 2026,
// including real, current enforcement: BCI directives dated 08-07-2024
// (following Madras HC in P.N. Vignesh v. Bar Council of India) and a
// BCI press release dated 17-03-2025 condemning unethical legal
// advertising. This note is a factual summary, not legal advice — have
// Advocate Gandhi or her bar association confirm before launch.

const business = {
  // ---------------------------------------------------------------------
  // CORE IDENTITY — CONFIRMED
  // ---------------------------------------------------------------------
  name: "Shefali Gandhi",
  initials: "SG",
  designation: "Advocate",

  // ---------------------------------------------------------------------
  // CONTACT — CONFIRMED
  // ---------------------------------------------------------------------
  phone: {
    raw: "+919958580157", // machine form — tel:, wa.me, vCard
    display: "+91 99585 80157", // human form, as given
  },
  email: "advshefaligandhi@gmail.com",

  address: {
    line1: "House No. 999",
    line2: "Sector 7, Rohini",
    city: "New Delhi",
    state: "Delhi",
    postalCode: "110085", // CONFIRMED — verified for Rohini Sector 7, North West Delhi
    country: "India",
    full: "House No. 999, Sector 7, Rohini, New Delhi \u2013 110085",
  },

  // ---------------------------------------------------------------------
  // COURTS OF PRACTICE — SUGGESTED, CONFIRM WITH HER BEFORE LAUNCH
  // Her office is in Rohini Sector 7, so her primary trial court is very
  // likely the Rohini Courts Complex — a real, specific complex that
  // handles civil, criminal, matrimonial & family, and MACT matters for
  // the North & North-West Delhi districts (confirmed via
  // rohini.dcourts.gov.in and the Rohini Court Bar Association site,
  // July 2026), with the Delhi High Court for writ/appeal/revision work.
  // This is a strong, well-grounded inference from her address, not
  // something she stated directly — confirm before this goes live.
  // ---------------------------------------------------------------------
  courts: ["Rohini Courts Complex", "Delhi High Court"],

  // ---------------------------------------------------------------------
  // AREAS OF PRACTICE — SUGGESTED / PLACEHOLDER LIST
  // She described her practice as "all matters, all courts." Rather than
  // invent specializations she never claimed, these are broad, generic
  // categories that plausibly sit under that description and match what
  // the Rohini Courts Complex itself actually hears (civil, criminal,
  // family court, property/rent matters all sit there).
  // SHE SHOULD REPLACE THIS LIST WITH HER ACTUAL PRACTICE AREAS BEFORE
  // LAUNCH — don't let this placeholder quietly become permanent.
  // ---------------------------------------------------------------------
  practiceAreas: [
    { name: "Civil Matters", note: "Disputes and proceedings before the civil courts." },
    { name: "Criminal Matters", note: "Matters before the criminal courts." },
    { name: "Matrimonial & Family Matters", note: "Matrimonial, custody, and family court proceedings." },
    { name: "Property Matters", note: "Property disputes and related proceedings." },
  ],

  // ---------------------------------------------------------------------
  // QUALIFICATIONS — PLACEHOLDER, DO NOT INVENT
  // Rule 36's permitted category list includes "professional/academic
  // qualifications" — this needs her real State Bar Council enrollment
  // number (e.g. "D/1234/2020") and law degree. Left null on purpose.
  // ---------------------------------------------------------------------
  enrollment: {
    number: null, // e.g. "D/XXXX/20XX"
    lawDegree: null, // e.g. "LL.B., Faculty of Law, University of Delhi"
  },

  // ---------------------------------------------------------------------
  // EXPERIENCE — CONFIRMED FACT, INTENTIONALLY NOT SURFACED IN COPY
  // 6 years, as given. Rule 36's explicitly sanctioned category list
  // (name / address / contact / qualifications / areas of practice) does
  // not include "years of experience" as its own category — one
  // secondary commentary on the 2008 amendment notes a judge floated
  // experience/specialization as things that *could* additionally be
  // stated, but this was never confirmed as part of the formally
  // notified Schedule. Given real disciplinary enforcement in 2024–2025,
  // the conservative reading is safer: kept here for her records, not
  // rendered anywhere in the live copy. If she and her bar association
  // confirm it's safe, add it back as one quiet sentence — never a
  // hero-section stat.
  // ---------------------------------------------------------------------
  yearsOfExperience: 6,

  // ---------------------------------------------------------------------
  // CONSULTATION HOURS — PLACEHOLDER, DO NOT INVENT
  // ---------------------------------------------------------------------
  consultationHours: null, // e.g. "Mon\u2013Sat, 10:00 AM \u2013 6:00 PM (by appointment)"

  // ---------------------------------------------------------------------
  // WHATSAPP MESSAGE — CONFIRMED (given verbatim in the brief)
  // ---------------------------------------------------------------------
  whatsappMessage:
    "Dear Advocate Gandhi,\n\nI came across your digital visiting card and would like to discuss a legal matter. Kindly let me know a convenient time to connect.\n\nRegards.",

  // ---------------------------------------------------------------------
  // SITE META — SUGGESTED
  // ---------------------------------------------------------------------
  site: {
    url: "https://shefaligandhi.example", // SUGGESTED placeholder domain (RFC 2606 .example) — replace once she has a real one
    title: "Shefali Gandhi \u2014 Advocate",
    description:
      "Shefali Gandhi, Advocate. Practising before the Rohini Courts Complex and the Delhi High Court. Civil, criminal, matrimonial & family, and property matters.",
    themeColor: "#0D1013",
  },

  // ---------------------------------------------------------------------
  // FOOTER DISCLOSURE LINE — SUGGESTED, HER CALL
  // Many compliant advocate sites carry a short line noting the site is
  // informational, given the Rule 36 context. Offered as a suggestion,
  // not decided unilaterally — she or her bar association should choose
  // whether to keep, edit, or drop this.
  // ---------------------------------------------------------------------
  footerDisclosure:
    "This website is intended solely to provide factual information to existing and prospective clients. It does not constitute advertising, solicitation, or inducement of any kind.",
};

module.exports = business;
