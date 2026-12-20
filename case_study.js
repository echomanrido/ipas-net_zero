(function () {
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    var btn = document.getElementById("cs-theme-btn");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️ 淺色" : "🌙 深色";
    }
  }

  window.toggleCaseTheme = function () {
    var cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  };

  document.addEventListener("DOMContentLoaded", function () {
    var saved = localStorage.getItem("theme") || "light";
    applyTheme(saved);
    if (typeof window.initCaseCalc === "function") {
      window.initCaseCalc();
    }
  });
})();
