import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { serviceSchema } from "../data/schemas";
import { buildServices, consultingService } from "../data/solutions";
import BookingLink from "../components/BookingLink";
import PageCTA from "../components/PageCTA";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import ServiceRow, { ConsultingCard } from "../components/ServiceCard";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const educationSolutions = [
  ["AI-assisted grading", "Rubric-based marking for homework and paper exams, with AI suggestions that graders accept or override before any mark is released."],
  ["Academic integrity", "Code similarity and AI-authorship detection that produces reviewable evidence, not just a percentage."],
  ["Workload & term planning", "Course assignments, service roles and policy-based workload calculations in one place."],
  ["Student & staff assistants", "Assistants that answer from your official policies and course material, with sources shown."],
  ["Learning analytics", "Exam and question analytics that show how each question performed and where students struggle."],
  ["Integration", "Connects with the learning management, identity and student systems you already run."],
];

const otherSectors = [
  ["Public sector & civic services", "Assistants that answer residents’ questions from official data, with sources, like our Hey Markham project."],
  ["Financial services", "Analysis and decision-support tools that show what could happen and why, like our AlphOpt platform."],
  ["Businesses & organizations", "AI strategy, custom applications and integration with your existing systems and data."],
];

const engagements = [
  ["AI readiness assessment", "Complimentary", "We review your goals, processes and data, and recommend where AI can help, with realistic effort, cost and risk for each option."],
  ["Pilot / proof of concept", "Typically 4–8 weeks", "A working prototype on one real use case, so you can measure the results before a larger investment."],
  ["Full solution build", "Scoped to your project", "Design, development, integration with your systems, testing and launch, with your team involved throughout."],
  ["Ongoing support", "Monthly", "Monitoring, improvements, new features and help for your staff once the system is live."],
];

const reasons = [
  ["Built to run", "We build and support our own products, so we design for what it takes to keep AI reliable after launch."],
  ["Privacy & responsible AI", "Human review, audit trails and data handling designed around your privacy and policy requirements."],
  ["Flexible engagements", "Begin with an assessment or pilot, then scale. NDAs are standard, and you retain control of your roadmap."],
];

// A split section: the heading (and an optional note) in the left four columns, the content in the right eight
const Split = ({ id, title, note, children, first = false }: { id: string; title: string; note?: ReactNode; children: ReactNode; first?: boolean }) => (
  <section aria-labelledby={id} className={`${first ? "section" : "section-tight border-t border-rule"}`}>
    <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
      <div className="lg:col-span-4" data-reveal>
        <h2 id={id} className="h-sub text-ink">{title}</h2>
        {note && <p className="mt-4 text-body leading-relaxed">{note}</p>}
      </div>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </div>
  </section>
);

