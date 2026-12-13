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
import ProductCarousel from "../components/ProductCarousel";
import SectionHead from "../components/SectionHead";
import Readout from "../components/Readout";
import Backdrop from "../components/Backdrop";
import ServiceCard, { ConsultingCard } from "../components/ServiceCard";
import { EdgeCode } from "../components/SystemParts";

// The proof in the hero: the one real capture marked `proof` in src/data/projects.ts (a result with its evidence),
// shown with its product's own computes/decides checkpoint beside it
const proofProject = projects.find((p) => p.screenshots?.some((s) => s.proof));
const proofShot = proofProject?.screenshots?.find((s) => s.proof);
// Its screen number, counted the way the product page's gallery counts (desktop captures first, then phones)
const proofScreen = (() => {
  const shots = proofProject?.screenshots ?? [];
  const ordered = [...shots.filter((s) => s.device !== "phone"), ...shots.filter((s) => s.device === "phone")];
  return ordered.indexOf(proofShot!) + 1;
})();

// What every system does, in order: the company's working principle, set as the page's centrepiece
const checkpointSteps = [
  { word: "AI computes", tone: "text-computed", mark: "border-computed", desc: "Suggests a score, flags a case or drafts an answer, with its reasons and sources." },
  { word: "Evidence shown", tone: "text-ink", mark: "border-field", desc: "Scores come with reasons and answers come with sources, so results can be checked and defended." },
  { word: "People decide", tone: "text-accent", mark: "border-accent", desc: "A person reviews the result and the evidence behind it before it counts." },
];

// What a client can count on beyond the checkpoint itself
const commitments = [
  { title: "Built to run", response: "After launch", desc: "We build and support our own platforms, so we design for what it takes to keep AI working long after launch." },
  { title: "Privacy and policy first", response: "From day one", desc: "We design around your organization's privacy, security and policy requirements from day one." },
];

