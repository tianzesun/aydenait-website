import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Icon, { type IconName } from "../components/Icon";
import { projects } from "../data/projects";
import { team } from "../data/team";
import PageCTA from "../components/PageCTA";
import BookingLink from "../components/BookingLink";
import Backdrop from "../components/Backdrop";
import { StatusTag } from "../components/SystemParts";
import { sysCode } from "../lib/systems";

const workingPrinciples = [
  ["Senior people, start to finish", "The people who scope your project are the people who build it. There are no hand-offs to an unfamiliar team."],
  ["Small steps, real results", "We begin with a focused assessment or pilot, deliver working software early, and scale what proves valuable."],
  ["Humans stay in control", "Every system has a clear point where a person reviews the result before it counts."],
  ["You own what we build", "Clear documentation and knowledge transfer, so your team can run and extend the system without depending on us."],
];

const values: { icon: IconName; title: string; desc: string }[] = [
  { icon: "flag", title: "Results-driven", desc: "We measure success by whether people actually use what we build, and whether it makes their work easier." },
  { icon: "eye", title: "Transparency first", desc: "Clear pricing and plain language. We explain what we are doing, why it matters and what you can expect." },
  { icon: "lightBulb", title: "Pragmatic innovation", desc: "We follow AI research closely and adopt new techniques once they are proven, with a clear view of what belongs in production." },
];

const About = () => (
  <>
    <SEO
      title="About AydenAIT - AI product engineering, Toronto"
      description="Toronto AI company with grading, academic-integrity and workload platforms in use in higher education, plus AI for civic services, finance and business."
      keywords="about AydenAIT, AI company Toronto, custom AI solutions, AI in education, AI consulting"
      ogUrl="https://aydenait.com/about"
      canonical="https://aydenait.com/about"
    />

    <article className="text-body">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <Backdrop />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">About</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-6">About AydenAIT</h1>
              <p className="text-xl md:text-2xl leading-snug text-body">
                A Toronto-based AI product engineering company. We build AI products and custom AI solutions that people can check.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-body leading-relaxed mb-8">
                Our grading, academic-integrity and workload platforms are in use in higher education, and we bring
                the same standards to civic services, finance and business.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <BookingLink arrow className="key">
                  Book a free consultation
                </BookingLink>
                <Link to="/products" className="key-ghost">
                  See our products <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4">
          {/* Our story */}
          <section className="grid lg:grid-cols-12 gap-6 py-20">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">Our story</h2>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xl md:text-2xl leading-relaxed text-ink">
                Our work began inside the university, with challenges faculty and staff face every term:
                grading large programming courses fairly, investigating suspected copying and AI-written code, and planning
                teaching workloads across whole departments.
              </p>
              <p className="text-lg leading-relaxed text-body">
                Rather than producing reports on what AI might do, we built the tools. Faculty Workload Management, CodeProvenance
                and DeepRubric are now in use, shaped by the faculty and staff who use them.
              </p>
              <p className="text-lg leading-relaxed text-body">
                That work taught us what makes AI succeed in practice: answers grounded in real sources, a person reviewing
                every decision that matters, and results that can be explained. We now apply those lessons beyond education,
                with an AI city-services assistant built on the City of Markham's publicly available data and an options-analysis
                platform for financial research.
              </p>
            </div>
          </section>

          {/* Our team (hidden until src/data/team.ts has entries) */}
          {team.length > 0 && (
            <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">Our team</h2>
              <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-10">
                {team.map((person) => (
                  <li key={person.name} className="flex gap-5">
                    {person.photo && (
                      <img src={person.photo} alt="" loading="lazy" className="w-20 h-20 shrink-0 rounded-2xl object-cover border border-rule" />
                    )}
                    <div>
                      <h3 className="font-display font-bold text-lg text-ink">{person.name}</h3>
                      <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">{person.role}</p>
                      <p className="text-body text-sm leading-relaxed">{person.bio}</p>
                      {person.linkedin && (
                        <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm link">
                          {person.name} on LinkedIn <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* What we do */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">What we do</h2>
            <div className="lg:col-span-8">
              <p className="text-xl md:text-2xl leading-relaxed text-ink mb-10">We work in two complementary ways.</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card p-6 md:p-8">
                  <h3 className="font-display font-bold text-lg text-ink mb-3">We build products</h3>
                  <p className="text-body leading-relaxed mb-4">
                    Our own platforms for grading, academic integrity, workload planning, civic information and financial
                    analysis. Each is designed, built and supported by our team.
                  </p>
                  <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong transition-colors">See our products <Icon name="arrowRight" className="w-4 h-4" /></Link>
                </div>
                <div className="card p-6 md:p-8">
                  <h3 className="font-display font-bold text-lg text-ink mb-3">We consult and build for clients</h3>
                  <p className="text-body leading-relaxed mb-4">
                    AI readiness assessments, strategy, custom development and integration for institutions and businesses
                    that want AI working inside their own systems.
                  </p>
                  <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong transition-colors">Explore our services <Icon name="arrowRight" className="w-4 h-4" /></Link>
                </div>
              </div>
            </div>
          </section>

          {/* What we've built */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">What we've built</h2>
            <ul className="lg:col-span-8 divide-y divide-rule border-y border-rule">
              {projects.filter((p) => p.productPage).map((project) => (
                <li key={project.title}>
                  <Link to={`/products/${project.productPage!.slug}`} className="group grid sm:grid-cols-12 gap-2 items-baseline py-5">
                    <span className="sm:col-span-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs text-muted">SYS {sysCode(projects.indexOf(project))}</span>
                      <span className="font-display font-bold text-base md:text-lg text-ink group-hover:text-accent transition-colors">{project.title}</span>
                      <StatusTag project={project} />
                    </span>
                    <span className="sm:col-span-6 text-body">{project.summary}</span>
                    <span className="hidden sm:block sm:col-span-1 justify-self-end text-muted group-hover:text-accent group-hover:translate-x-1 transition">
                      <Icon name="arrowRight" className="w-5 h-5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* How we work */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">How we work</h2>
            <ol className="lg:col-span-8 divide-y divide-rule">
              {workingPrinciples.map(([title, desc], idx) => (
                <li key={title} className="grid sm:grid-cols-[4rem_1fr] gap-2 py-7 first:pt-0">
                  <span className="font-mono text-xs text-muted sm:pt-1.5">{String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink mb-2">{title}</h3>
                    <p className="text-body leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Values */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">Our core values</h2>
            <ul className="lg:col-span-8 grid md:grid-cols-3 gap-4">
              {values.map((value) => (
                <li key={value.title} className="card p-6">
                  <span className="inline-flex w-11 h-11 mb-5 items-center justify-center rounded-xl border border-rule bg-glass">
                    <Icon name={value.icon} className="w-5 h-5 text-ink" />
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink mb-2">{value.title}</h3>
                  <p className="text-body leading-relaxed">{value.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Call to action */}
          <PageCTA heading="Let's talk about your project">
            Tell us what you would like AI to help with. We will tell you honestly whether it is the right fit.
          </PageCTA>
        </div>
      </div>
    </article>
  </>
);
export default About;
