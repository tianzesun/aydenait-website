import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

// Shared layout for the Privacy, Terms, Security and Accessibility pages.
// Each page passes a lead paragraph and a list of <LegalSection>s; the "On this page" list is built from them.

export const LegalSection = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 pt-10 mt-10 border-t border-rule first:mt-0 first:pt-0 first:border-t-0">
    <h2 id={`${id}-heading`} className="text-xl md:text-2xl font-display font-bold tracking-tight text-ink mb-4">{title}</h2>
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
          <a href={`#${s.id}`} className="grid grid-cols-[2rem_1fr] py-1 text-body hover:text-accent transition-colors">
            <span className="font-mono text-xs text-muted pt-0.5" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <article className="bg-paper text-body">
      <header className="max-w-6xl mx-auto px-4 pt-16 md:pt-20 pb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight leading-tight text-ink mb-6">{title}</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {label} · Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-x-6 py-14">
          {/* Contents: sticky beside the text on large screens, collapsible above it on small ones */}
          <nav aria-label="On this page" className="lg:col-span-3 print:hidden">
            <div className="hidden lg:block sticky top-28">
              <p className="annun mb-3">On this page</p>
              {contents}
            </div>
            <details className="lg:hidden mb-10 rounded-sm border border-rule bg-surface px-4 py-3">
              <summary className="cursor-pointer annun text-ink">On this page</summary>
              <div className="mt-3">{contents}</div>
            </details>
          </nav>

          <div
            className="lg:col-span-8 lg:col-start-5 max-w-[68ch] text-base md:text-lg leading-relaxed text-body
              [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_li]:pl-1 [&_li]:marker:text-muted
              [&_strong]:font-semibold [&_strong]:text-ink
              [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-current"
          >
            <p className="!mb-12 text-xl md:text-2xl leading-snug text-ink">{lead}</p>
            {children}

            <aside className="mt-14 pt-10 border-t border-rule print:hidden">
              <h2 className="annun mb-3">Related</h2>
              <ul className="!list-none !pl-0 flex flex-wrap gap-x-6 gap-y-1 text-base">
                {related.filter((r) => r.to !== pathname).map((r) => (
                  <li key={r.to} className="!pl-0"><Link to={r.to}>{r.label}</Link></li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
};

export default LegalPage;
