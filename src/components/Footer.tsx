import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { solutions } from "../data/solutions";
import { productHref } from "../lib/systems";
import Wordmark from "./Wordmark";

const linkClass = "inline-block py-1 text-body hover:text-ink transition-colors";

// Products and services are listed from src/data, so new ones appear here on their own
const columns = [
  {
    heading: "Products",
    links: [...projects.map((p) => ({ to: productHref(p), label: p.title })), { to: "/products", label: "All products" }],
  },
  {
    heading: "Services",
    links: solutions.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
  },
  {
    heading: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/careers", label: "Careers" },
      { to: "/contact", label: "Contact" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "Procurement",
    links: [
      { to: "/security", label: "Security" },
      { to: "/privacy", label: "Privacy policy" },
      { to: "/accessibility", label: "Accessibility" },
      { to: "/terms", label: "Terms of use" },
    ],
  },
];

// The close of every page, on the night stage in both themes: the brand and contact, four link columns, and the
// wordmark set large along the bottom edge
const Footer = () => (
  <footer className="scheme-night print:hidden relative bg-paper border-t border-rule overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-12 grid gap-12 md:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Wordmark className="text-[26px] mb-6" />
        <p className="text-body leading-relaxed max-w-xs mb-8">
          An AI product engineering company. AI consulting, products and custom AI solutions, from Toronto.
        </p>
        <address className="not-italic text-sm space-y-1">
          <p>
            <a href="mailto:contact@aydenait.com" className={linkClass}>contact@aydenait.com</a>
          </p>
          <p>
            <a href="tel:+12898599523" className={linkClass}>(289) 859-9523</a>
          </p>
          <p className="text-body">Toronto, Ontario, Canada</p>
        </address>
      </div>

      <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-10">
        {columns.map((col) => (
          <div key={col.heading} className="min-w-0">
            <h2 className="text-sm font-semibold text-ink mb-4">{col.heading}</h2>
            <ul className="space-y-1 text-sm">
              {col.links.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="border-t border-rule">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        {/* Year is fixed at build time in the prerendered HTML and updated on hydration */}
        <p className="text-sm text-muted" suppressHydrationWarning>
          © {new Date().getFullYear()} AydenAIT Solutions Inc. All rights reserved.
        </p>
        <p className="text-sm text-muted">Designed and built in Toronto</p>
      </div>
    </div>

    {/* Decorative wordmark, drawn by CSS (::before) so it is not text at all: screen readers skip it (the name is
        given above) and contrast checks don't count a deliberately faint ornament as unreadable copy */}
    <div
      aria-hidden="true"
      className="select-none text-center font-display font-semibold tracking-[-0.05em] leading-none text-bezel text-[21vw] lg:text-[13rem] xl:text-[16rem] -mb-[0.2em] pt-4 before:content-['AydenAIT']"
    />
  </footer>
);

export default Footer;
