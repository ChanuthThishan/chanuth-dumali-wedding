
import { saveRSVP } from "./firebase.js";

/* Wedding countdown */
const weddingDate = new Date("May 13, 2027 08:30:00").getTime();
const timer = document.getElementById("timer");

function updateCountdown() {
  if (!timer) return;
  const distance = weddingDate - Date.now();

  if (distance <= 0) {
    timer.innerHTML = '<p class="body-copy">Today is the special day! ❤️</p>';
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  timer.innerHTML = `
    <div class="time-box"><strong>${days}</strong><span>Days</span></div>
    <div class="time-box"><strong>${hours}</strong><span>Hours</span></div>
    <div class="time-box"><strong>${minutes}</strong><span>Minutes</span></div>
    <div class="time-box"><strong>${seconds}</strong><span>Seconds</span></div>
  `;
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* RSVP submission */
const form = document.getElementById("rsvpForm");
const successMessage = document.getElementById("successMessage");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const data = {
      name: document.getElementById("name").value.trim(),
      attendance: document.getElementById("attendance").value,
      guestCount: document.getElementById("guestCount").value,
      message: document.getElementById("message").value.trim(),
      createdAt: new Date().toISOString()
    };

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";
    }
    if (successMessage) successMessage.textContent = "";

    try {
      const result = await saveRSVP(data);
      if (result) {
        if (successMessage) {
          successMessage.textContent =
            "Thank you! Your RSVP has been received. We look forward to celebrating with you. ❤️";
        }
        form.reset();
      } else if (successMessage) {
        successMessage.textContent = "Something went wrong. Please try again.";
      }
    } catch (error) {
      console.error("RSVP submission failed:", error);
      if (successMessage) successMessage.textContent =
        "Unable to submit your RSVP right now. Please try again.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Submit RSVP ♥";
      }
    }
  });
}

/* Hide loading screen */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    window.setTimeout(() => loader.classList.add("hidden"), 900);
    window.setTimeout(() => loader.remove(), 1700);
  }
});
