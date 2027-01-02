import { useState, type CSSProperties } from "react";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import Readout from "../components/Readout";
import ApplicationForm from "../components/ApplicationForm";
import RoleList from "../components/RoleList";
import { CAREERS_EMAIL, GENERAL_APPLICATION, howWeWork, roles } from "../data/careers";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const perks = ["Hybrid in Markham/GTA", "Full-time, internships and contract", "Co-op welcome"];

// The careers index: how we work, the open roles (each links to its own page, pages/CareerRole.tsx), and a general
// application for anyone whose role isn’t listed (ApplicationForm, api/apply.ts).
const Careers = () => {
  const [applyRole, setApplyRole] = useState(GENERAL_APPLICATION);

  return (
    <>
      <SEO
        title="Careers at AydenAIT - Build AI people can trust"
        description="Hybrid roles in Markham and the GTA on Hey Markham, our assistant for residents: AI and full-stack engineering, data quality, partnerships and accessibility."
        keywords="AI jobs Markham, AI jobs Toronto, RAG engineer, full-stack engineer React Native, data quality internship, co-op internship GTA, municipal business development, privacy and accessibility advisor"
        ogUrl="https://www.aydenait.com/careers"
        canonical="https://www.aydenait.com/careers"
      />

      <article className="text-body">
        <PageHero
          title="Work with us"
          lead="Help every resident get answers from their city. We’re hiring for Hey Markham, our assistant for Markham residents."
          aside={
            <div className="lg:border-l lg:border-rule lg:pl-8">
              <Readout items={perks} />
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-3">
            <a href="#positions" className="key">
              See open roles <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
            </a>
            <a href="#apply" className="key-ghost">
              Send a general application
            </a>
          </div>
        </PageHero>

        {/* Open roles first: it’s what most people come for */}
        <section id="positions" aria-labelledby="positions-title" className="scroll-mt-20 section-tight">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <div className="lg:col-span-4" data-reveal>
              <h2 id="positions-title" className="h-sub text-ink">Open roles</h2>
              <p className="mt-4 text-body leading-relaxed">
                {roles.length} open role{roles.length !== 1 ? "s" : ""}. Each one has its own page with the full description.
              </p>
            </div>
            <div className="lg:col-span-8 min-w-0" data-reveal>
              <RoleList roles={roles} />
            </div>
          </div>
        </section>

        {/* How we work: set full width and side by side under rules, as About's principles are */}
        <section aria-labelledby="how-we-work" className="section border-t border-rule">
          <div className="container-x">
            <h2 id="how-we-work" className="h-section text-ink" data-reveal>How we work</h2>
            <ul className="mt-12 md:mt-16 grid md:grid-cols-3 gap-x-10 lg:gap-x-16">
              {howWeWork.map(({ title, text }, i) => (
                <li key={title} className="border-t border-rule pt-7 pb-10 md:pb-0" data-reveal style={delay(i * 120)}>
                  <h3 className="text-2xl font-display font-semibold tracking-tight leading-tight text-ink">{title}</h3>
                  <p className="mt-3 max-w-md text-lg text-body leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* A general application, for a role that isn't listed */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-20 section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-8">
            <h2 id="apply-title" className="lg:col-span-4 h-sub text-ink" data-reveal>Don’t see your role?</h2>
            <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 min-w-0" data-reveal>
              <p className="max-w-3xl text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink">
                Send your résumé and tell us how you’d help. We’ll reply by email.
              </p>
              <div className="mt-10 card p-6 md:p-10">
                <ApplicationForm roles={roles.map((r) => r.title)} role={applyRole} onRoleChange={setApplyRole} />
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2" data-reveal>
              <p className="text-sm text-body leading-relaxed">
                Applying for a listed role? Open it from the <a href="#positions" className="link">list above</a> and
                apply from its page.
              </p>
              <p className="mt-5 text-sm text-muted">
                Prefer email? Write to <a href={`mailto:${CAREERS_EMAIL}`} className="link">{CAREERS_EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default Careers;
