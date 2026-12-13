import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { serviceSchema } from "../data/schemas";
import { buildServices, consultingService } from "../data/solutions";
import BookingLink from "../components/BookingLink";
import PageCTA from "../components/PageCTA";
import Backdrop from "../components/Backdrop";
import ServiceCard, { ConsultingCard } from "../components/ServiceCard";

const educationSolutions = [
  ["AI-assisted grading", "Rubric-based marking for homework and paper exams, with AI suggestions that graders accept or override before any mark is released."],
  ["Academic integrity", "Code similarity and AI-authorship detection that produces reviewable evidence, not just a percentage."],
  ["Workload & term planning", "Course assignments, service roles and policy-based workload calculations in one place."],
  ["Student & staff assistants", "Assistants that answer from your official policies and course material, with sources shown."],
  ["Learning analytics", "Exam and question analytics that show how each question performed and where students struggle."],
  ["Integration", "Connects with the learning management, identity and student systems you already run."],
];

const otherSectors = [
  ["Public sector & civic services", "Assistants that answer residents' questions from official data, with sources, like our Hey Markham project."],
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
      {/* Hero */}
      <header className="relative overflow-hidden">
        <Backdrop />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">Services</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-6">Consulting & solutions</h1>
              <p className="text-xl md:text-2xl leading-snug text-body">
                We advise organizations on AI, then scope, build, launch and operate the solutions that make sense.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-body leading-relaxed mb-8">
                Our core expertise is in higher education, and we apply the same approach to civic services, finance and business.
                Engagements can stop at advice, or carry on through development, integration with your systems and ongoing
                support.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <BookingLink arrow className="key">
                  Book a free consultation
                </BookingLink>
                <Link to="/contact" className="key-ghost">
                  Send us a message <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4">
          {/* Advice, then what we build */}
          <section className="grid lg:grid-cols-12 gap-6 py-20">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">How we can help</h2>
            <div className="lg:col-span-8 min-w-0">
              <ConsultingCard service={consultingService} />
            </div>
            <h2 className="lg:col-span-4 mt-10 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">What we build</h2>
            <ul className="lg:col-span-8 lg:mt-10 grid sm:grid-cols-2 gap-4">
              {buildServices.map((item) => (
                <li key={item.slug}>
                  <ServiceCard service={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* Education */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <div className="lg:col-span-4">
              <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-2">Core expertise</h2>
              <p className="font-display font-bold text-base md:text-lg text-ink">Education solutions</p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xl md:text-2xl leading-relaxed text-ink mb-10">
                We have built our own grading, academic-integrity, exam and workload platforms for higher education. We can
                adapt them to your institution or develop new solutions with your faculty and staff.
              </p>
              <dl className="grid sm:grid-cols-2 gap-4">
                {educationSolutions.map(([title, desc]) => (
                  <div key={title} className="card p-5">
                    <dt className="font-display font-bold text-ink mb-1.5">{title}</dt>
                    <dd className="text-sm text-body leading-relaxed">{desc}</dd>
                  </div>
                ))}
              </dl>
              <Link to="/products" className="key-ghost mt-8">
                See our education products <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Other sectors */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">Other sectors we serve</h2>
            <ul className="lg:col-span-8 grid md:grid-cols-3 gap-4">
              {otherSectors.map(([title, desc]) => (
                <li key={title} className="card p-6">
                  <h3 className="font-display font-bold text-lg text-ink mb-2">{title}</h3>
                  <p className="text-sm text-body leading-relaxed">{desc}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Ways to work with us */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <div className="lg:col-span-4">
              <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-2">Ways to work with us</h2>
              <p className="text-body">Begin with a focused engagement, evaluate the results, then decide on next steps.</p>
            </div>
            <ol className="lg:col-span-8 divide-y divide-rule">
              {engagements.map(([title, tag, desc], idx) => (
                <li key={title} className="grid sm:grid-cols-[4rem_1fr] gap-2 py-7 first:pt-0">
                  <span className="font-mono text-xs text-muted sm:pt-1.5">{String(idx + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-x-4 gap-y-1 mb-2">
                      <h3 className="font-display font-bold text-lg text-ink">{title}</h3>
                      <span className="annun">{tag}</span>
                    </div>
                    <p className="text-body leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Why work with us */}
          <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
            <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">Why work with us</h2>
            <ul className="lg:col-span-8 grid md:grid-cols-3 gap-4">
              {reasons.map(([title, desc]) => (
                <li key={title} className="card p-6">
                  <h3 className="font-display font-bold text-lg text-ink mb-2">{title}</h3>
                  <p className="text-sm text-body leading-relaxed">{desc}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Call to action */}
          <PageCTA heading="Start with a free consultation" procurement>
            We review your current processes and data, then identify where AI can deliver practical value and what it
            would take.
          </PageCTA>
        </div>
      </div>
    </article>
  </>
);

export default Services;
