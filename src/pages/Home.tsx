import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import ContactForm from "../components/ContactForm";
import Icon from "../components/Icon";
import { projects } from "../data/projects";
import { engagementSteps, solutions } from "../data/solutions";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";
import ProcurementLinks from "../components/ProcurementLinks";
import ResultValue from "../components/ResultValue";

const principles = [
  { title: "Proven in production", desc: "Our own platforms are used every day in higher education. We know what it takes to keep AI working after launch." },
  { title: "People stay in control", desc: "AI suggests, people decide. Every system we build has a clear point where a person reviews the result." },
  { title: "Evidence, not black boxes", desc: "Scores come with reasons and answers come with sources, so results can be checked and defended." },
  { title: "Privacy and policy first", desc: "We design around your organization's privacy, security and policy requirements from day one." },
];

// Counts and results come from src/data/projects.ts so the hero stays in step with the product list
const inProduction = projects.filter((p) => p.sector === "Higher education" && !p.stage).length;
const featured = projects.find((p) => p.screenshots?.length && p.liveUrl);
// The featured product has its own block, so the rows below list every other product once.
// Products outside higher education share one row, headed by the sectors actually in it.
const others = projects.filter((p) => p !== featured && p.sector !== "Higher education");
const productRows = [
  { heading: "Higher education", items: projects.filter((p) => p !== featured && p.sector === "Higher education") },
  { heading: [...new Set(others.map((p) => p.sector))].join(" and "), items: others },
].filter((row) => row.items.length > 0);
const featuredHost = featured?.liveUrl ? new URL(featured.liveUrl).host : undefined;
const measuredResults = projects.flatMap((p) =>
  (p.productPage?.results ?? []).map((r) => ({ ...r, product: p.title, slug: p.productPage!.slug })),
);
// Shown right under the hero: the platform count plus every published result, each linked to its product
const inNumbers: { value: string; label: string; product?: string; slug?: string }[] = [
  { value: String(inProduction), label: "platforms in daily use in higher education" },
  ...measuredResults,
];
const primaryButton = "px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors";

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
    {/* Hero */}
    <section className="relative overflow-hidden bg-paper">
      <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-accent mb-5">AI products and custom AI solutions · Toronto</p>
            <h1 className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-ink leading-[1.05] mb-6">
              AI that people can check, built to run every day
            </h1>
            <p className="text-xl text-body leading-relaxed mb-8">
              AydenAIT designs, builds and supports AI systems for education, civic services and finance. Our grading,
              academic-integrity and workload platforms are used by faculty and staff in higher education, and we build
              the same kind of system for your organization.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <BookingLink arrow className={primaryButton}>Book a free consultation</BookingLink>
              <a href="#products" className="font-semibold text-ink hover:text-accent transition-colors">
                Explore our products <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Live product in a browser window */}
          {featured?.screenshots && (
            <div className="lg:col-span-6">
              <figure className="rounded-xl overflow-hidden border border-rule bg-surface">
                <div className="flex items-center gap-2 px-4 h-9 border-b border-rule">
                  <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                  <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                  <span className="w-2.5 h-2.5 rounded-full bg-rule" />
                  <span className="mx-auto px-4 py-0.5 rounded-md bg-surface text-xs text-muted">{featuredHost}</span>
                </div>
                <img src={featured.screenshots[0].src} srcSet={featured.screenshots[0].srcSet} sizes="(min-width: 1024px) 540px, 100vw" width={1440} height={900} alt={featured.screenshots[0].alt} className="w-full aspect-[16/10] object-cover object-top" />
              </figure>
              <p className="mt-4 text-sm text-muted">
                <span className="text-ink font-semibold">{featured.title}</span>
                {featured.stage && <> <span className="text-xs font-semibold px-2 py-0.5 rounded-full border border-mark-ink/20 bg-mark text-mark-ink">{featured.stage}</span></>}
                {", "}{featured.summary.charAt(0).toLowerCase() + featured.summary.slice(1, -1)}.{" "}
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-accent/40 underline-offset-4 hover:decoration-current text-accent hover:text-accent-strong transition-colors">
                  Try it live <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          )}
        </div>

        {/* The checkable proof, right under the promise */}
        <div className="grid lg:grid-cols-12 gap-6 mt-16 pt-10 border-t border-rule">
          <h2 className="lg:col-span-4 text-sm font-medium text-muted">In numbers</h2>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
            {inNumbers.map((r) => (
              <li key={r.label}>
                <p className="text-3xl font-display font-semibold tracking-tight tabular-nums text-ink mb-2"><ResultValue value={r.value} /></p>
                <p className="text-sm text-body leading-relaxed">
                  {r.label}
                  {r.slug ? (
                    <>
                      .{" "}
                      <Link to={`/products/${r.slug}`} className="underline decoration-accent/40 underline-offset-4 hover:decoration-current text-accent hover:text-accent-strong transition-colors">{r.product}</Link>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* Products */}
    <section id="products" className="scroll-mt-20 py-20 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="lg:col-span-4 text-sm font-medium text-muted">Our products</p>
          <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-ink mb-4">We build our own AI platforms first</h2>
            <p className="text-body max-w-2xl">
              Every product below was designed, built and is supported by our team. The lessons from running them are
              what we bring to client projects.
            </p>
          </div>
        </div>

        {/* Featured: the product with a public live demo */}
        {featured?.productPage && (
          <div className="grid lg:grid-cols-12 gap-6 py-8 border-t border-rule">
            <h3 className="lg:col-span-4 text-lg font-semibold text-ink">Featured</h3>
            <div className="lg:col-span-8 rounded-xl p-6 md:p-8 bg-surface border border-rule">
              <p className="text-xs font-medium text-muted mb-2">{featured.sector}</p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
                <span className="text-2xl font-display font-semibold text-ink">{featured.title}</span>
                {featured.stage && (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full border border-mark-ink/20 bg-mark text-mark-ink">{featured.stage}</span>
                )}
              </p>
              <p className="text-body leading-relaxed mb-3">{featured.summary}</p>
              <p className="text-body leading-relaxed mb-6">{featured.desc}</p>
              <ul className="grid sm:grid-cols-3 gap-4 mb-8">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-body leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                  Try the {featured.stage?.toLowerCase() ?? "live site"} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens {featuredHost} in a new tab)</span>
                </a>
                <Link to={`/products/${featured.productPage.slug}`} className="font-semibold text-ink hover:text-accent transition-colors">
                  How it works <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {productRows.map((row) => (
          <div key={row.heading} className="grid lg:grid-cols-12 gap-6 py-8 border-t border-rule">
            <h3 className="lg:col-span-4 text-lg font-semibold text-ink">{row.heading}</h3>
            <ul className={`lg:col-span-8 grid gap-4 ${row.items.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {row.items.map((project) => (
                <li key={project.title}>
                  <Link
                    to={project.productPage ? `/products/${project.productPage.slug}` : "/products"}
                    className="group flex flex-col h-full rounded-xl p-6 bg-surface border border-rule hover:border-accent hover:bg-surface transition-colors"
                  >
                    {row.heading !== project.sector && (
                      <span className="text-xs font-medium text-muted mb-2">{project.sector}</span>
                    )}
                    <span className="flex items-center gap-2 mb-2">
                      <span className="text-lg font-semibold text-ink">{project.title}</span>
                      {project.stage && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full border border-mark-ink/20 bg-mark text-mark-ink">{project.stage}</span>
                      )}
                    </span>
                    <span className="text-sm text-body leading-relaxed mb-4">{project.summary}</span>
                    <span className="mt-auto text-sm font-semibold text-accent group-hover:text-accent-strong transition-colors">
                      Learn more <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>
    </section>

    {/* What we can build */}
    <section className="py-20 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="lg:col-span-4 text-sm font-medium text-muted">Services</p>
          <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-ink mb-4">What we can build for you</h2>
            <p className="text-body max-w-2xl">
              Each solution below is based on systems we have already built, and can be adapted to your organization.
            </p>
          </div>
        </div>
        <div className="grid lg:grid-cols-12 gap-6">
          <ul className="lg:col-start-5 lg:col-span-8 divide-y divide-rule border-y border-rule">
            {solutions.map((item) => (
              <li key={item.slug}>
                <Link to={`/services/${item.slug}`} className="group grid sm:grid-cols-[3rem_1fr_2rem] gap-x-2 gap-y-3 py-7">
                  <Icon name={item.icon} className="w-5 h-5 text-accent mt-1.5" />
                  <span>
                    <span className="block text-xl font-semibold text-ink group-hover:text-accent transition-colors mb-2">{item.title}</span>
                    <span className="block text-body leading-relaxed mb-2">{item.desc}</span>
                    <span className="block text-sm text-accent">{item.proof}</span>
                  </span>
                  <span className="hidden sm:block text-right text-muted group-hover:text-accent group-hover:translate-x-1 transition" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="lg:col-start-5 lg:col-span-8 mt-6 text-body">
            Have a different use case in mind?{" "}
            <a href="#lead-capture" className="underline decoration-accent/40 underline-offset-4 hover:decoration-current text-accent font-semibold hover:text-accent-strong transition-colors">
              Send us a message
            </a>{" "}
            for an objective assessment of whether AI is the right fit.
          </p>
        </div>
      </div>
    </section>

    {/* How a project works */}
    <section className="py-20 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="lg:col-span-4 text-sm font-medium text-muted">Process</p>
          <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-ink mb-4">How a project works</h2>
            <p className="text-body max-w-2xl">
              No in-house AI team or detailed specification is required. We start from one defined problem and a
              practical pilot, and you decide at each stage whether to go further.
            </p>
          </div>
        </div>
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Stacked on phones, two by two on tablets, one row (a timeline) on desktop */}
          <ol className="lg:col-start-5 lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 mb-10">
            {engagementSteps.map((step, index) => (
              <li key={step.title} className="border-t border-rule pt-5">
                <span className="block font-display text-lg font-semibold tabular-nums text-accent mb-3">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-body leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
          <div className="lg:col-start-5 lg:col-span-8 pt-8 border-t border-rule">
            <BookingLink arrow className={`inline-block ${primaryButton}`}>Book a free consultation</BookingLink>
          </div>
        </div>
      </div>
    </section>

    {/* What you can count on */}
    <section className="py-20 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-6">
        <p className="lg:col-span-4 text-sm font-medium text-muted">Our approach</p>
        <div className="lg:col-span-8">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-ink mb-10">What you can count on</h2>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mb-12">
            {principles.map((item) => (
              <div key={item.title} className="border-t border-rule pt-5">
                <dt className="text-lg font-semibold text-ink mb-2">{item.title}</dt>
                <dd className="text-body leading-relaxed">{item.desc}</dd>
              </div>
            ))}
          </dl>
          <ProcurementLinks className="pt-6 border-t border-rule" />
        </div>
      </div>
    </section>

    {/* Lead capture: the free consultation (step 01), by booking a time or sending a message */}
    <section id="lead-capture" className="scroll-mt-24 relative overflow-hidden py-20 bg-paper border-t border-rule">
      <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-accent mb-4">Complimentary · No obligation</p>
          <h2 className="text-4xl md:text-5xl font-display font-semibold tracking-tight text-ink mb-6">Start with a free consultation</h2>
          <p className="text-lg text-body leading-relaxed mb-8">
            We review your current processes and data, then identify where AI can deliver practical value and what
            implementation would involve.
          </p>
          <ul className="divide-y divide-rule border-y border-rule mb-8">
            {[
              "AI opportunities specific to your institution or business",
              "Realistic effort, cost and risk for each option",
              "An actionable plan you can carry out with or without us",
            ].map((point) => (
              <li key={point} className="flex gap-3 py-3 text-body">
                <span className="text-accent" aria-hidden="true">→</span>
                {point}
              </li>
            ))}
          </ul>
          {BOOKING_URL && (
            <BookingLink className={`inline-block mb-6 ${primaryButton}`}>Book a 30-minute call</BookingLink>
          )}
          <p className="text-body">
            {BOOKING_URL ? "Or send us a message, email " : "Send us a message, email "}
            <a href="mailto:contact@aydenait.com" className="underline decoration-accent/40 underline-offset-4 hover:decoration-current text-ink hover:text-accent transition-colors">contact@aydenait.com</a>{" "}
            or call{" "}
            <a href="tel:+12898599523" className="underline decoration-accent/40 underline-offset-4 hover:decoration-current text-ink hover:text-accent transition-colors whitespace-nowrap">(289) 859-9523</a>.
          </p>
          <p className="mt-6 text-sm text-muted">30-minute consultation · No commitment required · NDA available</p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl p-6 md:p-10 bg-surface border border-rule">
            <ContactForm
              source="assessment"
              submitLabel="Send message"
              messagePlaceholder="What would you like AI to help with? For example, grading, integrity reviews, scheduling or answering questions."
            />
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Home;
