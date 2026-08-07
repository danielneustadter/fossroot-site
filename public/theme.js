// Resolves the theme before first paint. Loaded as a blocking classic script
// from <head> so it stays CSP-compatible (script-src 'self', no inline).
(function () {
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var theme = stored === "dark" || stored === "light"
    ? stored
    : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  // One-shot override for QA and screenshots; never persisted.
  var q = new URLSearchParams(location.search).get("theme");
  if (q === "dark" || q === "light") theme = q;
  document.documentElement.dataset.theme = theme;
  // Entrance/reveal styles are gated on this class so a no-JS visitor
  // never gets content stuck at opacity 0.
  document.documentElement.classList.add("js");
})();
