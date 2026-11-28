document.addEventListener("DOMContentLoaded", () => {
  const mapContainer = document.getElementById("trail-map");

  if (!mapContainer) return;

  // ==================================================
  // INITIALISATION CARTE
  // ==================================================

  const map = L.map("trail-map").setView(
    [ACCES.depart.lat, ACCES.depart.lng],
    16,
  );

  setTimeout(() => {
    map.invalidateSize();
  }, 100);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  // ==================================================
  // DÉPART
  // ==================================================

  const startIcon = L.divIcon({
    html: "🏁",
    className: "custom-marker",
    iconSize: [40, 40],
  });

  const startMarker = L.marker([ACCES.depart.lat, ACCES.depart.lng], {
    icon: startIcon,
  })
    .addTo(map)
    .bindPopup("<strong>🏁 Départ</strong><br>Espace Séraphin Gimbert");

  // ==================================================
  // PARKINGS
  // ==================================================

  const parkings = ACCES.parkings;

  // ==================================================
  // CARTES PARKINGS
  // ==================================================

  const parkingGrid = document.getElementById("parking-container");

  if (parkingGrid) {
    parkingGrid.innerHTML = `
      <div class="parking-grid">
        ${parkings
          .map(
            (parking) => `
              <div class="parking-card">
                <div class="parking-info">
                  <h4>${parking.nom}</h4>
                  <p>
                    ${parking.distance || "-"} du départ
                  </p>
                </div>

                <a
                  href="https://maps.google.com/?q=${parking.lat},${parking.lng}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-trail btn-sm"
                >
                  Itinéraire GPS
                </a>
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  // ==================================================
  // MARQUEURS PARKINGS
  // ==================================================

  const parkingIcon = L.divIcon({
    html: "🅿️",
    className: "custom-marker",
    iconSize: [40, 40],
  });

  const parkingMarkers = [];

  parkings.forEach((parking) => {
    const marker = L.marker([parking.lat, parking.lng], {
      icon: parkingIcon,
    })
      .addTo(map)
      .bindPopup(
        `
        <strong>${parking.nom}</strong>
        <br>
        ${parking.distance} du départ
      `,
      );

    parkingMarkers.push(marker);
  });

  // ==================================================
  // ZOOM AUTOMATIQUE
  // ==================================================

  const group = L.featureGroup([startMarker, ...parkingMarkers]);

  map.fitBounds(group.getBounds(), {
    padding: [60, 60],
  });
});
