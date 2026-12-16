import { useEffect, useState } from "react";
import Icon from "./Icon";

type Theme = "light" | "dark";

// Day/Night toggle: one pill holding a sun and a moon, with a thumb under the theme in use. One press flips it.
// public/theme-init.js applies the theme before paint; this only changes it and saves the choice. The thumb and the
// lit icon are styled from <html data-theme> (dark: variants), so the prerendered HTML is correct before React hydrates.
const ThemeSwitch = ({ className = "" }: { className?: string }) => {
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
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice lasts for this page only
    }
    setTheme(next);
  };

  const cell = "relative inline-flex w-7 h-7 items-center justify-center rounded-[2px] transition-colors";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Night theme"
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title={theme === null ? undefined : theme === "dark" ? "Switch to Day" : "Switch to Night"}
      className={`theme-switch group relative inline-flex items-center rounded-[2px] border border-rule bg-surface/70 p-1 hover:border-field ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1 top-1 w-7 h-7 rounded-[2px] bg-bezel transition-transform duration-300 ease-out dark:translate-x-7"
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
