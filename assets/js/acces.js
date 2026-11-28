// ========================================
// ACCÈS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateAcces();
});

function generateAcces() {
  const container = document.getElementById("acces-container");

  if (!container) return;

  container.innerHTML = `

    <div class="map-info-card">

      <h3>🚗 ${ACCES.titre}</h3>

      ${ACCES.informations.map((info) => `<p>${info}</p>`).join("")}

    </div>

    <div class="map-info-card">

      <div class="row align-items-center">

        <div class="col-lg-8">

          <h3>${ACCES.depart.titre}</h3>

          <p>

            ${ACCES.depart.lieu}<br>

            ${ACCES.depart.ville}

          </p>

        </div>

        <div class="col-lg-4 text-lg-end">

          <a
            href="${ACCES.depart.gps}"
            target="_blank"
            class="btn btn-trail">

            ${ACCES.depart.bouton}

          </a>

        </div>

      </div>

    </div>
  `;
}

document.getElementById("acces-label").textContent = ACCES.section.label;

document.getElementById("acces-title").textContent = ACCES.section.titre;

document.getElementById("acces-description").textContent =
  ACCES.section.description;
