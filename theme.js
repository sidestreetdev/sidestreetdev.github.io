// Load this file in the head without defer or async. It must set data-theme before the first paint.
(() => {
  const STORAGE_KEY = "side-street-theme";
  const LIGHT = "light";
  const DARK = "dark";
  const root = document.documentElement;
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // Browsers throw an error on any localStorage access when the user blocks site data.
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === LIGHT || saved === DARK ? saved : null;
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The choice still applies until the page closes.
    }
  }

  function getCurrentTheme() {
    return root.dataset.theme ?? (systemDarkQuery.matches ? DARK : LIGHT);
  }

  function getOppositeTheme() {
    return getCurrentTheme() === DARK ? LIGHT : DARK;
  }

  // With no saved choice, data-theme stays unset and the CSS follows the system setting.
  const savedTheme = getSavedTheme();
  if (savedTheme) root.dataset.theme = savedTheme;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");

    function updateToggleLabel() {
      toggle.setAttribute("aria-label", `Switch to ${getOppositeTheme()} mode`);
    }

    toggle.addEventListener("click", () => {
      const theme = getOppositeTheme();
      root.dataset.theme = theme;
      saveTheme(theme);
      updateToggleLabel();
    });
    systemDarkQuery.addEventListener("change", updateToggleLabel);

    updateToggleLabel();
    toggle.hidden = false;
  });
})();
