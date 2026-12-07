import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { projects, type Project } from "../data/projects";

const sectorOrder: Project["sector"][] = ["Higher education", "Civic services", "Financial services"];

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
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-accent mb-4">Products</p>
              <h1 className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-ink mb-6">Our products</h1>
              <p className="text-2xl md:text-[1.7rem] leading-snug text-body">
                AI platforms designed, built and supported by AydenAIT.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-body leading-relaxed mb-8">
                {projects.length} products across higher education, civic services and financial services. Each one keeps a
                person in charge of the decisions that matter.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/contact" className="px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors">
                  Request a demo <span aria-hidden="true">→</span>
                </Link>
                <Link to="/services" className="font-semibold text-ink hover:text-accent transition-colors">
                  Explore services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4">
          {sectorOrder.map((sector, sectorIdx) => (
            <section key={sector} className={`grid lg:grid-cols-12 gap-6 py-20 ${sectorIdx > 0 ? "border-t border-rule" : ""}`}>
              <h2 className="lg:col-span-4 text-2xl font-display font-semibold text-ink">{sector}</h2>
              <div className="lg:col-span-8 divide-y divide-rule">
                {projects.filter((p) => p.sector === sector).map((project) => {
                  const screenshot = project.screenshots?.[0];
                  return (
                    <div key={project.title} className="py-12 first:pt-0 last:pb-0">
                      <h3 className="flex flex-wrap items-center gap-3 text-3xl font-display font-semibold tracking-tight text-ink mb-3">
                        {project.title}
                        {project.stage && (
                          <span className="text-xs font-semibold tracking-normal px-2 py-0.5 rounded-full border border-mark-ink/20 bg-mark text-mark-ink">{project.stage}</span>
                        )}
                      </h3>
                      <p className="text-xl leading-snug text-body mb-4">{project.summary}</p>
                      {project.deployment && <p className="text-sm text-accent mb-4">{project.deployment}</p>}
                      <p className="text-body leading-relaxed mb-6">{project.desc}</p>
                      <ul className="grid sm:grid-cols-3 gap-4 mb-8">
                        {project.highlights.map((h) => (
                          <li key={h} className="border-t border-rule pt-3 text-sm text-body">{h}</li>
                        ))}
                      </ul>

                      {project.productPage?.results && project.productPage.results.length > 0 && (
                        <dl className="grid sm:grid-cols-3 gap-8 mb-8">
                          {project.productPage.results.map((result) => (
                            <div key={result.label} className={`flex flex-col-reverse ${result.value.length > 6 ? "sm:col-span-2" : ""}`}>
                              <dt className="text-sm text-body mt-2">{result.label}</dt>
                              <dd className="text-4xl font-display font-semibold tracking-tight text-ink whitespace-nowrap">{result.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {screenshot && (
                        <figure className="mb-8 rounded-xl overflow-hidden border border-rule bg-surface">
                          <div className="flex items-center gap-2 px-4 h-9 border-b border-rule">
                            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                            <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                            {project.liveUrl && (
                              <span className="mx-auto px-4 py-0.5 rounded-md bg-surface text-xs text-muted">{new URL(project.liveUrl).host}</span>
                            )}
                          </div>
                          <img src={screenshot.src} srcSet={screenshot.srcSet} sizes="(min-width: 1024px) 560px, 100vw" width={1440} height={900} alt={screenshot.alt} loading="lazy" className="w-full aspect-[16/9] object-cover object-top" />
                        </figure>
                      )}

                      <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {project.productPage && (
                          <Link to={`/products/${project.productPage.slug}`} className="font-semibold text-accent hover:text-accent-strong transition-colors">
                            Learn more about {project.title} <span aria-hidden="true">→</span>
                          </Link>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:text-accent-strong transition-colors">
                            Visit the live site <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Call to action */}
          <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 py-16 border-t border-rule">
            <div>
              <h2 className="text-3xl font-display font-semibold text-ink mb-2">Want to see it in action?</h2>
              <p className="text-body max-w-2xl">
                We would be pleased to demonstrate these systems, explain how they were built, and discuss what a similar
                project could look like for your organization.
              </p>
            </div>
            <Link
              to="/contact"
              className="shrink-0 self-start md:self-auto px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors"
            >
              Request a demo <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>
      </div>
    </article>
  </>
);

export default Products;
