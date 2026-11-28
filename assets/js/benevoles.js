// benevoles.js

document.addEventListener("DOMContentLoaded", generateBenevoles);

function generateBenevoles() {
  const container = document.getElementById("benevoles-container");

  if (!container) return;

  const mailto =
    `mailto:${BENEVOLES.email}` +
    `?subject=${encodeURIComponent(BENEVOLES.sujet)}` +
    `&body=${encodeURIComponent(BENEVOLES.corps)}`;

  container.innerHTML = `
    <div class="volunteers-content">

      <span class="section-label">
        BÉNÉVOLES
      </span>

      <h2>
        ${BENEVOLES.titre}
      </h2>

      <p>
        ${BENEVOLES.description}
      </p>

      <a
        href="${mailto}"
        class="btn btn-trail btn-lg">

        ${BENEVOLES.bouton}

      </a>

    </div>
  `;
}
