import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { projects } from "../data/projects";
import { productHref, sectors } from "../lib/systems";
import BookingLink from "./BookingLink";
import Icon from "./Icon";
import ProductMark from "./ProductMark";
import ThemeSwitch from "./ThemeSwitch";
import Wordmark from "./Wordmark";

const navLinks = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];
// FAQ and the policy pages are in the footer

const linkClass = (active: boolean) =>
  `inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
    active ? "text-ink" : "text-body hover:text-ink"
  }`;

// Every page opens on the night stage, so at the top of a page the bar is set in Night lighting over it
// (.scheme-night); once the page scrolls it takes the theme's own lighting on a frosted ground.
// Products opens a menu of the whole collection, grouped by sector, built from src/data/projects.ts (so a new
// product appears in it on its own). Disclosure pattern: the button toggles it, Escape and a click elsewhere close it.
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number>(0);
  const productsActive = pathname === "/products" || pathname.startsWith("/products/");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus whenever the route changes (including logo and footer links)
  useEffect(() => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
  }, [pathname]);

  // Escape closes an open menu and returns focus to its button; a click outside closes the products menu
  useEffect(() => {
    if (!isMenuOpen && !isProductsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isProductsOpen) {
        setIsProductsOpen(false);
        productsButtonRef.current?.focus();
      } else {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (isProductsOpen && productsRef.current && !productsRef.current.contains(e.target as Node)) setIsProductsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMenuOpen, isProductsOpen]);

  // A mouse pointer opens the products menu on hover, after a moment, and closes it a moment after leaving
  const hover = (open: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setIsProductsOpen(open), open ? 120 : 220);
  };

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

        <div className="hidden lg:flex items-center" ref={productsRef} onPointerLeave={hover(false)}>
          <div onPointerEnter={hover(true)}>
            <button
              ref={productsButtonRef}
              type="button"
              aria-expanded={isProductsOpen}
              aria-controls="products-menu"
              onClick={() => setIsProductsOpen((o) => !o)}
              className={linkClass(productsActive || isProductsOpen)}
            >
              Products
              <svg aria-hidden="true" viewBox="0 0 16 16" className={`w-3.5 h-3.5 transition-transform duration-300 ${isProductsOpen ? "rotate-180" : ""}`}>
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          {/* The products menu, straight after its button in the page order, so Tab moves from the button into the open
              menu (it is positioned under the whole bar, so where it sits in the markup doesn't move it) */}
          <div
            id="products-menu"
            hidden={!isProductsOpen}
            onPointerEnter={hover(true)}
            className="absolute left-0 right-0 top-full pt-2 px-4 sm:px-6"
          >
            <div className="scheme-night max-w-6xl mx-auto rounded-2xl border border-rule bg-surface animate-pop-in overflow-hidden">
              <div className="grid grid-cols-12">
                <div className="col-span-9 grid grid-cols-3 gap-x-6 p-6">
                  {sectors.map((sector) => (
                    <div key={sector}>
                      <p className="annun px-3 mb-2">{sector}</p>
                      <ul>
                        {projects
                          .filter((p) => p.sector === sector)
                          .map((p) => (
                            <li key={p.title}>
                              <Link to={productHref(p)} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-bezel">
                                <ProductMark project={p} size="sm" />
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-ink truncate">{p.title}</span>
                                  <span className="block text-xs text-muted truncate">{p.summary}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="col-span-3 border-l border-rule p-6 flex flex-col bg-glass">
                  <p className="text-sm text-body leading-relaxed">
                    {projects.length} AI products for higher education, civic services and finance, each with a person in charge of the decisions that matter.
                  </p>
                  <Link to="/products" className="mt-5 action">
                    Explore all products <Icon name="arrowRight" className="w-4 h-4" />
                  </Link>
                  <Link to="/services" className="mt-auto pt-6 text-sm text-body hover:text-ink transition-colors">
                    Need something custom? <span className="text-ink font-semibold">See our services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <ul className="flex items-center">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={({ isActive }) => linkClass(isActive)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeSwitch />
          <BookingLink className="key px-4 py-2.5">Book a free consultation</BookingLink>
        </div>

        {/* Phones and small tablets: the booking key beside the menu, so the next step is always one tap away */}
        <div className="lg:hidden flex items-center gap-2">
          <BookingLink arrow className="key px-4 py-2 text-xs">
            Book a call
          </BookingLink>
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
            <div className="px-4 sm:px-6 py-5">
              <p className="annun mb-3">Products</p>
              <ul className="grid sm:grid-cols-2 gap-x-4">
                {projects.map((p) => (
                  <li key={p.title}>
                    <Link to={productHref(p)} className="flex items-center gap-3 py-2 text-sm font-semibold text-ink">
                      <ProductMark project={p} size="sm" />
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/products" className="mt-3 action">
                All products <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
            <ul className="px-4 sm:px-6 py-3 border-t border-rule">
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
