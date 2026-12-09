document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById("tab-" + btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  const sectionSelect = document.getElementById("sectionSelect");
  const statusSelect = document.getElementById("statusSelect");
  const transportCheck = document.getElementById("transportCheck");
  const totalFeeEl = document.getElementById("totalFee");

  function updateFeeDisplay() {
    if (!sectionSelect || !statusSelect || !transportCheck || !totalFeeEl) return;
    const cfg = window.HJS_FEES_CONFIG || { published: false };
    if (!cfg.published) {
      totalFeeEl.textContent = "Available on Request";
      return;
    }
    const base = cfg.tuition[sectionSelect.value] || 0;
    const boarding = statusSelect.value === "boarding" ? (cfg.boardingAddon || 0) : 0;
    const transport = transportCheck.checked ? (cfg.transportAddon || 0) : 0;
    const total = base + boarding + transport;
    totalFeeEl.textContent = `${cfg.currency} ${total.toLocaleString("en-UG")}`;
  }

  [sectionSelect, statusSelect, transportCheck].forEach((el) => {
    if (el) el.addEventListener("change", updateFeeDisplay);
  });
  updateFeeDisplay();

  const admissionForm = document.getElementById("admissionForm");
  const feedbackEl = document.getElementById("formFeedback");
  if (admissionForm) {
    admissionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const parent = document.getElementById("parentName").value.trim();
      const phone = document.getElementById("parentPhone").value.trim();
      const child = document.getElementById("childName").value.trim();
      const cls = document.getElementById("entryClass").value;
      const notes = document.getElementById("notes").value.trim();

      const msg = encodeURIComponent(
        `Hello Hilton Junior School (HJS) Jinja, I am ${parent} (${phone}). I would like to inquire about admission for ${child} into ${cls}. ${notes ? "Notes: " + notes : ""}`
      );
      const waUrl = `https://wa.me{msg}`;

      if (feedbackEl) {
        feedbackEl.innerHTML = `Thank you, ${parent}! Opening WhatsApp to connect directly with HJS Jinja Admissions (+256 780 545167)...`;
      }
      window.open(waUrl, "_blank", "noopener");
    });
  }
});
