import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";
import PageHero from "./PageHero";

// Shared layout for the Privacy, Terms, Security and Accessibility pages.
// Each page passes a lead paragraph and a list of <LegalSection>s; the "On this page" list is built from them.

export const LegalSection = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 pt-10 mt-10 border-t border-rule first:mt-0 first:pt-0 first:border-t-0">
    <h2 id={`${id}-heading`} className="text-xl md:text-2xl font-display font-semibold tracking-[-0.02em] text-ink mb-4">{title}</h2>
    {children}
  </section>
);

const related = [
  { to: "/privacy", label: "Privacy policy" },
  { to: "/terms", label: "Terms of use" },
  { to: "/security", label: "Security & privacy" },
  { to: "/accessibility", label: "Accessibility" },
  { to: "/faq", label: "FAQ" },
];

// "2026-12-06" -> "December 6, 2026". Noon UTC, so the date is the same in every time zone.
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const LegalPage = ({ label, title, updated, lead, children }: {
  label: string;
  title: string;
  /** ISO date of the last change to the page's content, e.g. "2026-12-06" */
  updated: string;
  lead: ReactNode;
  children: ReactNode;
}) => {
  const { pathname } = useLocation();
  const sections = Children.toArray(children)
    .filter((child) => isValidElement<{ id: string; title: string }>(child) && child.type === LegalSection)
    .map((child) => (child as ReactElement<{ id: string; title: string }>).props);

  const contents = (
    <ol className="space-y-0.5 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="flex py-1 text-body hover:text-ink transition-colors">
            <span className="w-8 shrink-0 font-mono text-xs text-muted pt-1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="text-body">
      <PageHero
        size="compact"
        title={title}
        crumbs={[{ to: "/", label: "Home" }, { label: title }]}
      >
        <p className="font-mono text-xs text-muted">
          {label} · Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </PageHero>

      <div className="container-x grid lg:grid-cols-12 gap-x-12 section-tight">
        {/* Contents: sticky beside the text on large screens, collapsible above it on small ones */}
        <nav aria-label="On this page" className="lg:col-span-3 print:hidden">
          <div className="hidden lg:block sticky top-28">
            <p className="text-sm text-muted mb-3">On this page</p>
            {contents}
          </div>
          <details className="lg:hidden mb-12 border-y border-rule py-4 group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              On this page
              <Icon name="plus" className="w-4 h-4 text-muted group-open:rotate-45 transition-transform" />
            </summary>
            <div className="mt-3">{contents}</div>
          </details>
        </nav>

        <div
          className="lg:col-span-8 lg:col-start-5 min-w-0 max-w-[68ch] text-base md:text-lg leading-relaxed text-body
            [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_li]:pl-1 [&_li]:marker:text-muted
            [&_strong]:font-semibold [&_strong]:text-ink
            [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-current"
        >
          <p className="!mb-14 text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink">{lead}</p>
          {children}

          <aside aria-labelledby="related-heading" className="mt-16 pt-10 border-t border-rule print:hidden">
            <h2 id="related-heading" className="text-sm font-semibold text-ink mb-3">Related</h2>
            <ul className="!list-none !pl-0 flex flex-wrap gap-x-6 gap-y-1 text-base">
              {related.filter((r) => r.to !== pathname).map((r) => (
                <li key={r.to} className="!pl-0"><Link to={r.to}>{r.label}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </article>
  );
};

export default LegalPage;
