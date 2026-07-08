// scripts/links.js
//
// wa.me / tel: / mailto: link builders. These run at BUILD TIME (plain
// Node, no browser) because a WhatsApp/tel/mailto link is just a static
// URL — baking it into the HTML means the CTAs work with zero client-side
// JavaScript, which is more robust than constructing them on load.
//
// Mirrors the digital-visiting-card skill's lib/whatsapp.ts pattern.

function toWhatsAppDigits(phone) {
  return phone.replace(/[^\d]/g, ""); // wa.me wants country code + digits, no + or spaces
}

function getWhatsAppLink(phone, message) {
  return `https://wa.me/${toWhatsAppDigits(phone)}?text=${encodeURIComponent(message)}`;
}

function getTelLink(phone) {
  return `tel:${phone}`;
}

function getMailtoLink(email, subject) {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

module.exports = { toWhatsAppDigits, getWhatsAppLink, getTelLink, getMailtoLink };
