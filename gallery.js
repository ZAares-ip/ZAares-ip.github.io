(() => {
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((item) => {
    item.addEventListener("mouseenter", () => item.classList.add("is-hovered"));
    item.addEventListener("mouseleave", () => item.classList.remove("is-hovered"));
    item.addEventListener("focus", () => item.classList.add("is-hovered"));
    item.addEventListener("blur", () => item.classList.remove("is-hovered"));
  });
})();
