import { useState, type CSSProperties, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import BookingLink from "../components/BookingLink";
import ResultValue from "../components/ResultValue";
import PageCTA from "../components/PageCTA";
import ProductCover from "../components/ProductCover";
import ProductMark from "../components/ProductMark";
import { EdgeCode } from "../components/SystemParts";
import { Lightbox, ScreenGallery } from "../components/ScreenGallery";
import { HeroStage } from "../components/ProductStage";
import { hasStage, hueStyle, productHref, sysCode } from "../lib/systems";

const withPages = projects.filter((p) => p.productPage);
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// A split section: the heading in the left four columns, the content in the right eight. From 1024px the heading
// stays in view while a long section scrolls past it.
const Split = ({ title, id, children }: { title: string; id: string; children: ReactNode }) => (
  <section aria-labelledby={id} className="grid lg:grid-cols-12 gap-x-10 gap-y-8 section-tight border-t border-rule">
    <h2 id={id} className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start h-sub text-ink" data-reveal>{title}</h2>
    <div className="lg:col-span-8 min-w-0" data-reveal style={delay(80)}>{children}</div>
  </section>
);

// The page for each product in the collection (any project with a productPage entry in src/data/projects.ts), set in
// the product's own hue: on the night stage its mark, name, summary and facts, then its cover screen; then what it
// is, every screen (with a lightbox), results, why we built it and how it works when they have been supplied, where
// people decide, and the products either side of it in the collection. Sections without data are left out.
const ProductPage = () => {
  const { slug } = useParams();
  // The screen open in the lightbox (its position in project.screenshots), or null
  const [current, setCurrent] = useState<number | null>(null);
  const project = projects.find((p) => p.productPage?.slug === slug);
  if (!project?.productPage) return <NotFound />;
  const page = project.productPage;
  const url = `https://aydenait.com/products/${page.slug}`;

  // Tells search engines what the product is and who makes it, and gives the page a breadcrumb trail
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    url,
    applicationCategory: "BusinessApplication",
    publisher: { "@type": "Organization", name: "AydenAIT Solutions Inc.", url: "https://aydenait.com" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://aydenait.com/" },
      { "@type": "ListItem", position: 2, name: "Products", item: "https://aydenait.com/products" },
      { "@type": "ListItem", position: 3, name: project.title, item: url },
    ],
  };

  const liveHost = project.liveUrl ? new URL(project.liveUrl).host : undefined;
  const index = projects.indexOf(project);
  const shots = project.screenshots ?? [];
  const coverIndex = shots.findIndex((s) => s.device !== "phone");
  const cover = coverIndex >= 0 ? shots[coverIndex] : undefined;
  const hasIllustration = shots.some((s) => s.illustration);
  // The gallery only earns its place with screens beyond the cover, which the hero already shows large
  const showScreens = shots.length > 1;

  // Neighbours in the collection, wrapping round at the ends
  const position = withPages.indexOf(project);
  const neighbours =
    withPages.length > 1
      ? [
          { label: "Previous", product: withPages[(position - 1 + withPages.length) % withPages.length] },
          { label: "Next", product: withPages[(position + 1) % withPages.length] },
        ]
      : [];

  // The facts a reviewer looks for first
  const facts: { label: string; value: ReactNode }[] = [
    { label: "Sector", value: project.sector },
    ...(page.humanReview
      ? [{ label: "Human checkpoint", value: <a href="#checkpoint" className="link">Built in</a> }]
      : []),
    {
      label: "Demo",
      value: liveHost ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
          {liveHost}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link to={`/contact?topic=${page.slug}`} className="link">
          On request
        </Link>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={page.descriptor ? `${project.title} - ${page.descriptor} | AydenAIT` : `${project.title} | AydenAIT`}
        description={project.summary}
        // Generated by scripts/og-images.mjs; rerun it after changing the product's title, sector or summary
        ogImage={`https://aydenait.com/og/products/${page.slug}.png`}
        ogUrl={url}
        canonical={url}
      />
      <StructuredData data={productSchema} />
      <StructuredData data={breadcrumbSchema} />

      <article className="text-body" style={hueStyle(index)}>
        <header className="scheme-night relative overflow-hidden bg-paper -mt-16 pt-16">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[44rem] hue-glow pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
          <div className="relative container-x pt-12 md:pt-16">
            <nav aria-label="Breadcrumb" className="mb-10 md:mb-14">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
                <li><Link to="/" className="inline-block py-1 hover:text-ink transition-colors">Home</Link></li>
                <li aria-hidden="true" className="text-field">/</li>
                <li><Link to="/products" className="inline-block py-1 hover:text-ink transition-colors">Products</Link></li>
                <li aria-hidden="true" className="text-field">/</li>
                <li aria-current="page" className="text-body">{project.title}</li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-12 gap-x-10 gap-y-12 lg:items-end">
              <div className="lg:col-span-8 min-w-0">
                <ProductMark project={project} size="lg" />
                {/* overflow-wrap: anywhere so a one-word name like CodeProvenance fits a 320px screen */}
                <h1 className="mt-8 h-page lg:text-7xl text-ink [overflow-wrap:anywhere]">{project.title}</h1>
                <p className="mt-6 max-w-2xl text-xl md:text-2xl leading-snug text-body">{project.summary}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key">
                      Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                      <span className="sr-only"> (opens {liveHost} in a new tab)</span>
                    </a>
                  ) : (
                    <Link to={`/contact?topic=${page.slug}`} className="key">
                      Ask for a demo <Icon name="arrowRight" className="w-4 h-4" />
                    </Link>
                  )}
                  <BookingLink arrow className="key-ghost">Book a free consultation</BookingLink>
                </div>
                {project.disclaimer && <p className="mt-5 text-sm text-muted">{project.disclaimer}</p>}
              </div>

              <dl className="lg:col-span-4 border-t border-rule">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5 border-b border-rule">
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd className="text-sm font-semibold text-ink text-right min-w-0">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* A product with a proof capture (a result with its evidence) opens on it, staged as on Home; any other
                product shows its cover: the main screen, large, which opens the lightbox */}
            {hasStage(project) ? (
              <div className="mt-16 md:mt-20">
                <HeroStage project={project} caption={false} />
              </div>
            ) : (
              <figure className="mt-16 md:mt-20 animate-stage-in">
                <div className="stage-tilt rounded-2xl border border-rule bg-surface p-2 sm:p-3">
                  {cover ? (
                    <button
                      type="button"
                      onClick={() => setCurrent(coverIndex)}
                      className="group relative block w-full text-left rounded-xl focus-visible:outline-offset-[-4px]"
                    >
                      <ProductCover project={project} priority sizes="(min-width: 1152px) 1100px, calc(100vw - 3rem)" />
                      <span className="sr-only">Enlarge screen</span>
                      <span
                        aria-hidden="true"
                        className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3.5 py-2 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Icon name="arrowsPointingOut" className="w-4 h-4" /> Enlarge
                      </span>
                    </button>
                  ) : (
                    <ProductCover project={project} wide priority sizes="(min-width: 1152px) 1100px, calc(100vw - 3rem)" />
                  )}
                </div>
                {cover && (
                  <figcaption className="mt-4 px-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <EdgeCode screen={coverIndex + 1} illustration={cover.illustration} />
                    {cover.caption && <span className="text-sm text-body">{cover.caption}</span>}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
          <div className="h-16 md:h-24" />
        </header>

        <div className="container-x">
          {/* What it is */}
          <section aria-labelledby="overview-title" className="grid lg:grid-cols-12 gap-x-10 gap-y-8 section-tight">
            <h2 id="overview-title" className="lg:col-span-4 h-sub text-ink" data-reveal>What it is</h2>
            <div className="lg:col-span-8 min-w-0" data-reveal style={delay(80)}>
              <p className="text-xl md:text-2xl leading-snug tracking-tight text-ink">{project.desc}</p>
              {project.highlights.length > 0 && (
                <ul className="mt-10 border-t border-rule">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-4 py-4 border-b border-rule text-ink font-medium">
                      <span aria-hidden="true" className="w-2 h-2 shrink-0 rounded-full bg-hue" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* Every screen: the proof that it exists */}
          {showScreens && (
            <section aria-labelledby="screens-title" className="section-tight border-t border-rule">
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 mb-12" data-reveal>
                <h2 id="screens-title" className="h-sub text-ink">Inside {project.title}</h2>
                <p className="max-w-sm text-sm text-muted leading-relaxed">
                  {hasIllustration
                    ? "Drawn illustrations stand in until screen captures are published. Captures use demo data only."
                    : "Captures use demo data only. Select a screen to see it full size."}
                </p>
              </div>
              <ScreenGallery project={project} onOpen={setCurrent} coverShown={!hasStage(project) && coverIndex >= 0} />
            </section>
          )}

          {/* Results: the measured proof */}
          {page.results && page.results.length > 0 && (
            <Split title="Results" id="results-title">
              <dl className="border-t border-rule">
                {page.results.map((result) => (
                  <div key={result.label} className="flex flex-col-reverse gap-3 py-8 border-b border-rule">
                    <dt className="text-lg text-body max-w-xl">{result.label}</dt>
                    <dd className="whitespace-nowrap text-5xl sm:text-7xl font-display font-semibold tracking-[-0.04em] text-ink">
                      <ResultValue value={result.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Split>
          )}

          {/* Why we built it: the problem as one editorial statement across the page, the detail beneath it */}
          {page.challenge && page.challenge.length > 0 && (
            <section aria-labelledby="challenge-title" className="section-tight border-t border-rule">
              <h2 id="challenge-title" className="h-sub text-ink" data-reveal>Why we built it</h2>
              <p className="mt-8 md:mt-10 max-w-5xl text-2xl md:text-4xl lg:text-[2.75rem] leading-[1.2] lg:leading-[1.15] tracking-[-0.025em] text-ink text-pretty" data-reveal style={delay(80)}>
                {page.challenge[0]}
              </p>
              {page.challenge.length > 1 && (
                <div className="mt-8 md:mt-12 grid lg:grid-cols-12 gap-x-10" data-reveal style={delay(160)}>
                  <div className="lg:col-start-5 lg:col-span-8 space-y-5 max-w-3xl">
                    {page.challenge.slice(1).map((paragraph) => (
                      <p key={paragraph} className="text-lg leading-relaxed text-body">{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* How it works, step by step */}
          {page.approach && page.approach.length > 0 && (
            <Split title="How it works" id="approach-title">
              <ol className="grid sm:grid-cols-2 gap-x-10 border-t border-rule sm:border-t-0">
                {page.approach.map((step, idx) => (
                  <li key={step.title} className="py-7 border-b border-rule sm:[&:nth-child(-n+2)]:border-t">
                    <span className="font-mono text-xs text-muted">{sysCode(idx)}</span>
                    <h3 className="mt-3 text-lg font-display font-semibold tracking-tight text-ink">{step.title}</h3>
                    <p className="mt-2 text-body leading-relaxed">{step.text}</p>
                  </li>
                ))}
              </ol>
            </Split>
          )}

          {/* For the organizations that would adopt it: the pitch, then its reasons as a ruled list */}
          {page.forOrganizations && (
            <Split title={page.forOrganizations.title} id="organizations-title">
              <p className="text-xl md:text-2xl leading-snug text-body max-w-3xl">{page.forOrganizations.lead}</p>
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 border-t border-rule sm:border-t-0">
                {page.forOrganizations.points.map((point) => (
                  <li key={point} className="py-5 border-b border-rule sm:[&:nth-child(-n+2)]:border-t text-lg font-display font-semibold tracking-tight text-ink">
                    {point}
                  </li>
                ))}
              </ul>
            </Split>
          )}
        </div>

        {/* Where people decide: the product's human checkpoint on the inverse band (light in Night, night in Day), as Home's working
            principle is, with what the AI computes and what people decide joined by a trace */}
        {page.humanReview && (
          <section id="checkpoint" aria-labelledby="checkpoint-title" className="scheme-inverse bg-surface border-y border-rule section scroll-mt-16">
            <div className="container-x">
              <div className="grid lg:grid-cols-12 gap-x-10 gap-y-6" data-reveal>
                <h2 id="checkpoint-title" className="lg:col-span-4 h-sub text-ink">Where people decide</h2>
                <p className={`lg:col-span-8 max-w-3xl text-ink ${page.checkpoint ? "text-xl md:text-2xl leading-snug tracking-tight" : "text-2xl md:text-3xl leading-snug tracking-tight"}`}>
                  {page.humanReview}
                </p>
              </div>
              {page.checkpoint && (
                <ol className="mt-14 md:mt-20 grid gap-y-12 md:grid-cols-2 md:gap-x-16 lg:grid-cols-12 lg:gap-x-10" data-reveal>
                  {[
                    { word: "AI computes", tone: "text-computed", dot: "bg-computed", text: page.checkpoint.computes },
                    { word: "People decide", tone: "text-accent", dot: "bg-accent", text: page.checkpoint.decides },
                  ].map((step, i) => (
                    <li key={step.word} className={`relative pl-10 md:pl-0 md:pt-14 ${i === 0 ? "lg:col-start-5 lg:col-span-4" : "lg:col-span-4"}`}>
                      <span aria-hidden="true" className={`absolute left-0 top-2.5 md:top-0 w-3.5 h-3.5 rounded-full ring-4 ring-surface ${step.dot}`} />
                      {i === 0 && (
                        <span
                          aria-hidden="true"
                          className="trace absolute bg-field left-[6px] top-8 -bottom-10 w-px md:left-7 md:right-[-3.25rem] md:top-[6px] md:bottom-auto md:w-auto md:h-px lg:right-[-1.75rem]"
                          style={delay(300)}
                        />
                      )}
                      <h3 className={`text-3xl md:text-4xl font-display font-semibold tracking-[-0.03em] leading-[1.05] ${step.tone}`}>{step.word}</h3>
                      <p className="mt-4 max-w-sm text-body leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        )}

        <div className="container-x">
          {page.quote && (
            <figure className={`section-tight ${page.humanReview ? "" : "border-t border-rule"}`}>
              <blockquote className="max-w-4xl text-2xl md:text-4xl leading-snug tracking-tight text-ink">“{page.quote.text}”</blockquote>
              <figcaption className="mt-6 text-sm text-muted">
                {page.quote.name}, {page.quote.role}
              </figcaption>
            </figure>
          )}

          {/* The products either side of this one in the collection */}
          {neighbours.length > 0 && (
            <nav aria-labelledby="collection-title" className={`section-tight ${page.humanReview && !page.quote ? "" : "border-t border-rule"}`}>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10" data-reveal>
                <h2 id="collection-title" className="h-sub text-ink">Other products</h2>
                <Link to="/products" className="key-ghost">
                  All products <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              </div>
              <ul className="grid sm:grid-cols-2 gap-4">
                {neighbours.map(({ label, product }) => (
                  <li key={label} data-reveal>
                    <Link
                      to={productHref(product)}
                      style={hueStyle(projects.indexOf(product))}
                      className="group spotlight card card-link relative h-full overflow-hidden p-6 sm:p-8 flex items-start gap-5 hover:border-hue/50"
                    >
                      <ProductMark project={product} size="md" />
                      <span className="min-w-0 flex-1">
                        {/* Below 1024px the direction sits above the name, so the name keeps the card's width */}
                        <span className="lg:hidden mb-2 inline-flex items-center gap-1.5 text-sm text-muted group-hover:text-ink transition-colors">
                          {label === "Previous" && <Icon name="arrowLeft" className="w-4 h-4" />}
                          {label}
                          {label === "Next" && <Icon name="arrowRight" className="w-4 h-4" />}
                        </span>
                        <span className="block text-2xl font-display font-semibold tracking-tight text-ink [overflow-wrap:anywhere]">
                          {product.title}
                        </span>
                        <span className="block mt-1.5 text-sm text-body leading-relaxed">{product.summary}</span>
                      </span>
                      {/* From 1024px the direction sits on the card's outer edge: "Previous" before the mark, pointing back,
                          "Next" after the text */}
                      <span className={`hidden lg:inline-flex shrink-0 self-center items-center gap-1.5 text-sm text-muted group-hover:text-ink transition-colors ${label === "Previous" ? "order-first" : ""}`}>
                        {label === "Previous" && <Icon name="arrowLeft" className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />}
                        {label}
                        {label === "Next" && <Icon name="arrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Call to action: the page's close */}
          <PageCTA heading={`Want a demo of ${project.title}?`} topic={page.slug} procurement>
            We’d be glad to walk you through it and talk about how it could work for your organization.
          </PageCTA>
        </div>
      </article>

      <Lightbox project={project} current={current} onChange={setCurrent} onClose={() => setCurrent(null)} />
    </>
  );
};

export default ProductPage;
