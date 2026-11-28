// ========================================
// LISTE DES INSCRITS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateInscrits();
});

function generateInscrits() {
  const container = document.getElementById("inscrits-container");

  if (!container) return;

  container.innerHTML = `
    <div class="map-info-card">

      <h2>${INSCRITS.titre}</h2>

      <p>
        ${INSCRITS.description}
      </p>

      ${INSCRITS.informations.map((info) => `<p>${info}</p>`).join("")}

      

        <a
          href="${INSCRITS.url}"
          target="${INSCRITS.cible}"
          rel="noopener noreferrer"
          class="btn btn-trail btn-lg">

          ${INSCRITS.bouton}

        </a>

      

    </div>
  `;
}
