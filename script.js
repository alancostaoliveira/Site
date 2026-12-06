const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro",
  );
  themeToggle.setAttribute(
    "title",
    theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro",
  );
}

setTheme(root.dataset.theme || "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // The theme still works for this page view when storage is unavailable.
  }
});
