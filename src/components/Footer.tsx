import { Link } from "react-router-dom";
import { solutions } from "../data/solutions";

const linkClass = "inline-block py-1 text-body hover:text-ink transition-colors";

const columns = [
  {
    heading: "Services",
    links: solutions.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
  },
  {
    heading: "Company",
    links: [
      { to: "/products", label: "Products" },
      { to: "/about", label: "About us" },
      { to: "/careers", label: "Careers" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Procurement",
    links: [
      { to: "/security", label: "Security" },
      { to: "/privacy", label: "Privacy policy" },
      { to: "/accessibility", label: "Accessibility" },
      { to: "/terms", label: "Terms of use" },
      { to: "/faq", label: "FAQ" },
    ],
  },
];

// The close of every page: brand and contact, three link columns, and the wordmark set large along the bottom edge
const Footer = () => (
  <footer className="print:hidden bg-surface border-t border-rule overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 pt-16 pb-10 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-2.5 mb-4">
          <img src="/logo.svg" width={32} height={32} className="h-8 w-8" alt="" />
          <span className="grid gap-1 leading-none">
            <span className="font-display font-bold text-lg tracking-tight text-ink">AydenAIT</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">Solution</span>
          </span>
        </div>
        <p className="text-sm text-body leading-relaxed max-w-xs mb-6">AI products and custom AI solutions, built in Toronto.</p>
        <address className="not-italic text-sm space-y-1">
          <p className="annun mb-2">Contact</p>
          <p>
            <a href="mailto:contact@aydenait.com" className={linkClass}>contact@aydenait.com</a>
          </p>
          <p>
            <a href="tel:+12898599523" className={linkClass}>(289) 859-9523</a>
          </p>
          <p className="text-body">Toronto, Ontario, Canada</p>
        </address>
      </div>

      {columns.map((col) => (
        <div key={col.heading} className={col.heading === "Services" ? "lg:col-span-4" : "lg:col-span-2"}>
          <h2 className="annun mb-3">{col.heading}</h2>
          <ul className="space-y-0.5 text-sm">
            {col.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="border-t border-rule">
      <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        {/* Year is fixed at build time in the prerendered HTML and updated on hydration */}
        <p className="font-mono text-xs text-muted" suppressHydrationWarning>
          © {new Date().getFullYear()} AydenAIT Solution Inc. All rights reserved.
        </p>
        <p className="font-mono text-xs text-muted">Toronto · Canada</p>
      </div>
    </div>

    {/* Decorative wordmark, drawn by CSS (::before) so it is not text at all: screen readers skip it (the name is
        given above) and contrast checks don't count a deliberately faint ornament as unreadable copy */}
    <div
      aria-hidden="true"
      className="select-none text-center font-display font-bold tracking-tighter leading-none text-bezel text-[19vw] lg:text-[12rem] xl:text-[15rem] -mb-[0.18em] pt-2 before:content-['AydenAIT']"
    />
  </footer>
);

export default Footer;
