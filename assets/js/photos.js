// ========================================
// PHOTOS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generatePhotos();
});

function generatePhotos() {
  const container = document.getElementById("photos-container");

  if (!container) return;

  container.innerHTML = PHOTOS.editions
    .map(
      (edition) => `
        <div class="map-info-card">

          <h2>${edition.titre}</h2>

          ${edition.albums
            .map(
              (album) => `
                <div class="photo-link">

                  <h4>
                    Photos ${album.auteur}
                  </h4>

                  <a
                    href="${album.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-trail">

                    Voir l'album

                  </a>

                </div>
              `,
            )
            .join("")}

        </div>
      `,
    )
    .join("");
}
