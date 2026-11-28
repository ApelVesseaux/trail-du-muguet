// ========================================
// INSCRIPTIONS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateInformations();
  generateTarifs();
  generateDocuments();
  generateConditions();
  generatePDFs();
});

// ========================================
// INFORMATIONS IMPORTANTES
// ========================================

function generateInformations() {
  const container = document.getElementById("inscriptions-info");

  if (!container) return;

  container.innerHTML = `
    <div class="map-info-card">

        <h3>${INSCRIPTIONS.titres.informations}</h3>

        ${INSCRIPTIONS.informationsImportantes
          .map((item) => `<p>${item}</p>`)
          .join("")}

        <p>
            ${INSCRIPTIONS.textes.ouverture}
            <strong>${INSCRIPTIONS.dateOuverture}</strong>
            ${INSCRIPTIONS.textes.cloture}
            <strong>${INSCRIPTIONS.dateCloture}</strong>
        </p>

      <a
        href="${INSCRIPTIONS.sportsNConnect}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-trail">

        ${INSCRIPTIONS.libelles.boutonInscription}

      </a>

    </div>
  `;
}

// ========================================
// TARIFS
// ========================================

function generateTarifs() {
  const container = document.getElementById("tarifs-container");

  if (!container) return;

  container.innerHTML = `

    <div class="section-header">

        <span class="section-label">
        ${INSCRIPTIONS.titres.tarifsLabel}
        </span>

        <h2>
        ${INSCRIPTIONS.titres.tarifs}
        </h2>

    </div>

    <div class="table-responsive">

      <table class="table table-dark table-striped align-middle">

        <thead>
          <tr>
            <th>${INSCRIPTIONS.tableaux.tarifs.parcours}</th>
            <th>${INSCRIPTIONS.periodesTarifs.avant}</th>
            <th>${INSCRIPTIONS.periodesTarifs.normal}</th>
            <th>${INSCRIPTIONS.periodesTarifs.surPlace}</th>
          </tr>
        </thead>

        <tbody>

          ${INSCRIPTIONS.tarifs
            .map(
              (item) => `
                <tr>
                  <td>${item.parcours}</td>
                  <td>${item.avant} €</td>
                  <td>${item.normal} €</td>
                  <td>${item.surPlace} €</td>
                </tr>
              `,
            )
            .join("")}

          <tr>
            <td>${INSCRIPTIONS.randonnee.nom}</td>

            <td colspan="3">

              ${INSCRIPTIONS.randonnee.prix} €

              ${
                INSCRIPTIONS.randonnee.gratuitMoinsDe11Ans
                  ? `(${INSCRIPTIONS.libelles.gratuitMoinsDe11Ans})`
                  : ""
              }

              <br>

              ${
                INSCRIPTIONS.randonnee.inscriptionSurPlaceUniquement
                  ? INSCRIPTIONS.libelles.inscriptionSurPlace
                  : ""
              }

            </td>

          </tr>

        </tbody>

      </table>

    </div>
  `;
}

// ========================================
// DOCUMENTS
// ========================================

function generateDocuments() {
  const container = document.getElementById("documents-container");

  if (!container) return;

  container.innerHTML = `
    <div class="section-header">

        <span class="section-label">
        ${INSCRIPTIONS.titres.documentsLabel}
        </span>

        <h2>
        ${INSCRIPTIONS.titres.documents}
        </h2>

    </div>
    <div class="table-responsive">

      <table class="table table-dark table-striped align-middle">

        <thead>
          <tr>
            <th>${INSCRIPTIONS.tableaux.documents.parcours}</th>
            <th>${INSCRIPTIONS.tableaux.documents.pps}</th>
            <th>${INSCRIPTIONS.tableaux.documents.parentale}</th>
            <th>${INSCRIPTIONS.tableaux.documents.cadet}</th>
          </tr>
        </thead>

        <tbody>

          ${INSCRIPTIONS.documents
            .map(
              (item) => `
                <tr>

                    <td>${item.parcours}</td>

                    <td>${
                      item.pps
                        ? INSCRIPTIONS.symboles.valide
                        : INSCRIPTIONS.symboles.invalide
                    }</td>

                    <td>${
                      item.parentale
                        ? INSCRIPTIONS.symboles.valide
                        : INSCRIPTIONS.symboles.invalide
                    }</td>

                    <td>${
                      item.cadet
                        ? INSCRIPTIONS.symboles.valide
                        : INSCRIPTIONS.symboles.invalide
                    }</td>

                </tr>
              `,
            )
            .join("")}

        </tbody>

      </table>

    </div>
  `;
}

// ========================================
// CONDITIONS
// ========================================

function generateConditions() {
  const container = document.getElementById("conditions-container");

  if (!container) return;

  container.innerHTML = `

    <div class="map-info-card">

      <h3>${INSCRIPTIONS.majeurs.titre}</h3>

      <p>
        ${INSCRIPTIONS.majeurs.description}
      </p>

      <ul>

        ${INSCRIPTIONS.majeurs.licences
          .map((licence) => `<li>${licence}</li>`)
          .join("")}

      </ul>

      <a
        href="${INSCRIPTIONS.ppsUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-trail">

        ${INSCRIPTIONS.libelles.boutonPPS}

      </a>

    </div>

    <div class="map-info-card">

      <h3>${INSCRIPTIONS.cadets.titre}</h3>

      <ul>

        ${INSCRIPTIONS.cadets.options
          .map((option) => `<li>${option}</li>`)
          .join("")}

      </ul>

    </div>

    <div class="map-info-card">

        <h3>${INSCRIPTIONS.jeunes.titre}</h3>

        <p>
            ${INSCRIPTIONS.jeunes.description}
        </p>

        <ul>

        ${INSCRIPTIONS.jeunes.categories
          .map((categorie) => `<li>${categorie}</li>`)
          .join("")}

        </ul>

        <p>
            ${INSCRIPTIONS.jeunes.autorisation}
        </p>  

        <p>
            ${INSCRIPTIONS.textes.randonnee}
            <strong>${INSCRIPTIONS.dateCourse}</strong>
        </p>

    </div>

    <div class="map-info-card">

        <h3>${INSCRIPTIONS.courrier.titre}</h3>

        <p>
            ${INSCRIPTIONS.courrier.texteDateLimite}
            <strong>${INSCRIPTIONS.dateLimiteCourrier}</strong>
        </p>

        <p>

        ${INSCRIPTIONS.courrier.organisme}<br>

        ${INSCRIPTIONS.courrier.rue}<br>

        ${INSCRIPTIONS.courrier.codePostal}
        ${INSCRIPTIONS.courrier.ville}

        </p>

        <p>
        ${INSCRIPTIONS.courrier.paiement}
        </p>

        <p>
        ${INSCRIPTIONS.courrier.telephone}
        </p>

    </div>
  `;
}

// ========================================
// PDFS
// ========================================

function generatePDFs() {
  const container = document.getElementById("pdf-container");

  if (!container) return;

  const pdfs = Object.values(INSCRIPTIONS.pdfs);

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

                ${pdf.bouton}

              </a>

            </div>

          </div>

        </section>
      `,
    )
    .join("");
}
