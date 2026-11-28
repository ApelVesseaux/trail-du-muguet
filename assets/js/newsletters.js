// ========================================
// NEWSLETTERS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateNewsletters();
});

function generateNewsletters() {
  const container = document.getElementById("newsletters-container");

  if (!container) return;

  container.innerHTML = NEWSLETTERS.pdfs
    .map(
      (pdf) => `
        <section class="reglement-section">

          <div class="section-header text-center">

            <span class="section-label">
              NEWSLETTER
            </span>

            <h2>
              ${pdf.titre}
            </h2>

          </div>

          <div class="pdf-card">

            <iframe
              src="${pdf.fichier}#view=FitH"
              loading="lazy">
            </iframe>

            <div class="pdf-actions">

              <a
                href="${pdf.fichier}"
                download
                class="btn btn-trail btn-lg">

                Télécharger

              </a>

            </div>

          </div>

        </section>
      `,
    )
    .join("");
}
