import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import ContactForm from "../components/ContactForm";
import Icon, { type IconName } from "../components/Icon";
import { projects, type Project } from "../data/projects";
import { buildServices, consultingService, engagementSteps } from "../data/solutions";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";
import ProcurementLinks from "../components/ProcurementLinks";
import ResultValue from "../components/ResultValue";
import SectionHead from "../components/SectionHead";
import Readout from "../components/Readout";
import SignalField from "../components/SignalField";
import ProductExplorer from "../components/ProductExplorer";
import { FeaturedProduct, HeroStage } from "../components/ProductStage";
import { sectors } from "../lib/systems";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// What every system does, in order: the company's working principle
const checkpointSteps = [
  { word: "AI computes", tone: "text-computed", dot: "bg-computed", desc: "Suggests a score, flags a case or drafts an answer, with its reasons and sources." },
  { word: "Evidence shown", tone: "text-ink", dot: "bg-ink", desc: "Scores come with reasons and answers come with sources, so results can be checked and defended." },
  { word: "People decide", tone: "text-accent", dot: "bg-accent", desc: "A person reviews the result and the evidence behind it before it counts." },
];


// What a client can count on beyond the checkpoint itself
const commitments = [
  { title: "Built to run", desc: "We build and support our own platforms, so we design for what it takes to keep AI working long after launch." },
  { title: "Privacy and policy first", desc: "We design around your organization's privacy, security and policy requirements from day one." },
  { title: "You own what we build", desc: "Clear documentation and knowledge transfer, so your team can run and extend the system without depending on us." },
];

// The sectors the products serve, shown where a client-logo wall would usually go (no client names without approval)
const sectorIcons: Record<Project["sector"], IconName> = {
  "Higher education": "library",
  "Civic services": "office",
  "Financial services": "chartBar",
};

// Every measured result from src/data/projects.ts, so the page stays in step with the product list. A trailing
// "(how it was measured)" in a label is set apart as the method note.
const inNumbers = projects.flatMap((p) =>
  (p.productPage?.results ?? []).map((r) => {
    const match = r.label.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    return { value: r.value, claim: match ? match[1] : r.label, method: match?.[2], product: p.title, slug: p.productPage!.slug };
  }),
);

