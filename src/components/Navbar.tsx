import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import BookingLink from "./BookingLink";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/careers", label: "Careers" },
  { to: "/about", label: "About" },
];

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative transition-colors duration-200 hover:text-accent after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-200 hover:after:w-full ${
    isActive ? "text-accent after:w-full" : "text-ink after:w-0"
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block hover:text-accent font-semibold text-base transition-colors hover:bg-ink/5 p-2 rounded-lg ${
    isActive ? "text-accent bg-surface" : "text-ink"
  }`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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

  // Scrolled: the bar gets a background and tightens from py-5 to py-3. mb-4 gives the 16px back below it,
  // so the space the bar takes in the page never changes and the content underneath doesn't jump.
  // Padding and margin share one transition, so their sum stays constant while it runs.
  return (
    <nav className={`print:hidden sticky top-0 z-50 transition-all duration-500 ${isScrolled
      ? 'bg-paper/90 backdrop-blur-xl border-b border-rule py-3 mb-4'
      : 'bg-transparent border-b border-transparent py-5 mb-0'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" width={40} height={40} className="h-10 w-10" alt="" />
          {/* Phones show the logo alone to make room for the booking button; the name stays for screen readers */}
          <span className="sr-only sm:not-sr-only font-bold text-xl tracking-tight text-ink">AydenAIT Solution</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-8 font-semibold items-center text-base">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} className={desktopLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden md:block px-5 py-2.5 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors text-base">Get in touch</Link>

        {/* Phones and small tablets: a booking button beside the menu, so the next step is always one tap away */}
        <div className="md:hidden flex items-center gap-2">
        <BookingLink arrow className="px-4 py-2 rounded-full bg-ink text-white text-sm font-semibold hover:bg-accent transition-colors">
          Book a call
        </BookingLink>
        <button
          ref={menuButtonRef}
          className="md:hidden p-2 -mr-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent text-ink"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-paper border-t border-rule">
          <ul className="flex flex-col py-5 px-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === "/"} className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2"><Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block px-6 py-2.5 rounded-full bg-ink text-white font-semibold text-center hover:bg-accent transition-colors text-base">Get in touch</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
