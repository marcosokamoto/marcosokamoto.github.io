
/* =========================================
   GERENCIADOR DE TEMA
   Tema escuro / Tema claro
   ========================================= */

(() => {
    "use strict";

    const STORAGE_KEY = "marcos-portfolio-theme";

    const toggleButton = document.getElementById("theme-toggle");

    if (!toggleButton) {
        return;
    }

    const themeIcon = toggleButton.querySelector(".theme-icon");
    const themeLabel = toggleButton.querySelector(".theme-label");

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    const systemPreference = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    function getSavedTheme() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            // O site continua funcionando sem armazenamento.
        }
    }

    function getInitialTheme() {
        const savedTheme = getSavedTheme();

        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }

        return systemPreference.matches ? "dark" : "light";
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";

        document.documentElement.dataset.theme = theme;

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀" : "☾";
        }

        if (themeLabel) {
            themeLabel.textContent = isDark
                ? "Modo claro"
                : "Modo escuro";
        }

        toggleButton.setAttribute(
            "aria-label",
            isDark
                ? "Ativar tema claro"
                : "Ativar tema escuro"
        );

        toggleButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        if (themeColor) {
            themeColor.setAttribute(
                "content",
                isDark ? "#0b0d12" : "#f4f5f9"
            );
        }
    }

    let currentTheme = getInitialTheme();

    applyTheme(currentTheme);

    toggleButton.addEventListener("click", () => {

        currentTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(currentTheme);

        saveTheme(currentTheme);

    });

})();