const Home = () => (
  <>
    <SEO
      title="AydenAIT Solutions - AI consulting, products and custom AI, Toronto"
      description="AydenAIT Solutions is a Toronto AI consulting and product engineering company. We advise on AI, and design, build and support AI products and custom AI solutions for higher education, civic services, finance and business. Book a free consultation."
      keywords="AI consulting Toronto, AI strategy, AI readiness assessment, AI product engineering, custom AI development, AI development company Toronto, AI solutions for education, AI assistants, workflow automation, AI integration"
      ogUrl="https://aydenait.com"
      canonical="https://aydenait.com"
    />
    <StructuredData data={organizationSchema} />
    <StructuredData data={websiteSchema} />

    {/* Hero: the promise, then a real answer being checked, on the night stage */}
    <section className="scheme-night relative overflow-hidden bg-paper -mt-16 pt-16">
      <SignalField />
      <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
      <div className="relative container-x pt-16 sm:pt-24 lg:pt-28 text-center">
        <h1 className="h-hero text-ink max-w-5xl mx-auto">
          AI that people can check, <span className="text-body">built to run every day</span>
        </h1>
        <p className="mt-7 max-w-2xl mx-auto lead">
          We advise on AI, then design, build and support systems that show their sources and leave the decision to a
          person, for higher education, civic services, finance and business.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <BookingLink arrow className="key">Book a free consultation</BookingLink>
          <a href="#products" className="key-ghost">
            Explore our products <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
          </a>
        </div>
        <Readout items={["Toronto", "30 min", "No commitment", "NDA available"]} className="mt-8 justify-center" />
      </div>

      <div className="relative container-x mt-16 md:mt-20">
        <HeroStage />
      </div>

      {/* Where a logo wall would go: the sectors we build for */}
      <div className="relative container-x mt-16 md:mt-20 pb-16 md:pb-20">
        <div className="border-t border-rule pt-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
          <p className="text-sm text-muted shrink-0">Products built for</p>
          <ul aria-label="Sectors" className="flex flex-wrap gap-x-10 gap-y-4">
            {sectors.map((sector) => (
              <li key={sector} className="flex items-center gap-2.5 text-lg font-display font-semibold tracking-tight text-body">
                <Icon name={sectorIcons[sector]} className="w-5 h-5 text-muted" />
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    {/* The company in one statement and three parts */}
    <section aria-labelledby="company" className="section">
      <div className="container-x">
        <h2 id="company" className="max-w-4xl h-section text-ink" data-reveal>
          An AI product engineering company. <span className="text-muted">We build AI that does real work, and we design every system so a person stays in charge of it.</span>
        </h2>
      </div>
    </section>

    {/* The featured product, on the night stage in its own hue */}
    <section aria-label="Featured product" className="scheme-night relative overflow-hidden bg-paper section">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
      <div className="relative container-x">
        <FeaturedProduct showResult={false} />
      </div>
    </section>

    {/* The whole collection, explored */}
    <section id="products" aria-labelledby="products-title" className="scroll-mt-20 section">
      <div className="container-x">
        <SectionHead id="products-title" title="The product collection">
          AI products designed, built and supported by AydenAIT. Each keeps a person in charge of the decisions that
          matter. Choose one to see it.
        </SectionHead>
        <div data-reveal>
          <ProductExplorer idPrefix="home-products" />
        </div>
        <div className="mt-14 flex justify-center">
          <Link to="/products" className="key-ghost">
            See every product <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* The working principle, on a light band in both themes */}
    <section aria-labelledby="checkpoint" className="scheme-day bg-surface border-y border-rule section">
      <div className="container-x">
        <h2 id="checkpoint" className="max-w-4xl h-section text-ink" data-reveal>
          The system does the calculations; people make the decisions
        </h2>
        <ol className="mt-16 md:mt-24 grid gap-y-12 md:grid-cols-3 md:gap-x-12" data-reveal>
          {checkpointSteps.map((step, i) => (
            <li key={step.word} className="relative pl-10 md:pl-0 md:pt-14">
              {/* The trace that joins the steps: down the left on phones, across the top from 768px; drawn in on reveal */}
              <span aria-hidden="true" className={`absolute left-0 top-2.5 md:top-0 w-3.5 h-3.5 rounded-full ring-4 ring-surface ${step.dot}`} />
              {i < checkpointSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="trace absolute bg-field left-[6px] top-8 -bottom-10 w-px md:left-7 md:right-[-2.25rem] md:top-[6px] md:bottom-auto md:w-auto md:h-px"
                  style={delay(300 + i * 350)}
                />
              )}
              <p className={`text-3xl md:text-4xl lg:text-[2.75rem] font-display font-semibold tracking-[-0.03em] leading-[1.05] md:whitespace-nowrap ${step.tone}`}>{step.word}</p>
              <p className="mt-4 max-w-xs text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Results: each figure as a sentence, with how it was measured */}
    {inNumbers.length > 0 && (
      <section aria-labelledby="in-numbers" className="section">
        <div className="container-x">
          <SectionHead id="in-numbers" title="Measured, not promised">
            Figures from our own internal benchmarks and the public demo, each with how it was measured.
          </SectionHead>
          <ul className="border-t border-rule">
            {inNumbers.map((r, i) => (
              <li key={r.claim} className="grid md:grid-cols-12 gap-x-10 gap-y-3 py-9 md:py-12 border-b border-rule md:items-baseline" data-reveal style={delay(i * 100)}>
                <p className="md:col-span-3 text-6xl md:text-7xl font-display font-semibold tracking-[-0.04em] leading-none text-ink whitespace-nowrap">
                  <ResultValue value={r.value} />
                </p>
                <div className="md:col-span-6">
                  <p className="text-xl md:text-2xl text-ink leading-snug tracking-tight">{r.claim}</p>
                  {r.method && <p className="mt-2 font-mono text-xs text-muted">{r.method}</p>}
                </div>
                <Link to={`/products/${r.slug}`} className="md:col-span-3 md:justify-self-end action">
                  {r.product} <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}

    {/* How we can help: advice first, then what we build */}
    <section aria-labelledby="help" className="section border-t border-rule">
      <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28" data-reveal>
            <h2 id="help" className="h-section text-ink">How we can help</h2>
            <p className="mt-6 text-lg text-body leading-relaxed">
              Advice when you are deciding what to do with AI, and engineering when you are ready to build. Each build
              service is based on a product we have already built.
            </p>
            <Link to="/services" className="mt-8 key-ghost">
              All services <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-8 min-w-0">
          <Link to={`/services/${consultingService.slug}`} className="group spotlight block rounded-2xl border border-rule bg-surface p-7 md:p-9 transition-colors hover:border-field" data-reveal>
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="h-sub text-ink">{consultingService.title}</h3>
                <p className="mt-3 max-w-xl text-body leading-relaxed">{consultingService.desc}</p>
              </div>
              <Icon name="arrowUpRight" className="w-5 h-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </div>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {consultingService.useCases.map((u) => (
                <li key={u.title} className="flex gap-3 text-sm text-ink font-medium">
                  <Icon name="check" className="w-4 h-4 shrink-0 mt-0.5 text-accent" />
                  {u.title}
                </li>
              ))}
            </ul>
          </Link>
          <ul className="mt-6 border-t border-rule">
            {buildServices.map((item) => (
              <li key={item.slug} className="border-b border-rule" data-reveal>
                <Link to={`/services/${item.slug}`} className="group grid grid-cols-[auto_1fr_auto] gap-x-5 py-6 md:py-7">
                  <Icon name={item.icon} className="w-5 h-5 mt-1 text-muted group-hover:text-ink transition-colors" />
                  <span className="min-w-0">
                    <span className="block text-lg font-display font-semibold tracking-tight text-ink">{item.title}</span>
                    <span className="block mt-1.5 text-body leading-relaxed">{item.desc}</span>
                    <span className="block mt-2 text-sm text-muted">{item.proof}</span>
                  </span>
                  <Icon name="arrowRight" className="w-5 h-5 mt-1 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-body">
            Have a different use case in mind?{" "}
            <a href="#lead-capture" className="link">Send us a message</a> for an objective assessment of whether AI is
            the right fit.
          </p>
        </div>
      </div>
    </section>

    {/* Process: four stages, and the client decides at each one; then what a client can count on */}
    <section aria-labelledby="process" className="section border-t border-rule">
      <div className="container-x">
        <SectionHead id="process" title="How a project works">
          No in-house AI team or detailed specification is required. We start from one defined problem and a practical
          pilot, and you decide at each stage whether to go further.
        </SectionHead>
        <ol className="grid gap-y-10 md:grid-cols-4 md:gap-x-8" data-reveal>
          {engagementSteps.map((step, i) => (
            <li key={step.title} className="relative pl-10 md:pl-0 md:pt-12">
              <span aria-hidden="true" className={`absolute left-0.5 top-1.5 md:left-0 md:top-0 w-3 h-3 rounded-full ring-4 ring-paper ${i === 0 ? "bg-accent" : "bg-field"}`} />
              {i < engagementSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="trace absolute bg-rule left-[7px] top-7 -bottom-9 w-px md:left-6 md:right-[-2rem] md:top-[5px] md:bottom-auto md:w-auto md:h-px"
                  style={delay(200 + i * 250)}
                />
              )}
              <p className="font-mono text-xs text-muted">Stage {i + 1}</p>
              <h3 className="mt-2 text-lg font-display font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-2xl border border-rule bg-surface px-6 py-5" data-reveal>
          <p className="text-body">
            <span className="font-semibold text-ink">You decide at each stage</span> whether to go further.
          </p>
          <BookingLink arrow className="key self-start sm:self-auto">Book a free consultation</BookingLink>
        </div>

        <div className="mt-20 md:mt-28 grid md:grid-cols-3 gap-x-10 gap-y-10">
          {commitments.map((item, i) => (
            <div key={item.title} className="border-t border-rule pt-7" data-reveal style={delay(i * 120)}>
              <h3 className="text-xl font-display font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-3 text-body leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <ProcurementLinks className="mt-12" />
      </div>
    </section>

    {/* Lead capture: the free consultation, by booking a time or sending a message, on the night stage */}
    <section id="lead-capture" aria-labelledby="consult" className="scheme-night relative overflow-hidden bg-paper scroll-mt-16 section">
      <div aria-hidden="true" className="absolute inset-0 dot-grid pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
      <div className="relative container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5" data-reveal>
          <h2 id="consult" className="h-section text-ink">Start with a free consultation</h2>
          <p className="mt-6 text-lg text-body leading-relaxed">
            We review your current processes and data, then identify where AI can deliver practical value and what
            implementation would involve.
          </p>
          <ul className="mt-8 space-y-3">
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
          {BOOKING_URL && <BookingLink className="key mt-9">Book a free consultation</BookingLink>}
          <p className="mt-6 text-body">
            {BOOKING_URL ? "Or send us a message, email " : "Send us a message, email "}
            <a href="mailto:contact@aydenait.com" className="link">contact@aydenait.com</a> or call{" "}
            <a href="tel:+12898599523" className="link whitespace-nowrap">(289) 859-9523</a>.
          </p>
          <Readout items={["30 min", "No commitment", "NDA available"]} className="mt-6" />
        </div>

        <div className="lg:col-span-7" data-reveal style={delay(120)}>
          <div className="rounded-2xl border border-rule bg-surface p-6 md:p-8">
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
