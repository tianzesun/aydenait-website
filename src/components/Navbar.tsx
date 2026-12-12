import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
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

// The active page is lit like a selected display page: cyan text over a cyan bar
const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 font-display font-bold text-xs uppercase tracking-widest transition-colors hover:text-accent after:absolute after:left-0 after:right-0 after:-bottom-px after:h-0.5 after:transition-colors ${
    isActive ? "text-accent after:bg-accent" : "text-body after:bg-transparent"
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between px-3 py-3 rounded-sm font-display font-bold text-sm uppercase tracking-widest transition-colors ${
    isActive ? "text-accent bg-surface" : "text-ink hover:text-accent"
  }`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  // The bar keeps one height; scrolling only gives it a panel ground and a bottom rule
  return (
    <nav
      className={`print:hidden sticky top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isMenuOpen ? "bg-paper/90 backdrop-blur-md border-rule" : "bg-paper border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-6 px-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src="/logo.svg" width={32} height={32} className="h-8 w-8" alt="" />
          {/* Phones show the logo alone to make room for the booking key; the name stays for screen readers */}
          <span className="sr-only sm:not-sr-only font-display font-bold text-base tracking-wide text-ink">AydenAIT</span>
        </Link>

        <ul className="hidden lg:flex h-full items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} className={desktopLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <ThemeSwitch />
          <BookingLink className="key py-2.5">Book a consultation</BookingLink>
        </div>

        {/* Phones and small tablets: the booking key beside the menu, so the next step is always one tap away */}
        <div className="lg:hidden flex items-center gap-2">
          <BookingLink arrow className="key px-3 py-2 text-xs">
            Book a call
          </BookingLink>
          <button
            ref={menuButtonRef}
            className="p-2 -mr-2 rounded-sm text-ink hover:text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isMenuOpen ? (
                <path strokeLinecap="square" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-rule bg-paper">
          <ul className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link, i) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"} className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                  <span className="font-mono text-xs text-muted" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="max-w-7xl mx-auto px-4 pb-5 flex items-center justify-between">
            <span className="annun">Display</span>
            <ThemeSwitch />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
