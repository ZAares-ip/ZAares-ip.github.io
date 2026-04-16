(() => {
  const year = document.getElementById("yearNow");
  const topBtn = document.getElementById("backToTopBtn");
  if (year) year.textContent = String(new Date().getFullYear());
  topBtn?.addEventListener("click", () => {
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  });
})();
