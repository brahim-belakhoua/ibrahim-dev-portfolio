/* ==========================================================================
   Maison Élégance — Shared Site Behavior (EN / FR, Navigation, Reveals, Forms)
   ========================================================================== */

// Placeholder WhatsApp number — replace with Maison Élégance's real number (e.g. "216XXXXXXXX")
const STUDIO_WHATSAPP_PLACEHOLDER = "21600000000";

const sharedDict = {
  en: {
    navHome: "Home", navAbout: "About", navServices: "Services", navPortfolio: "Portfolio", navContact: "Contact",
    waLabel: "WhatsApp",
    footTag: "Interior architecture, bespoke furniture & turnkey renovation studio based in Tunis.",
    footNav: "Studio", footServ: "Expertise", footContact: "Tunis Showroom",
    fServ1: "Interior Architecture", fServ2: "Living & Bedroom Design", fServ3: "Custom-Made Furniture", fServ4: "Complete Renovation", fServ5: "Office & Commercial",
    footAddr: "[Showroom Address, Tunis]",
    footPhone: "[+216 XX XXX XXX]",
    footEmail: "contact@maison-elegance.tn [to confirm]",
    footRights: "© 2026 Maison Élégance — Placeholder client build"
  },
  fr: {
    navHome: "Accueil", navAbout: "À propos", navServices: "Services", navPortfolio: "Portfolio", navContact: "Contact",
    waLabel: "WhatsApp",
    footTag: "Studio d'architecture d'intérieur, mobilier sur mesure et rénovation complète basé à Tunis.",
    footNav: "Studio", footServ: "Savoir-faire", footContact: "Showroom Tunis",
    fServ1: "Architecture d'intérieur", fServ2: "Salons & chambres", fServ3: "Mobilier sur mesure", fServ4: "Rénovation complète", fServ5: "Bureaux & commerces",
    footAddr: "[Adresse du showroom, Tunis]",
    footPhone: "[+216 XX XXX XXX]",
    footEmail: "contact@maison-elegance.tn [à confirmer]",
    footRights: "© 2026 Maison Élégance — Version de présentation"
  }
};

function mergeLang(pageDict) {
  return {
    en: { ...sharedDict.en, ...(pageDict?.en || {}) },
    fr: { ...sharedDict.fr, ...(pageDict?.fr || {}) }
  };
}

function applyLang(dict, lang) {
  const safe = dict[lang] ? lang : "en";
  document.documentElement.lang = safe;
  const s = dict[safe];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (s[k] !== undefined) el.textContent = s[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (s[k] !== undefined) el.innerHTML = s[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const k = el.dataset.i18nPh;
    if (s[k] !== undefined) el.setAttribute("placeholder", s[k]);
  });
  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === safe);
  });
  try { localStorage.setItem("me_lang", safe); } catch (_) {}
  return safe;
}

window.MaisonElegance = {
  init(pageDict, onLangChange) {
    const dict = mergeLang(pageDict);
    let initial = "en";
    try {
      const saved = localStorage.getItem("me_lang");
      if (saved === "en" || saved === "fr") initial = saved;
    } catch (_) {}

    let current = applyLang(dict, initial);
    if (onLangChange) onLangChange(current);

    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.addEventListener("click", () => {
        current = applyLang(dict, b.dataset.lang);
        if (onLangChange) onLangChange(current);
      });
    });

    // Header scroll transition when over dark hero
    const header = document.querySelector(".site-header.over-hero");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 48);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Mobile menu
    const burger = document.getElementById("burgerBtn");
    const menu = document.getElementById("mobileMenu");
    const closeBtn = document.getElementById("mobileClose");
    if (burger && menu) {
      const toggle = (v) => {
        menu.classList.toggle("open", v);
        menu.setAttribute("aria-hidden", String(!v));
        document.body.style.overflow = v ? "hidden" : "";
      };
      burger.addEventListener("click", () => toggle(true));
      closeBtn?.addEventListener("click", () => toggle(false));
      menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    }

    // Scroll reveal observer
    const items = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && items.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      items.forEach((el) => io.observe(el));
    } else {
      items.forEach((el) => el.classList.add("is-visible"));
    }

    // Escape key closes modal/menu
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.open, .mobile-menu.open").forEach((el) => el.classList.remove("open"));
        document.body.style.overflow = "";
      }
    });

    // Inject restrained WhatsApp concierge link if present
    const waLink = document.getElementById("waConcierge");
    if (waLink) {
      waLink.addEventListener("click", (e) => {
        e.preventDefault();
        const msg = current === "fr"
          ? "Bonjour Maison Élégance, je souhaite planifier une consultation."
          : "Hello Maison Élégance, I would like to request a design consultation.";
        window.open(`https://wa.me/${STUDIO_WHATSAPP_PLACEHOLDER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
      });
    }
  },
  openWhatsApp(text) {
    window.open(`https://wa.me/${STUDIO_WHATSAPP_PLACEHOLDER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }
};
