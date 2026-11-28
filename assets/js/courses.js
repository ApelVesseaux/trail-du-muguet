// ========================================
// TRAIL DU MUGUET
// Génération automatique de la page courses
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateAdultes();
  generateJeunes();
  generateEnfants();
  generateRandonnees();
});

// ========================================
// COURSES ADULTES
// ========================================

function generateAdultes() {
  const container = document.getElementById("adultes-container");

  if (!container) return;

  let cards = "";

  TRAIL_DATA.adultes.forEach((course) => {
    cards += `
        <div class="col-lg-4 col-md-6">

            <div class="course-card">

                <img
                    src="${course.image}"
                    alt="${course.nom}">

                <div class="course-body">

                    <span class="badge ${course.badgeClass}">
                        ${course.badge}
                    </span>

                    <h3>${course.nom}</h3>

                    <div class="course-meta">

                        <span>${course.distanceLabel}</span>
                        <span>${course.deniveleLabel}</span>
                        <span>${course.temps}</span>

                    </div>

                    <ul class="course-data">

                        <li>${course.description}</li>
                        <li>${course.ravitos} ravitaillement(s)</li>

                    </ul>

                    <a
                    href="parcours.html#${course.id}"
                    class="btn btn-trail">

                    Voir le parcours

                    </a>

                </div>

            </div>

        </div>
        `;
  });

  container.innerHTML = `
    <section class="courses-category">

        <div class="container">

            <div class="section-header">

                <span class="section-label">
                    COURSES ADULTES
                </span>

                <h2>
                    Les épreuves trail
                </h2>

            </div>

            <div class="row g-4">

                ${cards}

            </div>

        </div>

    </section>
    `;
}

// ========================================
// COURSES JEUNES
// ========================================
function generateJeunes() {
  const container = document.getElementById("jeunes-container");

  if (!container) return;

  let cards = "";

  TRAIL_DATA.jeunes.forEach((course) => {
    cards += `
      <div class="col-lg-4 col-md-6">
        <div class="course-card">
          <img
            src="${course.image}"
            alt="${course.nom}"
          >

          <div class="course-body">
            <span class="badge ${course.badgeClass}">
              ${course.badge}
            </span>

            <h3>${course.nom}</h3>

            <div class="course-meta">
              <span>${course.distanceLabel}</span>
              <span>${course.deniveleLabel}</span>
              <span>${course.temps}</span>
            </div>

            <ul class="course-data">
              <li>${course.description}</li>
              <li>${course.ravitos} ravitaillement(s)</li>
            </ul>

            <a
              href="parcours.html#${course.id}"
              class="btn btn-trail"
            >
              Voir le parcours
            </a>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="youth-section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">
            COURSES JEUNES
          </span>

          <h2>
            Les parcours jeunes
          </h2>
        </div>

        <div class="row g-4">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

// ========================================
// COURSES ENFANTS
// ========================================

function generateEnfants() {
  const container = document.getElementById("enfants-container");

  if (!container) return;

  let cards = "";

  TRAIL_DATA.enfants.forEach((course) => {
    cards += `
        <div class="col-lg-3 col-md-6">

            <div class="course-card">

                <img
                    src="${course.image}"
                    alt="${course.nom}">

                <div class="course-body text-center">

                    <h3>${course.distance}</h3>

                    <p>${course.nom}</p>

                </div>

            </div>

        </div>
        `;
  });

  container.innerHTML = `
    <section class="children-section">

        <div class="container">

            <div class="section-header">

                <span class="section-label">
                    COURSES ENFANTS
                </span>

                <h2>
                    Les futurs trailers
                </h2>

            </div>

            <div class="row g-4">

                ${cards}

            </div>

        </div>

    </section>
    `;
}

// ========================================
// RANDONNEES
// ========================================

function generateRandonnees() {
  const container = document.getElementById("randonnees-container");

  if (!container) return;

  let cards = "";

  TRAIL_DATA.randonnees.forEach((rando) => {
    cards += `
        <div class="col-lg-6">

            <div class="course-card hiking-card">

                <img
                    src="${rando.image}"
                    alt="${rando.nom}">

                <div class="course-body">

                    <span class="badge ${rando.badgeClass}">
                        ${rando.badge}
                    </span>

                    <h3>${rando.nom}</h3>

                    <div class="course-meta">
                        <span>${rando.distance}</span>
                        <span>${rando.deniveleLabel}</span>
                        <span>${rando.temps}</span>
                    </div>

                    

                    
                    <p>${rando.description}</p>
                        
                    
                    <a
                        href="parcours.html#${rando.id}"
                        class="btn btn-trail"
                    >
                        Voir le parcours
                    </a>

                </div>

                

            </div>

        </div>
    `;
  });

  container.innerHTML = `
    <section class="hiking-section">

        <div class="container">

            <div class="section-header">

                <span class="section-label">
                    RANDONNÉES
                </span>

                <h2>
                    Découvrir Vesseaux autrement
                </h2>

            </div>

            <div class="row g-4">

                ${cards}

            </div>

        </div>

    </section>
    `;
}
