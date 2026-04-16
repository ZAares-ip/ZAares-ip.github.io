(() => {
  const cards = document.querySelectorAll(".personality-card");
  cards.forEach((card) => {
    card.tabIndex = 0;
    card.addEventListener("focus", () => card.classList.add("is-focused"));
    card.addEventListener("blur", () => card.classList.remove("is-focused"));
  });
})();
