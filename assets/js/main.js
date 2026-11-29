// ==================================================
// HERO
// ==================================================

const heroBadge = document.getElementById("hero-badge");
const heroLieu = document.getElementById("hero-lieu");
const heroTitle = document.getElementById("hero-title");
const heroSlogan = document.getElementById("hero-slogan");

if (heroBadge) heroBadge.textContent = HERO.badge;

if (heroLieu) heroLieu.textContent = HERO.lieu;

if (heroTitle) heroTitle.textContent = HERO.titre;

if (heroSlogan) {
  heroSlogan.innerHTML = HERO.slogan.join("<br>");
}

// ==================================================
// AFFICHE ET FLYER
// ==================================================

const eventVisualsEdition = document.getElementById("event-visuals-edition");

if (eventVisualsEdition) {
  eventVisualsEdition.textContent = TRAIL_DATA.event.edition;
}

document.querySelectorAll("[data-event-visual]").forEach((image) => {
  image.alt =
    `${image.dataset.eventVisual} du ` +
    `${TRAIL_DATA.event.name} ${TRAIL_DATA.event.edition}`;
});

// ==================================================
// FOOTER
// ==================================================

const footerCopy = document.getElementById("footer-copy");

if (footerCopy) {
  footerCopy.textContent = `${TRAIL_DATA.event.edition} ${TRAIL_DATA.event.name}`;
}

// ==================================================
// COUNTDOWN
// ==================================================

const countdownRoot = document.getElementById("days");

if (countdownRoot) {
  const targetDate = new Date(TRAIL_DATA.event.schema.startDate).getTime();

  function updateCountdown() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
      return;
    }

    const now = Date.now();
    const distance = targetDate - now;

    if (distance < 0) {
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ==================================================
// ANIMATIONS
// ==================================================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

document
  .querySelectorAll(
    ".course-card, .news-card, .testimonial-card, .section-header",
  )
  .forEach((el) => {
    el.classList.add("fade-up");
    observer.observe(el);
  });

// ==================================================
// NAVBAR SCROLL
// ==================================================

const navbar = document.querySelector(".navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("navbar-scrolled", window.scrollY > 100);
  });
}

// ==================================================
// NEWSLETTER
// ==================================================

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Merci pour votre inscription à la newsletter !");
  });
}

// ==================================================
// MENU / BACK TO TOP
// ==================================================
const backToTop = document.getElementById("backToTop");
const menuToggle = document.querySelector(".menu-toggle");

function updateNavigationButtons() {
  const hasScrolled = window.scrollY > 300;

  if (backToTop) {
    backToTop.classList.toggle("show", hasScrolled);
  }

  if (menuToggle) {
    menuToggle.classList.toggle("hidden-by-scroll", hasScrolled);

    if (hasScrolled && menuToggle?.classList.contains("show")) {
      const dropdown = bootstrap.Dropdown.getOrCreateInstance(menuToggle);
      dropdown.hide();
    }
  }
}

window.addEventListener("scroll", updateNavigationButtons, {
  passive: true,
});

updateNavigationButtons();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ==================================================
// NAVBAR
// ==================================================

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  const dropdownGroups = {
    Informations: [
      "reglement.html",
      "plan-acces.html",
      "benevoles.html",
      "partenaires.html",
    ],

    Participants: ["inscriptions.html", "inscrits.html", "resultats.html"],

    Galerie: ["photos.html", "newsletters.html"],
  };

  document.querySelectorAll(".dropdown-toggle").forEach((dropdown) => {
    const label = dropdown.textContent.trim();

    if (dropdownGroups[label] && dropdownGroups[label].includes(currentPage)) {
      dropdown.classList.add("dropdown-active");
    }
  });
});

// ==================================================
// SEO
// ==================================================
const page = document.body.dataset.page;

if (SEO.pages[page]) {
  document.title = `${SEO.pages[page].title} | ${TRAIL_DATA.event.name} ${TRAIL_DATA.event.edition} | ${TRAIL_DATA.event.location}`;

  const description = document.querySelector('meta[name="description"]');

  if (description) {
    description.content = SEO.pages[page].description;
  }
}

// ==================================================
// JSON-LD
// ==================================================
const jsonLd = document.getElementById("event-jsonld");

if (jsonLd) {
  jsonLd.textContent = JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://apelvesseaux.github.io/trail-du-muguet/#website",
        name: SEO.siteName,
        url: "https://apelvesseaux.github.io/trail-du-muguet/",
        publisher: {
          "@id": "https://apelvesseaux.github.io/trail-du-muguet/#organization",
        },
      },

      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://apelvesseaux.github.io/trail-du-muguet/#organization",
        name: SEO.siteName,
        url: "https://apelvesseaux.github.io/trail-du-muguet/",
        email: CONTACT.email,
        logo: SEO.logo,
        sameAs: [CONTACT.reseaux.facebook, CONTACT.reseaux.instagram],
      },

      {
        "@context": "https://schema.org",
        "@type": "SportsEvent",
        name: `${TRAIL_DATA.event.name} ${TRAIL_DATA.event.edition}`,
        description: TRAIL_DATA.event.schema.description,
        image: [TRAIL_DATA.event.schema.image],
        startDate: TRAIL_DATA.event.schema.startDate,
        endDate: TRAIL_DATA.event.schema.endDate,
        eventStatus: TRAIL_DATA.event.schema.eventStatus,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        url: "https://apelvesseaux.github.io/trail-du-muguet/",

        location: {
          "@type": "Place",
          name: TRAIL_DATA.event.schema.placeName,
          address: {
            "@type": "PostalAddress",
            streetAddress: TRAIL_DATA.event.schema.address.streetAddress,
            postalCode: TRAIL_DATA.event.schema.address.postalCode,
            addressLocality: TRAIL_DATA.event.schema.address.addressLocality,
            addressRegion: TRAIL_DATA.event.schema.address.addressRegion,
            addressCountry: TRAIL_DATA.event.schema.address.addressCountry,
          },
        },

        organizer: {
          "@id": "https://apelvesseaux.github.io/trail-du-muguet/#organization",
        },
      },
    ],
    null,
    2,
  );
}

// ==================================================
// OPEN GRAPH
// ==================================================

const ogTitle = document.querySelector('meta[property="og:title"]');

if (ogTitle) {
  ogTitle.content = `${SEO.pages[page].title} | ${TRAIL_DATA.event.name}`;
}

const ogDescription = document.querySelector('meta[property="og:description"]');

if (ogDescription) {
  ogDescription.content = SEO.pages[page].description;
}

const ogImage = document.querySelector('meta[property="og:image"]');

if (ogImage) {
  ogImage.content = SEO.image;
}

const keywords = document.querySelector('meta[name="keywords"]');

if (keywords) {
  keywords.content = SEO.keywords;
}

const ogSiteName = document.querySelector('meta[property="og:site_name"]');
if (ogSiteName) {
  ogSiteName.content = SEO.siteName;
}

const applicationName = document.querySelector('meta[name="application-name"]');
if (applicationName) {
  applicationName.content = SEO.siteName;
}

// ==================================================
// LIEN BÉNÉVOLES
// ==================================================

const benevoleMail = document.getElementById("benevole-mail");

if (benevoleMail) {
  const mailto =
    `mailto:${BENEVOLES.email}` +
    `?subject=${encodeURIComponent(BENEVOLES.sujet)}` +
    `&body=${encodeURIComponent(BENEVOLES.corps)}`;

  benevoleMail.href = mailto;
}
