document.addEventListener("DOMContentLoaded", generateProgramme);

function generateProgramme() {
  const container = document.getElementById("programme-container");

  if (!container) return;

  container.innerHTML = `

    <div class="programme-timeline">

      ${PROGRAMME.map(
        (item) => `

        <div class="programme-item">

          <div class="programme-time">
            ${item.heure}
          </div>

          <div class="programme-card">

            <h3>
              ${item.titre}
            </h3>

            <p>
              ${item.description}
            </p>

          </div>

        </div>

      `,
      ).join("")}

    </div>

  `;
}
