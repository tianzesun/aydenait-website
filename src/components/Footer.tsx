import { Link } from "react-router-dom";
import { heyMarkhamLinks } from "../data/projects";
import Wordmark from "./Wordmark";

const linkClass = "inline-block py-1 text-body hover:text-ink transition-colors";

// `href` leaves for the product's own site; `to` stays on this one (Business model and pilot requests are here)
const columns: { heading: string; links: { label: string; to?: string; href?: string }[] }[] = [
  {
    heading: "Hey Markham",
    links: [
      { href: heyMarkhamLinks.site, label: "Visit Hey Markham" },
      { to: heyMarkhamLinks.municipalities, label: "For municipalities" },
      { to: heyMarkhamLinks.pilot, label: "Request a pilot" },
    ],
  },
  {
    heading: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: heyMarkhamLinks.careers, label: "Careers" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { to: "/security", label: "Security" },
      { to: "/privacy", label: "Privacy policy" },
      { to: "/accessibility", label: "Accessibility" },
      { to: "/terms", label: "Terms of use" },
    ],
  },
];

// The close of every page, on the night stage in both themes: the brand and contact, and three link columns
const Footer = () => (
  <footer className="scheme-night print:hidden relative bg-paper border-t border-rule overflow-hidden">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-12 grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Wordmark className="text-[26px] mb-6" />
        <p className="text-body leading-relaxed max-w-xs mb-8">
          A Toronto software company, and the makers of Hey Markham.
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

      <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
        {columns.map((col) => (
          <div key={col.heading} className="min-w-0">
            <h2 className="text-sm font-semibold text-ink mb-4">{col.heading}</h2>
            <ul className="space-y-1 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className={linkClass}>{l.label}</Link>
                  ) : (
                    <a href={l.href} className={linkClass}>{l.label}</a>
                  )}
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

  </footer>
);

export default Footer;
