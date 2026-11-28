document.addEventListener("DOMContentLoaded", () => {
  generatePartnersCarousel();
});

function generatePartnersCarousel() {
  const container = document.getElementById("partners-container");

  if (!container || !PARTNERS.length) return;

  const logos = [...PARTNERS, ...PARTNERS];

  container.innerHTML = `
    <div class="partners-slider">

      <div class="partners-track">

        ${logos
          .map((logo) => {
            const premium = logo.startsWith("partner-premium");

            return `
              <img
                src="assets/img/partners/${logo}"
                alt="Partenaire"
                loading="lazy"
                class="${premium ? "partner-logo premium" : "partner-logo"}"
              >
            `;
          })
          .join("")}

      </div>

    </div>
  `;
}
