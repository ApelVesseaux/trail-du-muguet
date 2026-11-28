// ========================================
// RESULTATS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateResultats();
});

function generateResultats() {
  const container = document.getElementById("resultats-container");

  if (!container) return;

  const pdfs = Object.values(RESULTATS.pdfs);

  container.innerHTML = pdfs
    .map(
      (pdf) => `
        <section class="reglement-section">

          <div class="section-header text-center">

            <span class="section-label">
              ${pdf.label}
            </span>

            <h2>
              ${pdf.titre}
            </h2>

          </div>

          <div class="pdf-card pdf-card-landscape">

            <iframe
              src="${pdf.fichier}#view=FitH"
              loading="lazy">
            </iframe>

            <div class="pdf-actions">

              <a
                href="${pdf.fichier}"
                download
                class="btn btn-trail btn-lg">

                ${pdf.bouton}

              </a>

            </div>

          </div>

        </section>
      `,
    )
    .join("");
}
