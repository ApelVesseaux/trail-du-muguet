// ========================================
// CONTACT
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateContact();
});

function generateContact() {
  const container = document.getElementById("contact-container");

  if (!container) return;

  container.innerHTML = `
    <div class="map-info-card">

      <h2>${CONTACT.titre}</h2>

      <p>
        ${CONTACT.description}
      </p>
      <br>
      <p>
        <strong>E-mail :</strong><br>
        ${CONTACT.email}
      </p>
      <br>
      <p>
        <strong>Téléphone :</strong><br>
        ${CONTACT.telephone}
      </p>
      <br>
      <p>
        <strong>Adresse :</strong><br>
        ${CONTACT.adresse.nom}<br>
        ${CONTACT.adresse.rue}<br>
        ${CONTACT.adresse.codePostal}
        ${CONTACT.adresse.ville}
      </p>

      <a
        href="mailto:${CONTACT.email}"
        class="btn btn-trail">

        ${CONTACT.bouton}

      </a>

      <div class="social-links-trail">

  <a
    href="${CONTACT.reseaux.facebook}"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook">

    <i class="bi bi-facebook"></i>

  </a>

  <a
    href="${CONTACT.reseaux.instagram}"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram">

    <i class="bi bi-instagram"></i>

  </a>

</div>

    </div>
  `;
}
