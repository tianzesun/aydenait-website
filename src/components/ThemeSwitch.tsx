import { useEffect, useState } from "react";

type Theme = "light" | "dark";

// Day/Night switch, like a cockpit's display mode selector. public/theme-init.js applies the theme before paint;
// this only changes it and saves the choice. The lit half is styled from <html data-theme> in CSS terms
// (dark: variants), so the prerendered HTML is correct before React hydrates.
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

  const choose = (next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    // Keep the browser UI colour in step (values match --c-paper in src/index.css)
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", next === "dark" ? "#070B10" : "#F0F2F4"));
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice lasts for this page only
    }
    setTheme(next);
  };

  const half = "px-2.5 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors";
  return (
    <div role="group" aria-label="Colour theme" className={`theme-switch inline-flex rounded-sm border border-rule bg-surface p-0.5 ${className}`}>
      <button
        type="button"
        onClick={() => choose("light")}
        aria-pressed={theme === null ? undefined : theme === "light"}
        className={`${half} rounded-sm bg-accent text-on-accent dark:bg-transparent dark:text-muted dark:hover:text-ink`}
      >
        Day
      </button>
      <button
        type="button"
        onClick={() => choose("dark")}
        aria-pressed={theme === null ? undefined : theme === "dark"}
        className={`${half} rounded-sm text-muted hover:text-ink dark:bg-accent dark:text-on-accent dark:hover:text-on-accent`}
      >
        Night
      </button>
    </div>
  );
};

export default ThemeSwitch;
