(() => {
  const toggles = document.querySelectorAll(".activity-toggle");
  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const card = toggle.closest(".activity-card");
      const detail = card?.querySelector(".activity-detail");
      if (!detail) return;
      const opening = detail.hasAttribute("hidden");
      detail.toggleAttribute("hidden");
      toggle.textContent = opening ? "收合" : "展開";
    });
  });
})();
