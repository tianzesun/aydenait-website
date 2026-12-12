// Sets the theme before the page paints, so there is no flash of the wrong theme.
// A saved choice (the navbar's Day/Night switch) wins; otherwise the OS setting, followed live.
// Loaded as a file, not inline, because the Content-Security-Policy allows scripts from this origin only.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked: follow the OS */ }
  // The browser UI colour (theme-color) follows the theme in use, including a saved choice that differs from the OS
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute("content", theme === "dark" ? "#070B10" : "#F0F2F4");
  }
  apply(saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light");
  function follow(e) {
    var current = null;
    try { current = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (current !== "light" && current !== "dark") apply(e.matches ? "dark" : "light");
  }
  // Safari 13 and older only have addListener
  if (media.addEventListener) media.addEventListener("change", follow);
  else if (media.addListener) media.addListener(follow);
})();
