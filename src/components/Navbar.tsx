import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { heyMarkhamLinks } from "../data/projects";
import Icon from "./Icon";
import ThemeSwitch from "./ThemeSwitch";
import Wordmark from "./Wordmark";

// The company site is short: Home and About here, and the product's own site for everything else
const navLinks = [{ to: "/about", label: "About" }];
const productLinks = [
  { href: heyMarkhamLinks.site, label: "Hey Markham" },
  { href: heyMarkhamLinks.municipalities, label: "For municipalities" },
  { href: heyMarkhamLinks.careers, label: "Careers" },
];

const linkClass = (active: boolean) =>
  `inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
    active ? "text-ink" : "text-body hover:text-ink"
  }`;

// Every page opens on the night stage, so at the top of a page the bar is set in Night lighting over it
// (.scheme-night); once the page scrolls it takes the theme's own lighting on a frosted ground.
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the menu whenever the route changes (including logo and footer links)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Escape closes the open menu and returns focus to its button
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const atTop = !isScrolled && !isMenuOpen;

  return (
    <nav
      aria-label="Main"
      className={`print:hidden sticky top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-out ${
        atTop ? "scheme-night bg-paper/0 border-transparent" : "bg-paper/80 backdrop-blur-xl border-rule"
      }`}
    >
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-6 px-4 sm:px-6">
        {/* Phones show the logo tile alone; the name stays for screen readers */}
        <Link to="/" className="shrink-0 rounded-lg">
          <Wordmark compactOnPhone className="text-[24px]" />
        </Link>

        <ul className="hidden lg:flex items-center">
          {productLinks.slice(0, 2).map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(false)}>{link.label}</a>
            </li>
          ))}
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={({ isActive }) => linkClass(isActive)}>
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a href={heyMarkhamLinks.careers} className={linkClass(false)}>Careers</a>
          </li>
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeSwitch />
          <a href={heyMarkhamLinks.site} className="key px-4 py-2.5">
            Visit Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
          </a>
        </div>

        {/* Phones and small tablets: the product key beside the menu, so the next step is always one tap away */}
        <div className="lg:hidden flex items-center gap-2">
          <a href={heyMarkhamLinks.site} className="key px-4 py-2 text-xs">
            Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
          </a>
          <button
            ref={menuButtonRef}
            className="p-2 -mr-2 rounded-full text-ink"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeWidth={1.75}
                className="transition-[d] duration-300"
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 9h16M4 15h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Phones: the menu slides open below the bar (grid rows 0fr to 1fr); `invisible` keeps it out of the tab order */}
      <div
        id="mobile-menu"
        className={`lg:hidden grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={`border-t border-rule max-h-[calc(100dvh-4rem)] overflow-y-auto transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}>
            <ul className="px-4 sm:px-6 py-3">
              {[{ to: "/", label: "Home" }, ...navLinks].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) => `block py-3 text-2xl font-display font-semibold tracking-tight ${isActive ? "text-ink" : "text-body"}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex items-center gap-2 py-3 text-2xl font-display font-semibold tracking-tight text-body">
                    {link.label} <Icon name="arrowUpRight" className="w-5 h-5 text-muted" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-4 sm:px-6 py-5 border-t border-rule flex items-center justify-between">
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
