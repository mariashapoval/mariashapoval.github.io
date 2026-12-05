(() => {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;

  try {
    choice = localStorage.getItem("portfolio-theme");
  } catch {
    choice = null;
  }

  function applyTheme() {
    const theme = choice ?? (preference.matches ? "dark" : "light");
    root.dataset.theme = theme;
    const button = document.querySelector("[data-theme-toggle]");

    if (button) {
      button.hidden = false;
      button.textContent = theme === "dark" ? "Светлая тема" : "Тёмная тема";
    }
  }

  applyTheme();
  preference.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    const button = document.querySelector("[data-theme-toggle]");
    button?.addEventListener("click", () => {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolio-theme", choice);
      } catch {
        // The current page still supports switching when storage is disabled.
      }
      applyTheme();
    });
  });
})();
