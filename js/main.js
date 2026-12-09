/* ==========================================================================
   bkterapierodiny.cz – drobné interakce (bez knihoven)
   1. Mobilní menu
   2. Stín hlavičky po odscrollování
   3. Mapa se načte až po kliknutí (rychlost, soukromí)
   4. Aktuální rok v patičce
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Mobilní menu ------------------------------------------------------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // zavřít po kliknutí na odkaz nebo klávesou Esc
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* 2. Stín hlavičky ------------------------------------------------------ */
  const header = document.querySelector(".site-header");

  if (header) {
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 3. Mapa na kliknutí --------------------------------------------------- */
  document.querySelectorAll(".map[data-map-src]").forEach(function (map) {
    const button = map.querySelector(".map__load");
    if (!button) return;

    button.addEventListener("click", function () {
      const iframe = document.createElement("iframe");
      iframe.src = map.dataset.mapSrc;
      iframe.title = "Mapa – Bajkalská 666/8, Praha 10";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      map.appendChild(iframe);
      map.classList.add("is-loaded");
    });
  });

  /* 4. Rok v patičce ------------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
