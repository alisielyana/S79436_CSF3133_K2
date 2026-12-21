/* ==========================================================================
   FUTURETECH SOLUTIONS - INTERACTIVE JAVASCRIPT
   Handles: Service Modals, Category Filtering, Cost Estimator & Form Validation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  // 1. DYNAMIC SERVICE DETAILS MODAL
  // Used in Services.html

  const serviceModal = document.getElementById("serviceModal");

  if (serviceModal) {

    serviceModal.addEventListener("show.bs.modal", (event) => {

      const triggerBtn = event.relatedTarget;

      const serviceName = triggerBtn.getAttribute("data-service");
      const timeline = triggerBtn.getAttribute("data-timeline");
      const details = triggerBtn.getAttribute("data-details");

      document.getElementById("modalTitle").textContent = serviceName;
      document.getElementById("modalTimeline").textContent = timeline;
      document.getElementById("modalDetails").textContent = details;

      // Update Request Proposal Link
      const proposalBtn = document.getElementById("modalRequestBtn");

      proposalBtn.href =
        `Contact.html?service=${encodeURIComponent(serviceName)}`;

    });

  }


  // 2. INTERACTIVE SERVICE CATEGORY FILTER
  // Used in Services.html

  const filterButtons = document.querySelectorAll("[data-filter]");
  const serviceItems = document.querySelectorAll(".service-item");

  if (filterButtons.length > 0) {

    filterButtons.forEach((btn) => {

      btn.addEventListener("click", () => {

        // Remove active status from all buttons
        filterButtons.forEach((button) => {
          button.classList.remove("active-filter");
        });

        // Activate selected button
        btn.classList.add("active-filter");

        const category = btn.getAttribute("data-filter");

        // Filter service cards
        serviceItems.forEach((item) => {

          if (
            category === "all" ||
            item.getAttribute("data-category") === category
          ) {

            item.classList.remove("d-none");

          } else {

            item.classList.add("d-none");

          }

        });

      });

    });

  }


  // 3. INTERACTIVE PROJECT ESTIMATOR CALCULATOR
  // Used in Services.html

  const calcService = document.getElementById("calcService");
  const calcScale = document.getElementById("calcScale");
  const calcOutput = document.getElementById("calcOutput");

  function updateEstimate() {

    if (calcService && calcScale && calcOutput) {

      const baseRate = parseFloat(calcService.value);
      const multiplier = parseFloat(calcScale.value);

      const total = Math.round(baseRate * multiplier);

      calcOutput.textContent = `$${total.toLocaleString()}`;

    }

  }

  if (calcService && calcScale) {

    calcService.addEventListener("change", updateEstimate);
    calcScale.addEventListener("change", updateEstimate);

    // Display initial estimate
    updateEstimate();

  }


  // 4. AUTO-POPULATE SELECTED SERVICE IN CONTACT FORM
  // Used in Contact.html

  const serviceSelect = document.getElementById("serviceSelect");

  if (serviceSelect) {

    const params = new URLSearchParams(window.location.search);

    const chosenService = params.get("service");

    if (chosenService) {

      serviceSelect.value = chosenService;

    }

  }


  // 5. FORM VALIDATION & INQUIRY CONFIRMATION
  // Used in Contact.html

  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();
      event.stopPropagation();

      // Check form validity
      if (contactForm.checkValidity()) {

        const clientName = document
          .getElementById("fullName")
          .value.trim();

        const alertMsg = document.getElementById("alertClientName");

        // Display client's name
        if (alertMsg) {
          alertMsg.textContent = clientName;
        }

        // Display confirmation message
        if (formAlert) {

          formAlert.classList.remove("d-none");

          formAlert.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

        }

        // Reset form
        contactForm.reset();

        contactForm.classList.remove("was-validated");

      } else {

        // Display validation feedback
        contactForm.classList.add("was-validated");

      }

    });

  }

});