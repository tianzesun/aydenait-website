import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import PageCTA from "../components/PageCTA";
import BookingLink from "../components/BookingLink";
import ResultValue from "../components/ResultValue";
import { StatusTag, SystemFrame } from "../components/SystemParts";
import { sysCode } from "../lib/systems";

const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);
const total = String(TOTAL_SYSTEMS).padStart(2, "0");

// The portfolio: an index of every system (like a display's page-select keys), then one entry per system,
// its description on the left and its screen in a display frame on the right.
const Products = () => (
  <>
    <SEO
      title="Products - AI platforms | AydenAIT"
      description="AI systems built by AydenAIT: CodeProvenance, DeepRubric and a faculty workload system for universities, the Hey Markham assistant and AlphOpt."
      keywords="AI products, AI in higher education, code similarity detection, AI grading, AI city services assistant, options analysis AI"
      ogUrl="https://aydenait.com/products"
      canonical="https://aydenait.com/products"
    />

    <article className="bg-paper text-body">
      <header className="max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 min-w-0">
            <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight leading-[1.08] text-ink mb-6">Our products</h1>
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
      </header>

      {/* Index: jump to any system */}
      <nav aria-label="Systems on this page" className="border-y border-rule bg-surface">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <p className="annun mb-3">
            Systems <span className="text-ink">{String(projects.length).padStart(2, "0")}</span> / {total}
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {projects.map((p, i) => (
              <li key={p.title}>
                <a
                  href={`#${p.productPage?.slug ?? sysCode(i)}`}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-sm border border-rule bg-paper text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <span className="shrink-0 font-mono text-xs text-muted">{sysCode(i)}</span>
                  <span className="font-display font-bold text-xs uppercase tracking-wider truncate">{p.shortTitle ?? p.title}</span>
                </a>
              </li>
            ))}
            {Array.from({ length: reserved }, (_, k) => (
              <li key={k} className="flex items-center gap-2 px-2.5 py-2 rounded-sm border border-dashed border-rule text-muted">
                <span className="shrink-0 font-mono text-xs">{sysCode(projects.length + k)}</span>
                <span className="font-mono text-xs uppercase tracking-wider truncate">To be published</span>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4">
        {projects.map((project, i) => (
          <section
            key={project.title}
            id={project.productPage?.slug ?? sysCode(i)}
            aria-labelledby={`${project.productPage?.slug ?? sysCode(i)}-title`}
            className="scroll-mt-20 grid lg:grid-cols-12 gap-10 py-16 md:py-20 border-b border-rule"
          >
            <div className="lg:col-span-5 min-w-0">
              <p className="flex flex-wrap items-center gap-3 mb-4">
                <span className="annun">
                  <span className="text-ink">SYS {sysCode(i)}</span> · {project.sector}
                </span>
                <StatusTag project={project} />
              </p>
              <h2 id={`${project.productPage?.slug ?? sysCode(i)}-title`} className="text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-ink mb-4 [overflow-wrap:anywhere]">
                {project.title}
              </h2>
              <p className="text-lg leading-snug text-ink mb-4">{project.summary}</p>
              {project.deployment && <p className="font-mono text-xs uppercase tracking-widest text-live mb-4">{project.deployment}</p>}
              <p className="text-body leading-relaxed mb-6">{project.desc}</p>
              <ul className="border-t border-rule mb-6">
                {project.highlights.map((h) => (
                  <li key={h} className="grid grid-cols-[1.25rem_1fr] py-2.5 border-b border-rule text-sm text-body">
                    <span className="text-muted" aria-hidden="true">·</span>
                    {h}
                  </li>
                ))}
              </ul>
              {project.productPage?.results && project.productPage.results.length > 0 && (
                <dl className="grid gap-6 mb-8">
                  {project.productPage.results.map((result) => (
                    <div key={result.label} className="flex flex-col-reverse">
                      <dt className="text-sm text-body mt-1">{result.label}</dt>
                      <dd className="text-3xl font-display font-bold tracking-tight text-ink"><ResultValue value={result.value} /></dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="flex flex-wrap gap-3">
                {project.productPage && (
                  <Link to={`/products/${project.productPage.slug}`} className="key-ghost">
                    System page <span aria-hidden="true">→</span>
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost">
                    Try it live <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens {new URL(project.liveUrl).host} in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-7 min-w-0">
              <SystemFrame project={project} index={i} sizes="(min-width: 1024px) 640px, calc(100vw - 3rem)" priority={i === 0} />
            </div>
          </section>
        ))}

        {reserved > 0 && (
          <section aria-labelledby="reserved-title" className="py-16 border-b border-rule grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 min-w-0">
              <p className="annun mb-4">
                SYS {sysCode(projects.length)}–{total}
              </p>
              <h2 id="reserved-title" className="text-2xl md:text-3xl font-display font-bold tracking-tight text-muted mb-4">To be published</h2>
              <p className="text-body leading-relaxed">
                {reserved === 1 ? "One more system" : `${reserved} more systems`} we have built will appear here once they
                are approved for publication.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {Array.from({ length: reserved }, (_, k) => (
                <div key={k} className="aspect-[16/10] rounded-sm border border-dashed border-rule flex items-center justify-center">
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
    </article>
  </>
);

export default Products;
