import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import ContactForm from "../components/ContactForm";
import Icon from "../components/Icon";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import { engagementSteps, solutions } from "../data/solutions";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";
import ProcurementLinks from "../components/ProcurementLinks";
import ResultValue from "../components/ResultValue";
import SystemsDisplay from "../components/SystemsDisplay";
import SectionHead from "../components/SectionHead";
import { CaptureSlot, StatusTag } from "../components/SystemParts";
import { sysCode } from "../lib/systems";
import Readout from "../components/Readout";

// A checklist: each principle with the response it commits to, read like a flight-deck checklist line
const principles = [
  { title: "Proven in production", response: "Every day", desc: "Our own platforms are used every day in higher education. We know what it takes to keep AI working after launch." },
  { title: "People stay in control", response: "Every system", desc: "AI suggests, people decide. Every system we build has a clear point where a person reviews the result." },
  { title: "Evidence, not black boxes", response: "Every result", desc: "Scores come with reasons and answers come with sources, so results can be checked and defended." },
  { title: "Privacy and policy first", response: "From day one", desc: "We design around your organization's privacy, security and policy requirements from day one." },
];

// Counts and results come from src/data/projects.ts so the page stays in step with the product list
const inProduction = projects.filter((p) => p.sector === "Higher education" && !p.stage).length;
// The display opens on the product with a public live demo (Hey Markham, PRODUCT.md)
const featuredIndex = Math.max(0, projects.findIndex((p) => p.screenshots?.length && p.liveUrl));
const measuredResults = projects.flatMap((p) =>
  (p.productPage?.results ?? []).map((r) => ({ ...r, product: p.title, slug: p.productPage!.slug })),
);
const inNumbers: { value: string; label: string; product?: string; slug?: string }[] = [
  { value: String(inProduction), label: "platforms in daily use in higher education" },
  ...measuredResults,
];
const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);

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

    {/* Hero: the promise on the left, the systems on a working display on the right */}
    <section className="bg-paper">
      <div className="max-w-6xl mx-auto px-4 pt-8 md:pt-16 pb-16 md:pb-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:pt-8 min-w-0">
            <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight leading-[1.08] text-ink mb-4 md:mb-6">
              AI that people can check, built to run every day
            </h1>
            <p className="md:text-lg text-body leading-relaxed mb-6 md:mb-8">
              AydenAIT designs, builds and supports AI systems for education, civic services and finance. Our grading,
              academic-integrity and workload platforms are used by faculty and staff in higher education, and we build
              the same kind of system for your organization.
            </p>
            <div className="flex flex-wrap gap-3">
              <BookingLink arrow className="key">Book a free consultation</BookingLink>
              <a href="#products" className="key-ghost hidden sm:inline-flex">
                Explore our products <span aria-hidden="true">↓</span>
              </a>
            </div>
            <Readout items={["Toronto", "30 min", "No commitment", "NDA available"]} className="mt-6" />
          </div>
          <div className="lg:col-span-7 min-w-0">
            <SystemsDisplay initial={featuredIndex} />
          </div>
        </div>
      </div>
    </section>

    {/* Readouts: the checkable proof, right under the promise */}
    <section aria-labelledby="in-numbers" className="border-y border-rule bg-surface">
      <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-12 gap-x-6 gap-y-8">
        <h2 id="in-numbers" className="lg:col-span-4 annun lg:pt-3">In numbers</h2>
        <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-10">
          {inNumbers.map((r) => (
            <li key={r.label}>
              <div className="ticks mb-4" aria-hidden="true" />
              <p className="text-4xl font-display font-bold tracking-tight text-ink mb-2"><ResultValue value={r.value} /></p>
              <p className="text-sm text-body leading-relaxed">
                {r.label}
                {r.slug ? (
                  <>
                    .{" "}
                    <Link to={`/products/${r.slug}`} className="link">{r.product}</Link>
                  </>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Systems: every product, with room for the ones still to be published */}
    <section id="products" className="scroll-mt-20 py-20 md:py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="We build our own AI platforms first">
          Every product below was designed, built and is supported by our team. The lessons from running them are what
          we bring to client projects.
        </SectionHead>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, i) => {
            const capture = project.screenshots?.find((s) => s.device !== "phone");
            return (
              <li key={project.title}>
                <Link
                  to={project.productPage ? `/products/${project.productPage.slug}` : "/products"}
                  className="group flex flex-col h-full rounded-sm border border-rule bg-surface hover:border-accent transition-colors overflow-hidden"
                >
                  <div className="relative aspect-[16/10] border-b border-rule bg-glass">
                    {capture ? (
                      <>
                        <img src={capture.src} srcSet={capture.srcSet} sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" width={1440} height={900} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
                        {capture.illustration && <span className="absolute left-2 bottom-2 tag text-caution bg-glass">Illustration</span>}
                      </>
                    ) : (
                      <CaptureSlot title={project.title} compact className="absolute inset-0" />
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-4">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs text-muted">SYS {sysCode(i)}</span>
                      <StatusTag project={project} />
                    </div>
                    <h3 className="font-display font-bold text-base leading-snug text-ink group-hover:text-accent transition-colors">{project.title}</h3>
                    <p className="text-xs text-muted mt-1 mb-3">{project.sector}</p>
                    <p className="text-sm text-body leading-relaxed mb-4">{project.summary}</p>
                    {project.disclaimer && <p className="text-xs text-muted mb-4">{project.disclaimer}</p>}
                    <span className="mt-auto font-display font-bold text-xs uppercase tracking-widest text-accent">
                      System page <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
          {Array.from({ length: reserved }, (_, k) => (
            <li key={k} className="flex flex-col rounded-sm border border-dashed border-rule">
              <div className="aspect-[16/10] border-b border-dashed border-rule flex items-center justify-center">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">SYS {sysCode(projects.length + k)}</span>
              </div>
              <div className="p-4">
                <p className="font-display font-bold text-base text-muted">To be published</p>
                <p className="text-sm text-muted mt-1">A system we have built, shown here once it is approved for publication.</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-end">
          <Link to="/products" className="key-ghost">
            Every system in detail <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>

    {/* What we can build */}
    <section className="py-20 md:py-24 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="What we can build for you">
          Each solution below is based on systems we have already built, and can be adapted to your organization.
        </SectionHead>
        <div className="grid lg:grid-cols-12 gap-6">
          <ul className="lg:col-start-5 lg:col-span-8 border-t border-rule">
            {solutions.map((item, i) => (
              <li key={item.slug} className="border-b border-rule">
                <Link to={`/services/${item.slug}`} className="group grid grid-cols-[2.25rem_1fr] sm:grid-cols-[2.25rem_1fr_2rem] gap-x-3 py-6">
                  <span className="font-mono text-xs text-muted pt-1.5">{sysCode(i)}</span>
                  <span>
                    <span className="flex items-center gap-3">
                      <Icon name={item.icon} className="w-5 h-5 shrink-0 text-body" />
                      <span className="font-display font-bold text-lg text-ink group-hover:text-accent transition-colors">{item.title}</span>
                    </span>
                    <span className="block text-body leading-relaxed mt-2">{item.desc}</span>
                    <span className="block text-sm text-muted mt-2">{item.proof}</span>
                  </span>
                  <span className="hidden sm:block justify-self-end text-muted group-hover:text-accent group-hover:translate-x-1 transition">
                      <Icon name="arrowRight" className="w-5 h-5" />
                    </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="lg:col-start-5 lg:col-span-8 mt-2 text-body">
            Have a different use case in mind?{" "}
            <a href="#lead-capture" className="link font-semibold">Send us a message</a>{" "}
            for an objective assessment of whether AI is the right fit.
          </p>
        </div>
      </div>
    </section>

    {/* Process: a route with four waypoints, and the client decides at each one */}
    <section className="py-20 md:py-24 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHead title="How a project works">
          No in-house AI team or detailed specification is required. We start from one defined problem and a practical
          pilot, and you decide at each stage whether to go further.
        </SectionHead>
        <div className="grid lg:grid-cols-12 gap-6">
          <ol className="lg:col-start-5 lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mb-10">
            {engagementSteps.map((step, index) => (
              <li key={step.title}>
                <div className="flex items-center gap-3 mb-4" aria-hidden="true">
                  <span className={`w-3 h-3 rotate-45 border-2 border-field ${index === 0 ? "bg-field" : "bg-paper"}`} />
                  <span className="font-mono text-xs text-muted">{sysCode(index)}</span>
                  <span className="flex-1 h-px bg-rule" />
                </div>
                <h3 className="font-display font-bold text-base text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-body leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
          <div className="lg:col-start-5 lg:col-span-8 pt-8 border-t border-rule">
            <BookingLink arrow className="key">Book a free consultation</BookingLink>
          </div>
        </div>
      </div>
    </section>

    {/* What you can count on, as a checklist */}
    <section className="py-20 md:py-24 bg-paper border-t border-rule">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-x-6 gap-y-8">
          <h2 className="lg:col-span-4 text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-ink">What you can count on</h2>
          <div className="lg:col-span-8">
            <dl className="border-t border-rule mb-10">
              {principles.map((item) => (
                <div key={item.title} className="py-5 border-b border-rule">
                  <dt className="flex items-baseline gap-3">
                    <span className="font-display font-bold text-base md:text-lg text-ink">{item.title}</span>
                    <span aria-hidden="true" className="flex-1 min-w-6 border-b border-dotted border-field" />
                    <span className="font-mono text-xs uppercase tracking-widest text-ink">{item.response}</span>
                  </dt>
                  <dd className="mt-2 text-body leading-relaxed max-w-2xl">{item.desc}</dd>
                </div>
              ))}
            </dl>
            <ProcurementLinks />
          </div>
        </div>
      </div>
    </section>

    {/* Lead capture: the free consultation (step 01), by booking a time or sending a message */}
    <section id="lead-capture" className="scroll-mt-24 py-20 md:py-24 bg-surface border-t border-rule">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-ink mb-6">Start with a free consultation</h2>
          <p className="text-lg text-body leading-relaxed mb-8">
            We review your current processes and data, then identify where AI can deliver practical value and what
            implementation would involve.
          </p>
          <ul className="border-t border-rule mb-8">
            {[
              "AI opportunities specific to your institution or business",
              "Realistic effort, cost and risk for each option",
              "An actionable plan you can carry out with or without us",
            ].map((point, i) => (
              <li key={point} className="grid grid-cols-[2.25rem_1fr] py-3 border-b border-rule text-body">
                <span className="font-mono text-xs text-muted pt-1" aria-hidden="true">{sysCode(i)}</span>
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
          <div className="rounded-sm border border-rule bg-paper p-6 md:p-10">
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
