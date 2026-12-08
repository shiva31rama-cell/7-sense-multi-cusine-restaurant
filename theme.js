(() => {
  "use strict";

  const STORAGE_KEY = "7senses-theme";
  const THEMES = new Set(["standard", "dark", "saffron", "ocean"]);
  const THEME_META = {
    standard: "#203b2b",
    dark: "#111713",
    saffron: "#70451d",
    ocean: "#164f5c"
  };

  function readSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return THEMES.has(saved) ? saved : "standard";
    } catch {
      return "standard";
    }
  }

  function applyTheme(theme, persist = true) {
    const selected = THEMES.has(theme) ? theme : "standard";
    document.documentElement.dataset.theme = selected;

    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === selected));
    });

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", THEME_META[selected]);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, selected);
      } catch {
        // Theme still applies for this page when storage is unavailable.
      }
    }
    return selected;
  }

  document.addEventListener("click", (event) => {
    const choice = event.target.closest("[data-theme-choice]");
    if (!choice) return;
    applyTheme(choice.dataset.themeChoice);
    const picker = choice.closest(".theme-picker");
    if (picker) picker.open = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".theme-picker[open]").forEach((picker) => {
      picker.open = false;
      picker.querySelector("summary")?.focus();
    });
  });

  const initialTheme = applyTheme(readSavedTheme(), false);
  window.RestaurantTheme = {
    get: () => document.documentElement.dataset.theme || initialTheme,
    set: (theme) => applyTheme(theme)
  };
})();