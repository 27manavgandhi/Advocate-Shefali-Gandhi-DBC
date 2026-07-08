// js/vcard.js
//
// Generates a real RFC 2426 vCard 3.0 and triggers a one-tap download.
// Reads from window.BUSINESS (injected by js/data.generated.js, itself
// generated from data/business.js — see scripts/build.js). No PHOTO field:
// there is no real photo of Advocate Gandhi to embed, and inventing one
// is out of the question, so the field is simply omitted.

(function (global) {
  "use strict";

  function escapeVCardValue(value) {
    return String(value)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  }

  function buildVCard(business) {
    const lines = ["BEGIN:VCARD", "VERSION:3.0"];

    lines.push(`N:;${escapeVCardValue(business.name)};;;`);
    lines.push(`FN:${escapeVCardValue(business.name)}`);
    lines.push(`TITLE:${escapeVCardValue(business.designation)}`);

    lines.push(`item1.TEL;TYPE=CELL,VOICE:${business.phone.raw}`);
    lines.push(`item1.X-ABLabel:${escapeVCardValue(business.name)}`);

    lines.push(`EMAIL;TYPE=WORK,INTERNET:${escapeVCardValue(business.email)}`);

    const a = business.address;
    lines.push(
      `ADR;TYPE=WORK:;;${escapeVCardValue(a.line1 + ", " + a.line2)};${escapeVCardValue(a.city)};${escapeVCardValue(
        a.state
      )};${escapeVCardValue(a.postalCode)};${escapeVCardValue(a.country)}`
    );

    if (business.site && business.site.url) {
      lines.push(`URL:${business.site.url}`);
    }

    const courtNote = Array.isArray(business.courts) && business.courts.length
      ? `Practising before ${business.courts.map((c) => "the " + c).join(" and ")}.`
      : "";
    lines.push(`NOTE:${escapeVCardValue(courtNote || business.designation)}`);

    lines.push("END:VCARD");
    return lines.join("\r\n") + "\r\n";
  }

  function downloadVCard(business) {
    const vcard = buildVCard(business);
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${business.name.replace(/\s+/g, "-")}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  global.VCard = { buildVCard, downloadVCard, escapeVCardValue };
})(window);
