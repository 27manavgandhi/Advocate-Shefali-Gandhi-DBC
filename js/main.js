// js/main.js
//
// All runtime interactivity. Content itself lives in the pre-rendered
// HTML (generated from data/business.js by scripts/build.js) — this file
// only wires behavior: the Save Contact download, scroll reveals, and the
// mobile sticky CTA bar. WhatsApp/tel/mailto links need no JS at all,
// they're plain hrefs baked in at build time.

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Save Contact ------------------------------------------------------
  document.querySelectorAll("[data-save-contact]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (window.VCard && window.BUSINESS) {
        window.VCard.downloadVCard(window.BUSINESS);
      }
    });
  });

  // ---- Scroll reveal -------------------------------------------------------
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }

  // ---- Mobile sticky CTA bar: appears once the hero's own CTAs scroll
  // out of view, so the visitor is never more than a tap away from the
  // two conversions without duplicating the bar on-screen while the hero
  // CTAs are already visible. --------------------------------------------
  var stickyBar = document.querySelector(".sticky-cta");
  var heroCtas = document.querySelector("[data-hero-ctas]");
  if (stickyBar && heroCtas) {
    if ("IntersectionObserver" in window) {
      var stickyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            stickyBar.classList.toggle("is-visible", !entry.isIntersecting);
          });
        },
        { threshold: 0 }
      );
      stickyObserver.observe(heroCtas);
    }
  }

  // ---- Footer year ---------------------------------------------------------
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
