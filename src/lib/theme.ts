// The visitor's Day/Night choice, shared with heymarkham.aydenait.com: a `theme` cookie on the aydenait.com domain
// (both sites read it), with localStorage as the fallback where cookies are blocked. public/theme-init.js reads it
// before paint; HeyMarkham-website has the same pair, so keep the cookie's name, values and attributes in step.
export type Theme = "light" | "dark";

const YEAR = 60 * 60 * 24 * 365;

export function saveTheme(theme: Theme) {
  const host = window.location.hostname;
  const shared = host === "aydenait.com" || host.endsWith(".aydenait.com");
  // Only on our own domain: previews and localhost keep a cookie for their own host
  document.cookie = `theme=${theme}; Path=/; Max-Age=${YEAR}; SameSite=Lax${shared ? "; Domain=aydenait.com; Secure" : ""}`;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage blocked: the cookie (or this page) keeps the choice
  }
}
