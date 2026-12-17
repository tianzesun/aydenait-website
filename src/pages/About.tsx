import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import { projects } from "../data/projects";
import { team } from "../data/team";
import PageCTA from "../components/PageCTA";
import PageHero from "../components/PageHero";
import ProductMark from "../components/ProductMark";
import BookingLink from "../components/BookingLink";
import { productHref } from "../lib/systems";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const workingPrinciples = [
  ["Senior people, start to finish", "The people who scope your project are the people who build it. There are no hand-offs to an unfamiliar team."],
  ["Small steps, real results", "We begin with a focused assessment or pilot, deliver working software early, and scale what proves valuable."],
  ["Humans stay in control", "Every system has a clear point where a person reviews the result before it counts."],
  ["You own what we build", "Clear documentation and knowledge transfer, so your team can run and extend the system without depending on us."],
];

const values = [
  ["We measure success by use", "Whether people actually use what we build, and whether it makes their work easier."],
  ["Plain language", "Clear pricing and plain language. We explain what we are doing, why it matters and what you can expect."],
  ["Proven before production", "We follow AI research closely and adopt new techniques once they are proven, with a clear view of what belongs in production."],
];

// The two ways we work, side by side with a hairline between them
const ways = [
  {
    title: "We build products",
    desc: "Our own platforms for grading, academic integrity, workload planning, civic information and financial analysis. Each is designed, built and supported by our team.",
    to: "/products",
    action: "See our products",
  },
  {
    title: "We consult and build for clients",
    desc: "AI readiness assessments, strategy, custom development and integration for institutions and businesses that want AI working inside their own systems.",
    to: "/services",
    action: "Explore our services",
  },
];

// A split section: the heading in the left four columns, the content in the right eight
const Split = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section aria-labelledby={id} className="section-tight border-t border-rule">
    <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
      <h2 id={id} className="lg:col-span-4 h-sub text-ink" data-reveal>{title}</h2>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </div>
  </section>
);

