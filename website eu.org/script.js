"use strict";

const intro = document.getElementById("intro");
const card = document.getElementById("card");

intro.addEventListener("click", () => {
  document.body.classList.add("entered");
  intro.classList.add("hidden");
  card.classList.add("shown");
  window.setTimeout(() => {
    card.querySelector("a").focus({ preventScroll: true });
  }, 900);
});
