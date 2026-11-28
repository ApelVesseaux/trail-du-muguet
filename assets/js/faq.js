// ========================================
// FAQ
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  generateFAQ();
});

function generateFAQ() {
  const container = document.getElementById("faqAccordion");

  if (!container) return;

  container.innerHTML = FAQ.map(
    (item, index) => `
      <div class="accordion-item">

        <h2 class="accordion-header">

          <button
            class="accordion-button ${index === 0 ? "" : "collapsed"}"
            data-bs-toggle="collapse"
            data-bs-target="#faq-${index}">

            ${item.question}

          </button>

        </h2>

        <div
          id="faq-${index}"
          class="accordion-collapse collapse ${index === 0 ? "show" : ""}"
          data-bs-parent="#faqAccordion">

          <div class="accordion-body">

            ${item.reponse}

          </div>

        </div>

      </div>
    `,
  ).join("");
}
