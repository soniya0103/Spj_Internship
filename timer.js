/* ==========================================================================
   SoundArc ProBuds X1 — Simulated Countdown Timer (Conditions 2 & 4 only)
   ========================================================================== */

(function () {
  "use strict";

  var timerEl = document.getElementById("countdown-timer");
  if (!timerEl) return;

  var remainingSeconds = 9 * 60 + 59; // 09:59

  function formatTime(totalSecs) {
    var mins = Math.floor(totalSecs / 60);
    var secs = totalSecs % 60;
    var mm = mins < 10 ? "0" + mins : String(mins);
    var ss = secs < 10 ? "0" + secs : String(secs);
    return mm + ":" + ss;
  }

  timerEl.textContent = formatTime(remainingSeconds);

  var intervalId = window.setInterval(function () {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      timerEl.textContent = formatTime(remainingSeconds);
    } else {
      window.clearInterval(intervalId);
    }
  }, 1000);
})();