const About = () => (
  <>
    <SEO
      title="About AydenAIT - AI product engineering, Toronto"
      description="Toronto AI company that builds grading, academic-integrity and workload platforms for higher education, plus AI for civic services, finance and business."
      keywords="about AydenAIT, AI company Toronto, custom AI solutions, AI in education, AI consulting"
      ogUrl="https://aydenait.com/about"
      canonical="https://aydenait.com/about"
    />

    <article className="text-body">
      <PageHero
        title="About AydenAIT"
        lead="A Toronto-based AI consulting and product engineering company. We advise on AI, and build products and custom solutions that people can check."
        aside={
          <p className="text-lg text-body leading-relaxed lg:border-l lg:border-rule lg:pl-8">
            We build grading, academic-integrity and workload platforms for higher education, and we bring the same
            standards to civic services, finance and business.
          </p>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <BookingLink arrow className="key">Book a free consultation</BookingLink>
          <Link to="/products" className="key-ghost">
            See our products <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      {/* Our story: an editorial opening paragraph, then the rest at reading size */}
      <section aria-labelledby="story" className="section">
        <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
          <h2 id="story" className="lg:col-span-4 h-sub text-ink" data-reveal>Our story</h2>
          <div className="lg:col-span-8 max-w-3xl" data-reveal>
            <p className="text-2xl md:text-[2rem] leading-snug md:leading-[1.3] tracking-[-0.015em] text-ink">
              Our work began inside the university, with challenges faculty and staff face every term:
              grading large courses fairly, investigating suspected copying and AI-written code, and planning
              teaching workloads across whole departments.
            </p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-body">
              <p>
                Rather than producing reports on what AI might do, we built the tools: Faculty Workload Management, CodeProvenance,
                DeepRubric and the rest of our products, each shaped around the people who do that work.
              </p>
              <p>
                That work taught us what makes AI succeed in practice: answers grounded in real sources, a person reviewing
                every decision that matters, and results that can be explained. We now apply those lessons beyond education,
                with an AI city-services assistant built on the City of Markham’s publicly available data and options-analysis
                tools that show how a strategy could behave, and we advise organizations that are deciding where AI fits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our team (hidden until src/data/team.ts has entries) */}
      {team.length > 0 && (
        <Split id="team" title="Our team">
          <ul className="border-t border-rule">
            {team.map((person) => (
              <li key={person.name} className="flex gap-5 border-b border-rule py-6">
                {person.photo && (
                  <img src={person.photo} alt="" width={80} height={80} loading="lazy" className="w-20 h-20 shrink-0 rounded-xl object-cover border border-rule" />
                )}
                <div>
                  <h3 className="text-lg font-display font-semibold tracking-tight text-ink">{person.name}</h3>
                  <p className="mt-1 text-sm text-muted">{person.role}</p>
                  <p className="mt-3 text-body leading-relaxed">{person.bio}</p>
                  {person.linkedin && (
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 action">
                      {person.name} on LinkedIn <Icon name="arrowUpRight" className="w-4 h-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Split>
      )}

      {/* What we do: two ways, divided by a hairline */}
      <Split id="what-we-do" title="What we do">
        <p className="text-xl md:text-2xl leading-snug text-ink" data-reveal>We work in two complementary ways.</p>
        <div className="mt-10 grid md:grid-cols-2 border-t border-rule md:divide-x md:divide-rule">
          {ways.map((way, i) => (
            <div
              key={way.title}
              className={`pt-8 pb-2 ${i === 0 ? "md:pr-10" : "mt-8 md:mt-0 border-t border-rule md:border-t-0 md:pl-10"}`}
              data-reveal
              style={delay(i * 120)}
            >
              <h3 className="text-xl font-display font-semibold tracking-tight text-ink">{way.title}</h3>
              <p className="mt-3 text-body leading-relaxed">{way.desc}</p>
              <Link to={way.to} className="mt-5 action">
                {way.action} <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </Split>

      {/* What we've built: the collection by name */}
      <Split id="built" title="What we’ve built">
        <ul className="border-t border-rule" data-reveal>
          {projects.filter((p) => p.productPage).map((project) => (
            <li key={project.title} className="border-b border-rule">
              <Link to={productHref(project)} className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 md:gap-x-5 py-5">
                <ProductMark project={project} size="sm" />
                <span className="min-w-0 grid md:grid-cols-12 gap-x-6 gap-y-1 md:items-baseline pt-1">
                  <span className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{project.title}</span>
                  <span className="md:col-span-7 text-body leading-relaxed">{project.summary}</span>
                </span>
                <Icon name="arrowRight" className="w-5 h-5 mt-1.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            </li>
          ))}
        </ul>
      </Split>

      {/* How we work: principles, not steps, so they carry no numbers. Set full width and larger, two by two, so the
          page doesn't run three identical row lists in a row */}
      <section aria-labelledby="how-we-work" className="section border-t border-rule">
        <div className="container-x">
          <h2 id="how-we-work" className="h-section text-ink" data-reveal>How we work</h2>
          <ul className="mt-12 md:mt-16 grid md:grid-cols-2 gap-x-12 lg:gap-x-16">
            {workingPrinciples.map(([title, desc], i) => (
              <li key={title} className="border-t border-rule pt-7 pb-10 md:pb-14" data-reveal style={delay((i % 2) * 120)}>
                <h3 className="text-2xl md:text-[1.75rem] font-display font-semibold tracking-tight leading-tight text-ink">{title}</h3>
                <p className="mt-3 max-w-md text-lg text-body leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <Split id="values" title="What we value">
        <ul className="border-t border-rule">
          {values.map(([title, desc]) => (
            <li key={title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-6" data-reveal>
              <h3 className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{title}</h3>
              <p className="md:col-span-7 text-body leading-relaxed">{desc}</p>
            </li>
          ))}
        </ul>
      </Split>

      <div className="container-x">
        <PageCTA heading="Let’s talk about your project">
          Tell us what you would like AI to help with. We will tell you honestly whether it is the right fit.
        </PageCTA>
      </div>
    </article>
  </>
);
export default About;
