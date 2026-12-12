import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import ContactForm from "../components/ContactForm";
import Icon, { type IconName } from "../components/Icon";
import { projects, TOTAL_SYSTEMS, type Project } from "../data/projects";
import { engagementSteps, solutions } from "../data/solutions";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";
import ProcurementLinks from "../components/ProcurementLinks";
import ResultValue from "../components/ResultValue";
import SystemsDisplay from "../components/SystemsDisplay";
import SectionHead from "../components/SectionHead";
import { CaptureSlot, EdgeCode, StatusTag } from "../components/SystemParts";
import { sysCode } from "../lib/systems";
import Readout from "../components/Readout";
import Backdrop from "../components/Backdrop";
import ProductCard from "../components/ProductCard";
import ServiceCard from "../components/ServiceCard";

// What a client can count on, each with the commitment it makes
const principles: { icon: IconName; title: string; response: string; desc: string }[] = [
  { icon: "serverStack", title: "Proven in production", response: "Every day", desc: "Our own platforms are used every day in higher education. We know what it takes to keep AI working after launch." },
  { icon: "clipboardCheck", title: "People stay in control", response: "Every system", desc: "AI suggests, people decide. Every system we build has a clear point where a person reviews the result." },
  { icon: "document", title: "Evidence, not black boxes", response: "Every result", desc: "Scores come with reasons and answers come with sources, so results can be checked and defended." },
  { icon: "shieldCheck", title: "Privacy and policy first", response: "From day one", desc: "We design around your organization's privacy, security and policy requirements from day one." },
];

// The sectors the products serve, shown where a client-logo wall would usually go (no client names without approval)
const sectorIcons: Record<Project["sector"], IconName> = {
  "Higher education": "library",
  "Civic services": "office",
  "Financial services": "chartBar",
};
const sectors = [...new Set(projects.map((p) => p.sector))];

// Counts and results come from src/data/projects.ts so the page stays in step with the product list
const inProduction = projects.filter((p) => p.sector === "Higher education" && !p.stage).length;
// The showcase opens on the product with a public live demo (Hey Markham, PRODUCT.md), which is also the featured case study
const featuredIndex = Math.max(0, projects.findIndex((p) => p.screenshots?.length && p.liveUrl));
const featured = projects[featuredIndex];
const others = projects.map((project, index) => ({ project, index })).filter(({ index }) => index !== featuredIndex);
const measuredResults = projects.flatMap((p) =>
  (p.productPage?.results ?? []).map((r) => ({ ...r, product: p.title, slug: p.productPage!.slug })),
);
const inNumbers: { value: string; label: string; product?: string; slug?: string }[] = [
  { value: String(inProduction), label: "platforms in daily use in higher education" },
  ...measuredResults,
];
const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);
const desktopCapture = (p: Project) => p.screenshots?.find((s) => s.device !== "phone");
const caseStudyHref = (p: Project) => (p.productPage ? `/products/${p.productPage.slug}` : "/products");

