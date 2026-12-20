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

  function initChecklists() {
    var boxes = Array.prototype.slice.call(
      document.querySelectorAll('.cs-check-item input[type="checkbox"]')
    );
    if (!boxes.length) return;
    var pageKey = "cs_checks_" + (window.location.pathname.split("/").pop() || "page");
    var saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(pageKey) || "{}");
    } catch (e) {
      saved = {};
    }

    function updateBar() {
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var pct = Math.round((done / boxes.length) * 100);
      var fill = document.getElementById("cs-progress-fill");
      var text = document.getElementById("cs-progress-text");
      if (fill) fill.style.width = pct + "%";
      if (text) text.textContent = done + " / " + boxes.length + " 項完成（" + pct + "%）";
    }

    boxes.forEach(function (box, idx) {
      var id = box.id || ("chk_" + idx);
      if (saved[id]) {
        box.checked = true;
        box.closest(".cs-check-item").classList.add("checked");
      }
      box.addEventListener("change", function () {
        saved[id] = box.checked;
        localStorage.setItem(pageKey, JSON.stringify(saved));
        box.closest(".cs-check-item").classList.toggle("checked", box.checked);
        updateBar();
      });
    });
    updateBar();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var saved = localStorage.getItem("theme") || "light";
    applyTheme(saved);
    initChecklists();
    if (typeof window.initCaseCalc === "function") {
      window.initCaseCalc();
    }
  });
})();
