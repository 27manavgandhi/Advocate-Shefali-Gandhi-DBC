// scripts/maps.js
//
// Key-less Google Maps embed + directions link builders. No Google Cloud
// API key needed — uses the public query-embed endpoint, not the Maps
// Embed API or Static Maps API. Mirrors the digital-visiting-card skill's
// lib/maps.ts pattern, run at build time since it's just a URL string.

function getMapsQuery(name, fullAddress) {
  return encodeURIComponent(`${name}, ${fullAddress}`);
}

function getMapsEmbedSrc(name, fullAddress) {
  return `https://www.google.com/maps?q=${getMapsQuery(name, fullAddress)}&output=embed`;
}

function getDirectionsLink(name, fullAddress) {
  return `https://www.google.com/maps/dir/?api=1&destination=${getMapsQuery(name, fullAddress)}`;
}

module.exports = { getMapsQuery, getMapsEmbedSrc, getDirectionsLink };
