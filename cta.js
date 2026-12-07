/* ==========================================================================
   SoundArc ProBuds X1 — Non-navigating iFrame CTA Handler (Shared C1–C4)
   ========================================================================== */

(function () {
  "use strict";

  var feedbackEl = document.getElementById("cta-feedback");
  var buttons = document.querySelectorAll("[data-sim-cta]");

  if (feedbackEl && buttons.length > 0) {
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var actionLabel = btn.getAttribute("data-sim-cta");
        feedbackEl.textContent =
          actionLabel +
          " selected. Please scroll down and record your purchase decision in the survey questions below.";
        feedbackEl.classList.add("visible");
      });
    });
  }
})();
