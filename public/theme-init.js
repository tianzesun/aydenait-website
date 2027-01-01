// Sets the theme before the page paints, so there is no flash of the wrong theme.
// A saved choice (the navbar's theme toggle, on this site or heymarkham.aydenait.com) wins; otherwise the OS setting, followed live.
// Loaded as a file, not inline, because the Content-Security-Policy allows scripts from this origin only.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  // A saved choice: the `theme` cookie, shared with heymarkham.aydenait.com (src/lib/theme.ts), else localStorage
  function savedTheme() {
    var m = document.cookie.match(/(?:^|; )theme=(light|dark)(?:;|$)/);
    if (m) return m[1];
    try { return localStorage.getItem("theme"); } catch (e) { return null; /* storage blocked: follow the OS */ }
  }
  var saved = savedTheme();
  // The browser UI colour (theme-color) follows the theme in use, including a saved choice that differs from the OS
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute("content", theme === "dark" ? "#08090B" : "#FAFAFA");
  }
  apply(saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light");
  function follow(e) {
    var current = savedTheme();
    if (current !== "light" && current !== "dark") apply(e.matches ? "dark" : "light");
  }
  // Safari 13 and older only have addListener
  if (media.addEventListener) media.addEventListener("change", follow);
  else if (media.addListener) media.addListener(follow);
})();
