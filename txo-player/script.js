const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const gallery = document.querySelector(".gallery-track");
const cards = [...gallery.querySelectorAll(".screenshot-card")];
const dots = document.querySelector(".gallery-dots");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

cards.forEach((card, index) => {
  const dot = document.createElement("button");
  dot.className = "gallery-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Show screenshot ${index + 1}`);
  dot.setAttribute("aria-current", String(index === 0));
  dot.addEventListener("click", () => {
    card.scrollIntoView({
      behavior: reducedMotion.matches ? "instant" : "smooth",
      block: "nearest",
      inline: "start",
    });
  });
  dots.append(dot);
});

const galleryDots = [...dots.querySelectorAll(".gallery-dot")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeIndex = cards.indexOf(entry.target);
      galleryDots.forEach((dot, index) => {
        dot.setAttribute("aria-current", String(index === activeIndex));
      });
    });
  },
  { root: gallery, threshold: 0.6 },
);

cards.forEach((card) => observer.observe(card));

document.querySelectorAll(".gallery-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const direction = Number(button.dataset.direction);
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = Number.parseFloat(window.getComputedStyle(gallery).columnGap);
    gallery.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  });
});
