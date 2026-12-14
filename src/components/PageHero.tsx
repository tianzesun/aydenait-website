import type { ReactNode } from "react";
import { Link } from "react-router-dom";

// The opening of every interior page: the night stage (pinned Night lighting in both themes, under the navbar),
// a faint dot matrix and overhead light, then the page's title, lead and actions. `aside` takes the right-hand
// columns from 1024px; `crumbs` adds a breadcrumb trail above the title; `children` sits under the lead.
const PageHero = ({
  title,
  lead,
  crumbs,
  aside,
  children,
  size = "page",
}: {
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: { to?: string; label: string }[];
  aside?: ReactNode;
  children?: ReactNode;
  size?: "page" | "compact";
}) => (
  <header className="scheme-night relative overflow-hidden bg-paper -mt-16 pt-16">
    <div aria-hidden="true" className="absolute inset-0 dot-grid pointer-events-none" />
    <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
    <div className={`relative container-x ${size === "compact" ? "pt-12 md:pt-16 pb-12 md:pb-16" : "pt-16 md:pt-24 pb-16 md:pb-24"}`}>
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-8 md:mb-10">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-field">/</span>}
                {c.to ? (
                  <Link to={c.to} className="inline-block py-1 hover:text-ink transition-colors">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-body">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className={`grid gap-10 ${aside ? "lg:grid-cols-12 lg:items-end" : ""}`}>
        <div className={aside ? "lg:col-span-7 min-w-0" : "max-w-4xl min-w-0"}>
          <h1 className="h-page text-ink">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-xl md:text-2xl leading-snug text-body">{lead}</p>}
          {children && <div className="mt-9">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-5 min-w-0">{aside}</div>}
      </div>
    </div>
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px edge-light opacity-40" />
  </header>
);

export default PageHero;
