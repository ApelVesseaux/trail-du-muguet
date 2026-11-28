document.addEventListener("DOMContentLoaded", generateSocial);

function generateSocial() {
  const container = document.getElementById("social-container");

  if (!container) return;

  container.innerHTML = `
    <div class="social-links-trail">

      <a
        href="${CONTACT.reseaux.facebook}"
        target="_blank"
        rel="noopener noreferrer">

        <i class="bi bi-facebook"></i>

      </a>

      <a
        href="${CONTACT.reseaux.instagram}"
        target="_blank"
        rel="noopener noreferrer">

        <i class="bi bi-instagram"></i>

      </a>

    </div>
  `;
}
