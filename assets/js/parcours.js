document.addEventListener("DOMContentLoaded", () => {
  const categoriesContainer = document.getElementById("parcours-categories");
  const navigationContainer = document.getElementById("parcours-nav");
  const parcoursContainer = document.getElementById("parcours-container");

  if (!categoriesContainer || !navigationContainer || !parcoursContainer) {
    return;
  }

  /* ==================================================
     CONFIGURATION
  ================================================== */

  const CATEGORIES = {
    adulte: {
      label: "Trails adultes",
      kicker: "Course adulte",
    },

    jeune: {
      label: "Courses jeunes",
      kicker: "Course jeune",
    },

    randonnee: {
      label: "Randonnées",
      kicker: "Randonnée",
    },
  };

  let activeCategory = null;
  let activeParcoursId = null;

  /* ==================================================
     DONNÉES
  ================================================== */

  function getParcoursData() {
    return typeof ALL_PARCOURS !== "undefined" ? ALL_PARCOURS : [];
  }

  function getParcoursByCategory(category) {
    return getParcoursData().filter((parcours) => parcours.type === category);
  }

  function getParcoursById(id) {
    return getParcoursData().find((parcours) => parcours.id === id);
  }

  function getCompleteParcours(parcours) {
    if (!parcours) {
      return null;
    }

    const details =
      typeof parcoursDetails !== "undefined"
        ? parcoursDetails[parcours.id] || {}
        : {};

    return {
      ...parcours,
      ...details,
    };
  }

  function getAvailableCategories() {
    return Object.keys(CATEGORIES).filter(
      (category) => getParcoursByCategory(category).length > 0,
    );
  }

  /* ==================================================
     OUTILS
  ================================================== */

  function getDisplayValue(value, fallback = "-") {
    if (value === 0) {
      return "0";
    }

    if (value === null || value === undefined || value === "") {
      return fallback;
    }

    return value;
  }

  function getDistanceLabel(parcours) {
    return getDisplayValue(parcours.distanceLabel || parcours.distance);
  }

  function getDeniveleLabel(parcours) {
    return getDisplayValue(parcours.deniveleLabel);
  }

  function getTempsLabel(parcours) {
    return getDisplayValue(parcours.temps);
  }

  function getPointsEauLabel(parcours) {
    return getDisplayValue(parcours.pointsEau);
  }

  function getRavitaillementsCount(parcours) {
    if (Array.isArray(parcours.ravitaillements)) {
      return parcours.ravitaillements.length;
    }

    return getDisplayValue(parcours.ravitos);
  }

  function getCategoryKicker(parcours) {
    return CATEGORIES[parcours.type]?.kicker || "Parcours";
  }

  function getCategoryLabel(category) {
    return CATEGORIES[category]?.label || category;
  }

  function updateUrlHash(parcoursId) {
    if (!parcoursId) {
      return;
    }

    history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#${parcoursId}`,
    );
  }

  /* ==================================================
     INITIALISATION
  ================================================== */

  function initializeParcours() {
    const parcours = getParcoursData();
    const availableCategories = getAvailableCategories();

    if (!parcours.length || !availableCategories.length) {
      showEmptyState();
      return;
    }

    const hashId = window.location.hash.replace("#", "");
    const requestedParcours = getParcoursById(hashId);
    const initialParcours = requestedParcours || parcours[0];

    activeCategory = initialParcours.type;
    activeParcoursId = initialParcours.id;

    renderCategories();
    renderParcoursNavigation();
    renderActiveParcours();

    if (requestedParcours) {
      updateUrlHash(requestedParcours.id);

      window.requestAnimationFrame(() => {
        scrollToParcours();
      });
    }
  }

  /* ==================================================
     CATÉGORIES
  ================================================== */

  function renderCategories() {
    const availableCategories = getAvailableCategories();

    categoriesContainer.innerHTML = availableCategories
      .map((category) => {
        const isActive = category === activeCategory;

        return `
          <button
            class="parcours-category-button${isActive ? " active" : ""}"
            type="button"
            data-category="${category}"
            aria-pressed="${isActive}"
          >
            ${getCategoryLabel(category)}
          </button>
        `;
      })
      .join("");

    categoriesContainer
      .querySelectorAll(".parcours-category-button")
      .forEach((button) => {
        button.addEventListener("click", () => {
          const selectedCategory = button.dataset.category;

          if (!selectedCategory || selectedCategory === activeCategory) {
            return;
          }

          selectCategory(selectedCategory);
        });
      });
  }

  function selectCategory(category) {
    const categoryParcours = getParcoursByCategory(category);

    if (!categoryParcours.length) {
      return;
    }

    activeCategory = category;
    activeParcoursId = categoryParcours[0].id;

    renderCategories();
    renderParcoursNavigation();
    renderActiveParcours();

    updateUrlHash(activeParcoursId);
  }

  /* ==================================================
     NAVIGATION DES PARCOURS
  ================================================== */

  function renderParcoursNavigation() {
    const parcours = getParcoursByCategory(activeCategory);

    navigationContainer.innerHTML = parcours
      .map((item) => {
        const isActive = item.id === activeParcoursId;

        return `
          <button
            class="parcours-selector-button${isActive ? " active" : ""}"
            type="button"
            data-parcours-id="${item.id}"
            aria-pressed="${isActive}"
          >
            ${item.nom}
          </button>
        `;
      })
      .join("");

    navigationContainer
      .querySelectorAll(".parcours-selector-button")
      .forEach((button) => {
        button.addEventListener("click", () => {
          const parcoursId = button.dataset.parcoursId;

          if (!parcoursId || parcoursId === activeParcoursId) {
            return;
          }

          selectParcours(parcoursId);
        });
      });
  }

  function selectParcours(parcoursId) {
    const parcours = getParcoursById(parcoursId);

    if (!parcours) {
      return;
    }

    const categoryHasChanged = activeCategory !== parcours.type;

    activeCategory = parcours.type;
    activeParcoursId = parcours.id;

    if (categoryHasChanged) {
      renderCategories();
    }

    renderParcoursNavigation();
    renderActiveParcours();

    updateUrlHash(activeParcoursId);
  }

  /* ==================================================
     AFFICHAGE DU PARCOURS
  ================================================== */

  function renderActiveParcours() {
    const parcours = getCompleteParcours(getParcoursById(activeParcoursId));

    if (!parcours) {
      showEmptyState();
      return;
    }

    parcoursContainer.innerHTML = createParcoursTemplate(parcours);
  }

  function createParcoursTemplate(parcours) {
    return `
    <article
      class="parcours-detail"
      id="${parcours.id}"
    >
      ${createParcoursHeader(parcours)}

      ${createKeyData(parcours)}

      ${createDownloadSection(parcours)}

      ${createMapSection(parcours)}

      ${createProfileSection(parcours)}

      ${createServicesSection(parcours)}
    </article>
  `;
  }

  /* ==================================================
     EN-TÊTE
  ================================================== */

  function createParcoursHeader(parcours) {
    const description =
      parcours.descriptionLongue || parcours.description || "";

    return `
      <header class="parcours-detail-header">
        <div class="parcours-heading">
          <div class="parcours-heading-text">
            <span class="parcours-kicker">
              ${getCategoryKicker(parcours)}
            </span>

            <h2 class="parcours-title">
              ${parcours.nom}
            </h2>

            ${
              description
                ? `
                  <div class="parcours-description">
                    <p>${description}</p>
                  </div>
                `
                : ""
            }
          </div>

          ${
            parcours.badge
              ? `
                <span class="parcours-level">
                  ${parcours.badge}
                </span>
              `
              : ""
          }
        </div>
      </header>
    `;
  }

  /* ==================================================
     CHIFFRES CLÉS
  ================================================== */

  function createKeyData(parcours) {
    const data = [
      {
        icon: "bi-signpost-split",
        label: "Distance",
        value: getDistanceLabel(parcours),
      },
      {
        icon: "bi-graph-up-arrow",
        label: "Dénivelé",
        value: getDeniveleLabel(parcours),
      },
      {
        icon: "bi-clock",
        label: "Temps estimé",
        value: getTempsLabel(parcours),
      },
      {
        icon: "bi-cup-straw",
        label: "Ravitaillements",
        value: getRavitaillementsCount(parcours),
      },
      {
        icon: "bi-speedometer2",
        label: "Niveau",
        value: getDisplayValue(parcours.badge),
      },
      {
        icon: "bi-droplet",
        label: "Points d'eau",
        value: getPointsEauLabel(parcours),
      },
    ];

    return `
      <div
        class="parcours-key-data"
        aria-label="Informations principales du parcours"
      >
        ${data
          .map(
            (item) => `
              <div class="parcours-data-item">
                <i
                  class="bi ${item.icon}"
                  aria-hidden="true"
                ></i>

                <span class="parcours-data-label">
                  ${item.label}
                </span>

                <strong class="parcours-data-value">
                  ${item.value}
                </strong>
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  /* ==================================================
   TÉLÉCHARGEMENT GPX
================================================== */

  function createDownloadSection(parcours) {
    if (!parcours.gpx) {
      return "";
    }

    return `
    <div class="parcours-download">
      <div class="parcours-download-text">
        <span class="parcours-download-label">
          Trace GPS
        </span>

        <p>
          Téléchargez la trace du parcours pour l'importer
          dans votre montre GPS ou votre application de navigation.
        </p>
      </div>

      <a
        class="btn-trail parcours-gpx-button"
        href="${parcours.gpx}"
        download
        aria-label="Télécharger la trace GPX du parcours ${parcours.nom}"
      >
        <i
          class="bi bi-download"
          aria-hidden="true"
        ></i>

        Télécharger la trace GPX
      </a>
    </div>
  `;
  }

  /* ==================================================
     CARTE
  ================================================== */

  function createMapSection(parcours) {
    const mapImage = parcours.carte || parcours.image;

    if (!mapImage) {
      return "";
    }

    return `
      <section
        class="parcours-visual-section"
        aria-labelledby="${parcours.id}-map-title"
      >
        <div class="parcours-visual-heading">
          <h3 id="${parcours.id}-map-title">
            Carte du parcours
          </h3>

          <span>
            ${getDistanceLabel(parcours)}
            ·
            ${getDeniveleLabel(parcours)}
          </span>
        </div>

        <div class="parcours-map-image">
          <img
            src="${mapImage}"
            alt="Carte du parcours ${parcours.nom}"
            loading="lazy"
          >
        </div>
      </section>
    `;
  }

  /* ==================================================
     PROFIL ALTIMÉTRIQUE
  ================================================== */

  function createProfileSection(parcours) {
    if (!parcours.profil) {
      return "";
    }

    return `
      <section
        class="parcours-profile"
        aria-labelledby="${parcours.id}-profile-title"
      >
        <div class="parcours-profile-header">
          <h3 id="${parcours.id}-profile-title">
            Profil altimétrique
          </h3>

          <p>
            Visualisez la répartition du dénivelé sur
            l'ensemble du parcours.
          </p>
        </div>

        <div class="parcours-profile-image">
          <img
            src="${parcours.profil}"
            alt="Profil altimétrique du parcours ${parcours.nom}"
            loading="lazy"
          >
        </div>
      </section>
    `;
  }

  /* ==================================================
     RAVITAILLEMENTS
  ================================================== */

  function createServicesSection(parcours) {
    const ravitaillements = Array.isArray(parcours.ravitaillements)
      ? [...parcours.ravitaillements]
      : [];

    ravitaillements.sort(
      (first, second) => Number(first.km) - Number(second.km),
    );

    return `
      <section
        class="parcours-services"
        aria-labelledby="${parcours.id}-services-title"
      >
        <div class="parcours-services-header">
          <h3 id="${parcours.id}-services-title">
            Ravitaillements
          </h3>

          <p>
            Retrouvez les principaux points de service
            disponibles pendant le parcours.
          </p>
        </div>

        ${
          ravitaillements.length
            ? createRavitaillementsTimeline(parcours, ravitaillements)
            : createAutonomousMessage()
        }
      </section>
    `;
  }

  function createRavitaillementsTimeline(parcours, ravitaillements) {
    const timelinePoints = [
      {
        title: "Départ",
        distance: "Km 0",
        type: "start",
      },

      ...ravitaillements.map((ravitaillement) => ({
        title: ravitaillement.nom || "Ravitaillement",
        distance:
          ravitaillement.km !== undefined ? `Km ${ravitaillement.km}` : "",
        type: "ravitaillement",
      })),

      {
        title: "Arrivée",
        distance: getDistanceLabel(parcours),
        type: "finish",
      },
    ];

    return `
      <div
        class="parcours-timeline"
        aria-label="Position des ravitaillements"
      >
        ${timelinePoints
          .map(
            (point) => `
              <div
                class="parcours-timeline-point"
                data-point-type="${point.type}"
              >
                <span
                  class="parcours-timeline-marker"
                  aria-hidden="true"
                ></span>

                <span class="parcours-timeline-title">
                  ${point.title}
                </span>

                ${
                  point.distance
                    ? `
                      <span class="parcours-timeline-distance">
                        ${point.distance}
                      </span>
                    `
                    : ""
                }
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function createAutonomousMessage() {
    return `
      <div class="parcours-autonomous">
        <i
          class="bi bi-info-circle"
          aria-hidden="true"
        ></i>

        Aucun ravitaillement prévu, parcours autonome.
      </div>
    `;
  }

  /* ==================================================
     ÉTAT VIDE
  ================================================== */

  function showEmptyState() {
    categoriesContainer.innerHTML = "";
    navigationContainer.innerHTML = "";

    parcoursContainer.innerHTML = `
      <div class="parcours-empty">
        <i
          class="bi bi-signpost-split"
          aria-hidden="true"
        ></i>

        <p>
          Aucun parcours n'est actuellement disponible.
        </p>
      </div>
    `;
  }

  /* ==================================================
     DÉFILEMENT
  ================================================== */

  function scrollToParcours() {
    const selectorSection = document.querySelector(
      ".parcours-selector-section",
    );

    if (!selectorSection) {
      return;
    }

    const menuOffset = 30;
    const targetPosition =
      selectorSection.getBoundingClientRect().top + window.scrollY - menuOffset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }

  /* ==================================================
     CHANGEMENT MANUEL DE L'ANCRE
  ================================================== */

  window.addEventListener("hashchange", () => {
    const parcoursId = window.location.hash.replace("#", "");
    const parcours = getParcoursById(parcoursId);

    if (!parcours || parcours.id === activeParcoursId) {
      return;
    }

    selectParcours(parcours.id);
    scrollToParcours();
  });

  /* ==================================================
     LANCEMENT
  ================================================== */

  initializeParcours();
});
