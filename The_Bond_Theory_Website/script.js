"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const buyButton = document.querySelector(".buy-button");

  if (!buyButton) return;

  buyButton.addEventListener("click", () => {
    buyButton.setAttribute("aria-busy", "true");
  });
});
