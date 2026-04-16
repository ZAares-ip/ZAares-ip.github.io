(() => {
  const hero = document.querySelector(".hero");
  const ctas = document.querySelectorAll(".hero-actions a");

  ctas.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const targetId = btn.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  hero?.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 6;
    const y = (event.clientY / window.innerHeight - 0.5) * 6;
    hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
  });
})();
