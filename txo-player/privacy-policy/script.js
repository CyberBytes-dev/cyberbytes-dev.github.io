const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");
const themeColor = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem("txoplayer-policy-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  if (theme) {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }

  const isDark = theme
    ? theme === "dark"
    : systemPrefersDark.matches;

  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeLabel.textContent = `${isDark ? "Light" : "Dark"} mode`;
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeColor.setAttribute("content", isDark ? "#11111b" : "#f5f6f8");
}

applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : null);

themeToggle.addEventListener("click", () => {
  const currentIsDark = document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === "dark"
    : systemPrefersDark.matches;
  const nextTheme = currentIsDark ? "light" : "dark";
  localStorage.setItem("txoplayer-policy-theme", nextTheme);
  applyTheme(nextTheme);
});

systemPrefersDark.addEventListener("change", () => {
  if (!localStorage.getItem("txoplayer-policy-theme")) {
    applyTheme(null);
  }
});
