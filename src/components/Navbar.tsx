import { Link, NavLink, useLocation } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import BookingLink from "./BookingLink";
import ThemeSwitch from "./ThemeSwitch";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
// Careers, FAQ and the policy pages are in the footer

// Desktop links are plain text; a cyan underline glides under the current page and follows the pointer
const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block px-3.5 py-2 text-sm font-semibold transition-colors duration-300 ${isActive ? "text-ink" : "text-body hover:text-ink"}`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 py-3 text-base font-semibold transition-colors ${isActive ? "text-ink" : "text-body hover:text-ink"}`;

const activeIndexFor = (pathname: string) =>
  navLinks.findIndex((l) => (l.to === "/" ? pathname === "/" : pathname === l.to || pathname.startsWith(`${l.to}/`)));

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  // The underline's place, measured from the link it sits under; `ready` turns on the glide after the first placement
  const [bar, setBar] = useState<{ left: number; width: number; ready: boolean } | null>(null);
  const activeIndex = activeIndexFor(pathname);
  const target = hovered ?? (activeIndex >= 0 ? activeIndex : null);

  const placeBar = useCallback(() => {
    const el = target === null ? null : linkRefs.current[target];
    if (!el) {
      setBar((b) => (b ? { ...b, width: 0 } : b));
      return;
    }
    // Inset to the text, not the padded hit area
    const inset = 14;
    setBar((b) => ({ left: el.offsetLeft + inset, width: el.offsetWidth - inset * 2, ready: b !== null }));
  }, [target]);

  // Measure on the next frame, after the browser has laid the page out, so placing the underline never forces an
  // extra layout while the page is starting up
  useEffect(() => {
    const frame = requestAnimationFrame(placeBar);
    return () => cancelAnimationFrame(frame);
  }, [placeBar]);

  // Re-measure when the layout changes (window size, web fonts arriving)
  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => placeBar());
    observer.observe(list);
    return () => observer.disconnect();
  }, [placeBar]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes (including logo and footer links)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Escape closes the mobile menu and returns focus to the menu button
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // The bar keeps one height; scrolling only fades in a frosted ground and a bottom rule
  return (
    <nav
      className={`print:hidden sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-out ${
        isScrolled || isMenuOpen ? "bg-paper/75 backdrop-blur-xl border-rule" : "bg-paper/0 border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-6 px-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/logo.svg" width={32} height={32} className="h-8 w-8" alt="" />
          {/* Phones show the logo alone to make room for the booking key; the name stays for screen readers */}
          <span className="sr-only sm:not-sr-only sm:grid gap-1 leading-none">
            <span className="font-display font-bold text-lg tracking-tight text-ink">AydenAIT</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">Solution</span>
          </span>
        </Link>

        <div ref={listRef} className="hidden lg:block relative" onMouseLeave={() => setHovered(null)}>
          <ul className="flex items-center">
            {navLinks.map((link, i) => (
              <li key={link.to}>
                <NavLink
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  to={link.to}
                  end={link.to === "/"}
                  className={desktopLinkClass}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {bar && (
            <span
              aria-hidden="true"
              className={`absolute bottom-0 block h-0.5 rounded-full bg-accent pointer-events-none ${
                bar.ready ? "transition-[left,width,opacity] duration-300 ease-out" : ""
              } ${bar.width > 0 ? "opacity-100" : "opacity-0"}`}
              style={{ left: bar.left, width: Math.max(bar.width, 0) }}
            />
          )}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeSwitch />
          <BookingLink className="key py-2.5">Book a consultation</BookingLink>
        </div>

        {/* Phones and small tablets: the booking key beside the menu, so the next step is always one tap away */}
        <div className="lg:hidden flex items-center gap-2">
          <BookingLink arrow className="key px-4 py-2 text-xs">
            Book a call
          </BookingLink>
          <button
            ref={menuButtonRef}
            className="p-2 -mr-2 rounded-full text-ink hover:text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth={1.75} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Slides open and shut (grid rows 0fr to 1fr); `invisible` keeps the closed menu out of the tab order */}
      <div
        id="mobile-menu"
        className={`lg:hidden grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
          isMenuOpen ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={`border-t border-rule transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}>
            <ul className="max-w-7xl mx-auto px-4 py-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.to === "/"} className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                    {({ isActive }) => (
                      <>
                        <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive ? "bg-accent" : "bg-transparent"}`} />
                        {link.label}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="max-w-7xl mx-auto px-4 pb-5 flex items-center justify-between">
              <span className="annun">Theme</span>
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
