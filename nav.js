(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("navList");
  const navLinks = document.querySelectorAll(".nav-list a");

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-sticky", window.scrollY > 6);
  });

  navToggle?.addEventListener("click", () => {
    navList.classList.toggle("is-open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => navList.classList.remove("is-open"));
  });

  document.addEventListener("click", (event) => {
    if (!navList.classList.contains("is-open")) return;
    if (event.target === navToggle || navList.contains(event.target)) return;
    navList.classList.remove("is-open");
  });
})();
