const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
requestAnimationFrame(() => {
  revealItems.forEach((item) => item.classList.add("visible"));
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
    glow.style.opacity = "1";
  });

  document.documentElement.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}