const Rows = ({ items }: { items: string[][] }) => (
  <ul className="border-t border-rule">
    {items.map(([title, desc]) => (
      <li key={title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-6" data-reveal>
        <h3 className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{title}</h3>
        <p className="md:col-span-7 text-body leading-relaxed">{desc}</p>
      </li>
    ))}
  </ul>
);

const Services = () => (
  <>
    <SEO
      title="AI consulting and services for education, public sector & business | AydenAIT"
      description="AI strategy and consulting, and custom AI for education, civic services, finance and business: assistants, AI-assisted review, risk detection, workflow automation, analytics and integration."
      keywords="AI consulting, AI strategy, AI readiness assessment, AI governance, custom AI solutions, AI chatbot development, AI-assisted grading, academic integrity software, AI workflow automation, AI analytics, AI integration, AI consulting Toronto"
      ogUrl="https://aydenait.com/services"
      canonical="https://aydenait.com/services"
    />
    <StructuredData data={serviceSchema} />
    <article className="text-body">
      <PageHero
        title="Consulting & solutions"
        lead="We advise organizations on AI, then scope, build, launch and operate the solutions that make sense."
        aside={
          <p className="text-lg text-body leading-relaxed lg:border-l lg:border-rule lg:pl-8">
            Our core expertise is in higher education, and we apply the same approach to civic services, finance and business.
            Engagements can stop at advice, or carry on through development, integration with your systems and ongoing
            support.
          </p>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <BookingLink arrow className="key">Book a free consultation</BookingLink>
          <Link to="/contact" className="key-ghost">
            Send us a message <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      {/* Advice first */}
      <Split
        id="help"
        title="How we can help"
        note="Advice when you are deciding what to do with AI, and engineering when you are ready to build."
        first
      >
        <div data-reveal>
          <ConsultingCard service={consultingService} />
        </div>
      </Split>

      {/* Then what we build, each based on a product we have already built */}
      <Split id="build" title="What we build" note="Each build service is based on a product we have already built.">
        <ul className="border-t border-rule" data-reveal>
          {buildServices.map((item) => (
            <ServiceRow key={item.slug} service={item} />
          ))}
        </ul>
      </Split>

      {/* Education */}
      <Split id="education" title="Where we have the most experience" note={<span className="font-semibold text-ink">Education solutions</span>}>
        <p className="max-w-3xl text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink" data-reveal>
          We have built our own grading, academic-integrity, exam and workload platforms for higher education. We can
          adapt them to your institution or develop new solutions with your faculty and staff.
        </p>
        <dl className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {educationSolutions.map(([title, desc], i) => (
            <div key={title} className="border-t border-rule pt-6" data-reveal style={delay((i % 2) * 100)}>
              <dt className="text-lg font-display font-semibold tracking-tight text-ink">{title}</dt>
              <dd className="mt-2 text-body leading-relaxed">{desc}</dd>
            </div>
          ))}
        </dl>
        <Link to="/products" className="key-ghost mt-10">
          See our education products <Icon name="arrowRight" className="w-4 h-4" />
        </Link>
      </Split>

      {/* Other sectors */}
      <Split id="sectors" title="Other sectors we serve">
        <Rows items={otherSectors} />
      </Split>

      {/* Ways to work with us: a timeline, and the client decides at each stage */}
      <section aria-labelledby="engagements" className="section border-t border-rule">
        <div className="container-x">
          <SectionHead id="engagements" title="Ways to work with us">
            Begin with a focused engagement, evaluate the results, then decide on next steps.
          </SectionHead>
          <ol className="grid gap-y-10 md:grid-cols-4 md:gap-x-8" data-reveal>
            {engagements.map(([title, tag, desc], i) => (
              <li key={title} className="relative pl-10 md:pl-0 md:pt-12">
                <span aria-hidden="true" className={`absolute left-0.5 top-1.5 md:left-0 md:top-0 w-3 h-3 rounded-full ring-4 ring-paper ${i === 0 ? "bg-accent" : "bg-field"}`} />
                {i < engagements.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="trace absolute bg-rule left-[7px] top-7 -bottom-9 w-px md:left-6 md:right-[-2rem] md:top-[5px] md:bottom-auto md:w-auto md:h-px"
                    style={delay(200 + i * 250)}
                  />
                )}
                <p className="font-mono text-xs text-muted">{tag}</p>
                <h3 className="mt-2 text-lg font-display font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-2 text-sm text-body leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why work with us: three reasons side by side under rules, as Home's commitments are, so the page doesn't
          close on another row list */}
      <section aria-labelledby="why" className="section-tight border-t border-rule">
        <div className="container-x">
          <h2 id="why" className="h-sub text-ink" data-reveal>Why work with us</h2>
          <div className="mt-10 md:mt-12 grid md:grid-cols-3 gap-x-10 gap-y-10">
            {reasons.map(([title, desc], i) => (
              <div key={title} className="border-t border-rule pt-7" data-reveal style={delay(i * 120)}>
                <h3 className="text-xl font-display font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-3 text-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x">
        <PageCTA heading="Start with a free consultation" procurement>
          We review your current processes and data, then identify where AI can deliver practical value and what it
          would take.
        </PageCTA>
      </div>
    </article>
  </>
);

export default Services;
