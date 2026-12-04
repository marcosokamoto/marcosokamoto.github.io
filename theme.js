
/* =========================================
GERENCIADOR DE TEMA
Tema escuro / Tema claro
Identidade visual DEVLAB
========================================= */

(() => {
    "use strict";

    const toggleButton = document.getElementById("theme-toggle");

    if (!toggleButton) {
        return;
    }

    const themeIcon = toggleButton.querySelector(".theme-icon");

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    const systemPreference = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    let currentTheme = systemPreference.matches ? "dark" : "light";
    let manualSelection = false;

    function applyTheme(theme) {
        const isDark = theme === "dark";

        document.documentElement.dataset.theme = theme;

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀" : "☾";
        }

        const label = isDark
            ? "Ativar tema claro"
            : "Ativar tema escuro";

        toggleButton.setAttribute("aria-label", label);
        toggleButton.setAttribute("title", label);
        toggleButton.setAttribute("aria-pressed", String(isDark));

        if (themeColor) {
            themeColor.setAttribute(
                "content",
                isDark ? "#0b1014" : "#f5f7f8"
            );
        }
    }

    applyTheme(currentTheme);

    toggleButton.addEventListener("click", () => {
        manualSelection = true;

        currentTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(currentTheme);
    });

    systemPreference.addEventListener("change", (event) => {
        if (manualSelection) {
            return;
        }

        currentTheme = event.matches ? "dark" : "light";

        applyTheme(currentTheme);
    });

})();