// The sectors the products serve, shown where a client-logo wall would usually go (no client names without approval)
const sectorIcons: Record<Project["sector"], IconName> = {
  "Higher education": "library",
  "Civic services": "office",
  "Financial services": "chartBar",
};
const sectors = [...new Set(projects.map((p) => p.sector))];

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

    {/* Hero: the promise on the left, and on the right a real answer being checked */}
    <section className="relative overflow-hidden">
      <Backdrop />
      <div className="relative max-w-6xl mx-auto px-4 pt-10 md:pt-16 pb-16 md:pb-24 grid lg:grid-cols-12 gap-x-10 gap-y-14 lg:items-center">
        <div className="lg:col-span-7">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.04] text-ink">
            AI that <span className="text-gradient">people can check</span>, built to run every day
          </h1>
          <p className="mt-6 md:mt-8 max-w-xl text-lg md:text-xl text-body leading-relaxed">
            We advise on AI, then design, build and support systems that show their sources and leave the decision to a
            person, for higher education, civic services, finance and business.
          </p>
          <div className="mt-8 md:mt-10 flex flex-wrap gap-3">
            <BookingLink arrow className="key">Book a free consultation</BookingLink>
            <a href="#work" className="key-ghost">
              See our products <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Readout items={["Toronto", "30 min", "No commitment", "NDA available"]} className="mt-7" />
        </div>

        {proofProject && proofShot && proofProject.productPage?.checkpoint && (
          <figure className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="relative w-64 sm:w-72">
              {/* The phone: its top, where the question, the answer and the sources are */}
              <div className="rounded-[2rem] border border-rule bg-surface p-2">
                <div className="relative aspect-[1080/2000] overflow-hidden rounded-[1.5rem] bg-glass">
                  <img
                    src={proofShot.src}
                    srcSet={proofShot.srcSet}
                    sizes="(min-width: 640px) 272px, 240px"
                    width={proofShot.width}
                    height={proofShot.height}
                    alt={proofShot.alt}
                    fetchPriority="high"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              {/* What the AI did and where people decide, beside the part of the screen each refers to. On wide
                  screens they overlap the phone's frame; below 1024px they follow it. */}
              <dl className="mt-4 grid gap-3 lg:mt-0">
                <div className="rounded-xl border border-computed/40 bg-surface p-3.5 lg:absolute lg:top-[24%] lg:right-[calc(100%-1rem)] lg:w-56">
                  <dt className="annun text-computed">AI computes</dt>
                  <dd className="mt-1 text-sm text-body leading-snug">{proofProject.productPage.checkpoint.computes}</dd>
                </div>
                <div className="rounded-xl border border-accent/40 bg-surface p-3.5 lg:absolute lg:top-[58%] lg:right-[calc(100%-1rem)] lg:w-56">
                  <dt className="annun text-accent">People decide</dt>
                  <dd className="mt-1 text-sm text-body leading-snug">{proofProject.productPage.checkpoint.decides}</dd>
                </div>
              </dl>
            </div>
            <figcaption className="mt-5 w-64 sm:w-72">
              <p className="text-sm text-ink">
                <Link to={`/products/${proofProject.productPage.slug}`} className="font-semibold link">{proofProject.title}</Link>
                {": "}
                {proofShot.caption}
              </p>
              <EdgeCode screen={proofScreen} device="Phone" className="mt-2" />
              {proofProject.disclaimer && <p className="mt-2 text-xs text-muted leading-snug">{proofProject.disclaimer}</p>}
            </figcaption>
          </figure>
        )}
      </div>
    </section>

    {/* The working principle, as the page's centrepiece: three steps, and the person always last */}
    <section aria-labelledby="checkpoint" className="py-20 md:py-28 border-t border-rule bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <h2 id="checkpoint" className="max-w-4xl text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] text-ink">
          The system does the calculations; people make the decisions
        </h2>
        <ol className="mt-14 md:mt-20 grid gap-y-10 md:grid-cols-3 md:gap-x-10">
          {checkpointSteps.map((step, i) => (
            <li key={step.word} className="relative pl-10 md:pl-0 md:pt-12">
              {/* The line that joins the steps: down the left on phones, across the top from 768px */}
              <span aria-hidden="true" className={`absolute w-4 h-4 rounded-full border-2 bg-surface left-0 top-2 md:top-0 ${step.mark}`} />
              {i < checkpointSteps.length - 1 && (
                <span aria-hidden="true" className="absolute bg-field left-[7px] top-8 -bottom-8 w-px md:left-8 md:right-[-2.5rem] md:top-[7px] md:bottom-auto md:w-auto md:h-px" />
              )}
              <p className={`text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight leading-[1.05] ${step.tone}`}>{step.word}</p>
              <p className="mt-4 max-w-xs text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* The collection, one product at a time, with every product named under the slide */}
    <section id="work" aria-labelledby="products" className="scroll-mt-20 py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead id="products" title="Products we have built">
          AI products designed, built and supported by AydenAIT, for higher education, civic services and financial
          services, each keeping a person in charge of the decisions that matter.
        </SectionHead>
        <ProductCarousel label="Our products" headingLevel="h3" priority={false} />
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-rule pt-8">
          <ul aria-label="Systems built for" className="flex flex-wrap justify-center sm:justify-start gap-x-8 gap-y-3">
            {sectors.map((sector) => (
              <li key={sector} className="flex items-center gap-2.5 font-display font-bold text-body">
                <Icon name={sectorIcons[sector]} className="w-5 h-5 text-muted" />
                {sector}
              </li>
            ))}
          </ul>
          <Link to="/products" className="key-ghost shrink-0">
            See the whole collection <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    {/* Results: each figure as a sentence, with how it was measured */}
    <section aria-labelledby="in-numbers" className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead id="in-numbers" title="Measured, not promised">
          Figures from our own internal benchmarks and the public demo, each with how it was measured.
        </SectionHead>
        <ul className="border-t border-rule">
          {inNumbers.map((r) => (
            <li key={r.claim} className="grid md:grid-cols-12 gap-x-10 gap-y-3 py-8 md:py-10 border-b border-rule md:items-baseline">
              <p className="md:col-span-3 text-5xl md:text-6xl font-display font-bold tracking-tight leading-none text-ink whitespace-nowrap">
                <ResultValue value={r.value} />
              </p>
              <div className="md:col-span-6">
                <p className="text-xl md:text-2xl text-ink leading-snug">{r.claim}</p>
                {r.method && <p className="mt-2 text-sm text-muted">{r.method}</p>}
              </div>
              <Link
                to={`/products/${r.slug}`}
                className="md:col-span-3 md:justify-self-end inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong transition-colors"
              >
                {r.product} <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* How we can help: advice first, then what we build */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="How we can help">
          Advice when you are deciding what to do with AI, and engineering when you are ready to build. Each build
          service is based on systems we have already built.
        </SectionHead>
        <ConsultingCard service={consultingService} />
        <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {buildServices.map((item) => (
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

    {/* Process: four stages on one line, and the client decides at each one */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="How a project works">
          No in-house AI team or detailed specification is required. We start from one defined problem and a practical
          pilot, and you decide at each stage whether to go further.
        </SectionHead>
        <ol className="grid gap-y-8 md:grid-cols-4 md:gap-x-8">
          {engagementSteps.map((step, i) => (
            <li key={step.title} className="relative pl-10 md:pl-0 md:pt-10">
              <span aria-hidden="true" className={`absolute w-3.5 h-3.5 rounded-full border-2 bg-paper left-0.5 top-1 md:left-0 md:top-0 ${i === 0 ? "border-accent" : "border-field"}`} />
              {i < engagementSteps.length - 1 && (
                <span aria-hidden="true" className="absolute bg-field left-[8px] top-6 -bottom-7 w-px md:left-6 md:right-[-2rem] md:top-[6px] md:bottom-auto md:w-auto md:h-px" />
              )}
              <h3 className="text-lg font-display font-bold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-rule pt-8">
          <p className="text-body">
            <span className="font-semibold text-ink">You decide at each stage</span> whether to go further.
          </p>
          <BookingLink arrow className="key self-start sm:self-auto">Book a free consultation</BookingLink>
        </div>
      </div>
    </section>

    {/* What a client can count on, and what procurement needs */}
    <section className="py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="What you can count on" />
        <ul className="grid md:grid-cols-2 gap-x-10 border-t border-rule">
          {commitments.map((item) => (
            <li key={item.title} className="py-8 border-b border-rule">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-display font-bold tracking-tight text-ink">{item.title}</h3>
                <span className="annun shrink-0">{item.response}</span>
              </div>
              <p className="mt-3 max-w-md text-body leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
        <ProcurementLinks className="mt-8" />
      </div>
    </section>

    {/* Lead capture: the free consultation (step 01), by booking a time or sending a message */}
    <section id="lead-capture" className="scroll-mt-24 py-20 md:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl border border-rule bg-surface">
          <div aria-hidden="true" className="absolute inset-0 cta-glow pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-10 p-6 sm:p-10 lg:p-12">
            <div className="lg:col-span-5">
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
              {BOOKING_URL && <BookingLink className="key mb-6">Book a free consultation</BookingLink>}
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
