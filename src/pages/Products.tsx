import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import PageCTA from "../components/PageCTA";
import BookingLink from "../components/BookingLink";
import ResultValue from "../components/ResultValue";
import Icon from "../components/Icon";
import Backdrop from "../components/Backdrop";
import { StatusTag, SystemFrame } from "../components/SystemParts";
import { sysCode } from "../lib/systems";

const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);
const total = String(TOTAL_SYSTEMS).padStart(2, "0");
const anchor = (i: number) => projects[i].productPage?.slug ?? sysCode(i);

// The portfolio: an index of every product, then one case-study panel per product, its story on one side and its
// screen in an app window on the other (alternating sides on large screens).
const Products = () => (
  <>
    <SEO
      title="Products - AI platforms | AydenAIT"
      description="AI systems built by AydenAIT: CodeProvenance, DeepRubric and a faculty workload system for universities, the Hey Markham assistant and AlphOpt."
      keywords="AI products, AI in higher education, code similarity detection, AI grading, AI city services assistant, options analysis AI"
      ogUrl="https://aydenait.com/products"
      canonical="https://aydenait.com/products"
    />

    <article className="text-body">
      <header className="relative overflow-hidden">
        <Backdrop />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-12 md:pb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 min-w-0">
              <p className="eyebrow mb-5">Our work</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-6">Our products</h1>
              <p className="text-xl md:text-2xl leading-snug text-body">AI platforms designed, built and supported by AydenAIT.</p>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <p className="text-body leading-relaxed mb-8">
                {projects.length} products across higher education, civic services and financial services. Each one keeps a
                person in charge of the decisions that matter.
              </p>
              <div className="flex flex-wrap gap-3">
                <BookingLink arrow className="key">Book a free consultation</BookingLink>
                <Link to="/services" className="key-ghost">
                  Explore services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Index: jump to any product */}
          <nav aria-label="Products on this page" className="mt-12">
            <p className="annun mb-3">
              Products <span className="text-ink">{String(projects.length).padStart(2, "0")}</span> / {total}
            </p>
            <ul className="flex flex-wrap gap-2">
              {projects.map((p, i) => (
                <li key={p.title}>
                  <a
                    href={`#${anchor(i)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/70 px-4 py-2 text-sm font-semibold text-ink hover:border-field transition-colors"
                  >
                    <span className="font-mono text-xs text-muted">{sysCode(i)}</span>
                    {p.shortTitle ?? p.title}
                  </a>
                </li>
              ))}
              {reserved > 0 && (
                <li className="inline-flex items-center gap-2 rounded-full border border-dashed border-rule px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted">
                  +{reserved} to be published
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 space-y-6">
          {projects.map((project, i) => {
            const results = project.productPage?.results ?? [];
            const flip = i % 2 === 1;
            return (
              <section
                key={project.title}
                id={anchor(i)}
                aria-labelledby={`${anchor(i)}-title`}
                className="scroll-mt-20 card p-5 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                <div className={`lg:col-span-5 min-w-0 ${flip ? "lg:order-last" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="annun">SYS {sysCode(i)} · {project.sector}</span>
                    <StatusTag project={project} />
                  </div>
                  <h2 id={`${anchor(i)}-title`} className="text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-ink mb-4 [overflow-wrap:anywhere]">
                    {project.title}
                  </h2>
                  <p className="text-lg leading-snug text-ink mb-4">{project.summary}</p>
                  {project.deployment && <p className="font-mono text-xs uppercase tracking-widest text-live mb-4">{project.deployment}</p>}
                  <p className="text-body leading-relaxed mb-6">{project.desc}</p>
                  <ul className="space-y-2.5 mb-6">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm text-body">
                        <Icon name="check" className="w-5 h-5 shrink-0 text-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  {results.length > 0 && (
                    <dl className={`grid gap-2 mb-8 ${results.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {results.map((result) => (
                        <div key={result.label} className={`flex flex-col-reverse rounded-xl border border-rule bg-glass px-4 py-3 ${result.value.length > 6 ? "sm:col-span-2" : ""}`}>
                          <dt className="mt-1 text-xs text-muted leading-snug">{result.label}</dt>
                          <dd className="text-2xl font-display font-bold tracking-tight text-ink whitespace-nowrap"><ResultValue value={result.value} /></dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className="flex flex-wrap gap-3">
                    {project.productPage && (
                      <Link to={`/products/${project.productPage.slug}`} className="key">
                        View case study <Icon name="arrowRight" className="w-4 h-4" />
                        <span className="sr-only">: {project.title}</span>
                      </Link>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost">
                        Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                        <span className="sr-only"> (opens {new URL(project.liveUrl).host} in a new tab)</span>
                      </a>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-7 min-w-0">
                  <SystemFrame project={project} index={i} sizes="(min-width: 1024px) 600px, calc(100vw - 4rem)" priority={i === 0} />
                </div>
              </section>
            );
          })}

          {reserved > 0 && (
            <section aria-labelledby="reserved-title" className="rounded-2xl border border-dashed border-rule p-5 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 min-w-0">
                <p className="annun mb-4">
                  SYS {sysCode(projects.length)}–{total}
                </p>
                <h2 id="reserved-title" className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-4">To be published</h2>
                <p className="text-body leading-relaxed">
                  {reserved === 1 ? "One more system" : `${reserved} more systems`} we have built will appear here once they
                  are approved for publication.
                </p>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                {Array.from({ length: reserved }, (_, k) => (
                  <div key={k} className="aspect-[16/10] rounded-xl border border-dashed border-rule flex items-center justify-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">SYS {sysCode(projects.length + k)}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <PageCTA heading="Want to see it in action?" procurement>
            We would be pleased to demonstrate these systems, explain how they were built, and discuss what a similar
            project could look like for your organization.
          </PageCTA>
        </div>
      </div>
    </article>
  </>
);

export default Products;
