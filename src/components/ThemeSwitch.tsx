import { useEffect, useState } from "react";
import Icon from "./Icon";
import { saveTheme, type Theme } from "../lib/theme";

// Day/Night toggle: one pill holding a sun and a moon, with a thumb under the theme in use. One press flips it.
// public/theme-init.js applies the theme before paint; this only changes it and saves the choice (src/lib/theme.ts),
// which heymarkham.aydenait.com shares. The thumb and the
// lit icon are styled from <html data-theme> (dark: variants), so the prerendered HTML is correct before React hydrates.
// `large` is the phone menu's size, 46px tall to be easy to tap, the same as heymarkham.aydenait.com's menu
const ThemeSwitch = ({ className = "", large = false }: { className?: string; large?: boolean }) => {
  const [theme, setTheme] = useState<Theme | null>(null);

  // Follow the theme in use, including changes made elsewhere (the OS setting, or the other switch in the menu)
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    // Keep the browser UI colour in step (values match --c-paper in src/index.css)
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", next === "dark" ? "#08090B" : "#FAFAFA"));
    saveTheme(next);
    setTheme(next);
  };

  const size = large ? "w-9 h-9" : "w-7 h-7";
  const cell = `relative inline-flex ${size} items-center justify-center rounded-full transition-colors`;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Night theme"
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={theme === null ? undefined : theme === "dark" ? "Switch to Day" : "Switch to Night"}
      className={`theme-switch group relative inline-flex items-center rounded-full border border-rule bg-surface/70 p-1 hover:border-field ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 ${size} rounded-full bg-bezel transition-transform duration-300 ease-out ${large ? "dark:translate-x-9" : "dark:translate-x-7"}`}
      />
      <span aria-hidden="true" className={`${cell} text-ink dark:text-muted dark:group-hover:text-ink`}>
        <Icon name="sun" className="w-4 h-4" />
      </span>
      <span aria-hidden="true" className={`${cell} text-muted group-hover:text-ink dark:text-ink`}>
        <Icon name="moon" className="w-4 h-4" />
      </span>
    </button>
  );
};

export default ThemeSwitch;