const Home = () => (
  <>
    <SEO
      title="AydenAIT - AI products and custom AI solutions, Toronto"
      description="AydenAIT is a Toronto AI product engineering company. We design, build and support AI products and custom AI solutions, and our platforms are in daily use in higher education. Book a free consultation."
      keywords="AI product engineering, custom AI development, AI development company Toronto, AI solutions for education, AI assistants, workflow automation, AI integration"
      ogUrl="https://aydenait.com"
      canonical="https://aydenait.com"
    />
    <StructuredData data={organizationSchema} />
    <StructuredData data={websiteSchema} />

    {/* Hero: the promise, then the products on a working showcase */}
    <section className="relative overflow-hidden">
      <Backdrop />
      <div className="relative max-w-6xl mx-auto px-4 pt-10 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-6 md:mb-8 flex justify-center">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-surface/70 px-4 py-1.5 text-sm text-body">
              <span aria-hidden="true" className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-live opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-live" />
              </span>
              {inProduction} platforms in daily use in higher education
            </span>
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.04] text-ink">
            AI that <span className="text-gradient">people can check</span>, built to run every day
          </h1>
          <p className="mt-6 md:mt-8 max-w-2xl mx-auto text-lg md:text-xl text-body leading-relaxed">
            AydenAIT designs, builds and supports AI systems for education, civic services and finance. Our grading,
            academic-integrity and workload platforms are used by faculty and staff in higher education, and we build
            the same kind of system for your organization.
          </p>
          <div className="mt-8 md:mt-10 flex flex-wrap justify-center gap-3">
            <BookingLink arrow className="key">Book a free consultation</BookingLink>
            <a href="#work" className="key-ghost">
              See our work <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Readout items={["Toronto", "30 min", "No commitment", "NDA available"]} className="mt-6 justify-center" />
        </div>

        <div className="mt-14 md:mt-20">
          <SystemsDisplay initial={featuredIndex} />
        </div>

        {/* Sectors, where a logo wall would usually go */}
        <div className="mt-14 md:mt-16 flex flex-col items-center gap-5">
          <p className="annun">Systems built for</p>
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {sectors.map((sector) => (
              <li key={sector} className="flex items-center gap-2.5 font-display font-bold text-lg text-body">
                <Icon name={sectorIcons[sector]} className="w-5 h-5 text-muted" />
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Results: the checkable proof, right under the promise */}
    <section aria-labelledby="in-numbers" className="py-16 md:py-20 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <h2 id="in-numbers" className="eyebrow mb-8">In numbers</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {inNumbers.map((r) => (
            <li key={r.label} className="card p-6 flex flex-col">
              <p className="text-4xl sm:text-3xl font-display font-bold tracking-tight text-ink whitespace-nowrap">
                <ResultValue value={r.value} />
              </p>
              <p className="mt-3 text-sm text-body leading-relaxed">{r.label}</p>
              {r.slug && (
                <Link to={`/products/${r.slug}`} className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong transition-colors">
                  {r.product} <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Work: the featured case study, then every other product, with room for the ones still to be published */}
    <section id="work" className="scroll-mt-20 py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead eyebrow="Our work" title="Products we designed, built and run">
          Every product below was designed, built and is supported by our team. The lessons from running them are what
          we bring to client projects.
        </SectionHead>

        {/* Featured */}
        {featured && (
          <article aria-labelledby="featured-title" className="card overflow-hidden grid lg:grid-cols-12 mb-4">
            <div className="lg:col-span-7 min-w-0 bg-glass border-b lg:border-b-0 lg:border-r border-rule p-3 sm:p-6 lg:p-8 flex flex-col justify-center">
              <div className="relative aspect-[16/10] rounded-xl border border-rule overflow-hidden bg-surface">
                {desktopCapture(featured) ? (
                  <img
                    src={desktopCapture(featured)!.src}
                    srcSet={desktopCapture(featured)!.srcSet}
                    sizes="(min-width: 1024px) 600px, calc(100vw - 3rem)"
                    width={1440}
                    height={900}
                    alt={desktopCapture(featured)!.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                ) : (
                  <CaptureSlot title={featured.title} className="absolute inset-0" />
                )}
              </div>
              <EdgeCode
                index={featuredIndex}
                screen={desktopCapture(featured) ? 1 : undefined}
                illustration={desktopCapture(featured)?.illustration}
                className="mt-3 px-1"
              />
            </div>
            <div className="lg:col-span-5 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="annun">Featured · {featured.sector}</span>
                <StatusTag project={featured} />
              </div>
              <h3 id="featured-title" className="text-3xl md:text-4xl font-display font-bold tracking-tight text-ink">{featured.title}</h3>
              <p className="mt-3 text-lg text-body leading-relaxed">{featured.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-body">
                    <Icon name="check" className="w-5 h-5 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              {featured.disclaimer && <p className="mt-5 text-xs text-muted">{featured.disclaimer}</p>}
              <div className="mt-auto pt-8 flex flex-wrap gap-3">
                {featured.productPage && (
                  <Link to={caseStudyHref(featured)} className="key">
                    View case study <Icon name="arrowRight" className="w-4 h-4" />
                    <span className="sr-only">: {featured.title}</span>
                  </Link>
                )}
                {featured.liveUrl && (
                  <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost">
                    Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                    <span className="sr-only"> (opens {new URL(featured.liveUrl).host} in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Every other product */}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {others.map(({ project }) => (
            <li key={project.title}>
              <ProductCard project={project} />
            </li>
          ))}
          {reserved > 0 && (
            <li className="rounded-2xl border border-dashed border-rule p-6 sm:p-8 flex flex-col justify-center min-h-64">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                SYS {sysCode(projects.length)}–{String(TOTAL_SYSTEMS).padStart(2, "0")}
              </span>
              <p className="mt-3 text-xl font-display font-bold tracking-tight text-ink">
                {reserved === 1 ? "One more system" : `${reserved} more systems`}
              </p>
              <p className="mt-2 text-sm text-body leading-relaxed">
                Systems we have built, shown here once they are approved for publication.
              </p>
            </li>
          )}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link to="/products" className="key-ghost">
            Every product in detail <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* What we can build */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead eyebrow="Services" title="What we can build for you">
          Each solution below is based on systems we have already built, and can be adapted to your organization.
        </SectionHead>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {solutions.map((item) => (
            <li key={item.slug}>
              <ServiceCard service={item} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-body">
          Have a different use case in mind?{" "}
          <a href="#lead-capture" className="link font-semibold">Send us a message</a>{" "}
          for an objective assessment of whether AI is the right fit.
        </p>
      </div>
    </section>

    {/* Process: four stages, and the client decides at each one */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead eyebrow="Process" title="How a project works">
          No in-house AI team or detailed specification is required. We start from one defined problem and a practical
          pilot, and you decide at each stage whether to go further.
        </SectionHead>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {engagementSteps.map((step, index) => (
            <li key={step.title} className="card p-6">
              <div aria-hidden="true" className="flex gap-1 mb-6">
                {engagementSteps.map((s, k) => (
                  <span key={s.title} className={`h-1 flex-1 rounded-full ${k <= index ? "bg-accent" : "bg-rule"}`} />
                ))}
              </div>
              <span className="font-mono text-xs text-muted">Step {sysCode(index)}</span>
              <h3 className="mt-2 text-lg font-display font-bold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-body">
            <span className="font-semibold text-ink">You decide at each stage</span> whether to go further.
          </p>
          <BookingLink arrow className="key self-start sm:self-auto">Book a free consultation</BookingLink>
        </div>
      </div>
    </section>

    {/* Trust: where people decide, what we commit to, and what procurement needs */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead eyebrow="Why trust us" title="What you can count on" />
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 card p-6 md:p-8 flex flex-col">
            <h3 className="text-2xl font-display font-bold tracking-tight text-ink">
              The system does the calculations; people make the decisions
            </h3>
            <dl className="mt-8">
              <div className="rounded-xl border border-computed/30 bg-computed/5 p-4">
                <dt className="annun text-computed">AI computes</dt>
                <dd className="mt-1.5 text-sm text-body leading-relaxed">Suggests a score, flags a case or drafts an answer, with its reasons and sources.</dd>
              </div>
              <div aria-hidden="true" className="flex justify-center py-1.5">
                <span className="w-px h-6 bg-field" />
              </div>
              <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
                <dt className="annun text-accent">People decide</dt>
                <dd className="mt-1.5 text-sm text-body leading-relaxed">A person reviews the result and the evidence behind it before it counts.</dd>
              </div>
            </dl>
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {principles.map((item) => (
              <li key={item.title} className="card p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl border border-rule bg-glass">
                    <Icon name={item.icon} className="w-5 h-5 text-ink" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">{item.response}</span>
                </div>
                <h3 className="mt-5 text-lg font-display font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-body leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-12 card p-6">
            <ProcurementLinks />
          </div>
        </div>
      </div>
    </section>

    {/* Lead capture: the free consultation (step 01), by booking a time or sending a message */}
    <section id="lead-capture" className="scroll-mt-24 py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl border border-rule bg-surface">
          <div aria-hidden="true" className="absolute inset-0 cta-glow pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-10 p-6 sm:p-10 lg:p-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">Free consultation</p>
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] text-ink mb-6">Start with a free consultation</h2>
              <p className="text-lg text-body leading-relaxed mb-8">
                We review your current processes and data, then identify where AI can deliver practical value and what
                implementation would involve.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "AI opportunities specific to your institution or business",
                  "Realistic effort, cost and risk for each option",
                  "An actionable plan you can carry out with or without us",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-body">
                    <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
              {BOOKING_URL && <BookingLink className="key mb-6">Book a 30-minute call</BookingLink>}
              <p className="text-body">
                {BOOKING_URL ? "Or send us a message, email " : "Send us a message, email "}
                <a href="mailto:contact@aydenait.com" className="link">contact@aydenait.com</a> or call{" "}
                <a href="tel:+12898599523" className="link whitespace-nowrap">(289) 859-9523</a>.
              </p>
              <Readout items={["30 min", "No commitment", "NDA available"]} className="mt-6" />
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-rule bg-paper p-6 md:p-8">
                <ContactForm
                  source="assessment"
                  submitLabel="Send message"
                  messagePlaceholder="What would you like AI to help with? For example, grading, integrity reviews, scheduling or answering questions."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Home;
