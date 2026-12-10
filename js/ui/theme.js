/** Light/dark theme toggle. The initial theme is set by an inline script in index.html to avoid a flash. */
const STORAGE_KEY = "theme";

export function initTheme() {
  const root = document.documentElement;
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    const sync = () => button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    sync();
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEY, root.dataset.theme);
      } catch {
        /* storage unavailable (private mode) — theme still switches for this visit */
      }
      sync();
    });
  });
}
