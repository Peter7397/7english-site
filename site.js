(() => {
  const stored = localStorage.getItem("7e-lang");
  const preferZh =
    stored === "zh" ||
    (!stored &&
      typeof navigator !== "undefined" &&
      /^zh\b/i.test(navigator.language || ""));
  const initial = stored === "en" || stored === "zh" ? stored : preferZh ? "zh" : "en";

  function apply(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-lang-panel]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-panel") === lang);
    });
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === lang);
    });
    localStorage.setItem("7e-lang", lang);
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.getAttribute("data-set-lang")));
  });

  apply(initial);
})();
