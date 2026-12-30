import { useState, type CSSProperties } from "react";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import Readout from "../components/Readout";
import ApplicationForm from "../components/ApplicationForm";
import { GENERAL_APPLICATION, howWeWork, ROLE_LOCATION, roles, type Role } from "../data/careers";

const CAREERS_EMAIL = "contact@aydenait.com";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

const perks = ["Hybrid in Markham/GTA", "Full-time, internships and contract", "Co-op welcome"];

const JobList = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="text-base font-semibold text-ink mb-3">{title}</h4>
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body leading-relaxed">
          <Icon name="check" className="w-4 h-4 shrink-0 mt-1 text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

// The kinds of role on offer, in the order they first appear, for the filter pills
const types = [...new Set(roles.map((r) => r.type))];

// Ignore case, accents and extra spaces, so "  RAG " and "rag" match the same roles
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();

const searchableText = (role: Role) =>
  [
    role.title,
    role.team,
    role.type,
    role.summary,
    role.about,
    ...role.details,
    ...role.duties.flatMap((d) => [d.heading, ...d.items]),
    ...role.qualifications,
    ...role.assets,
  ].join(" ");

// Open roles on Hey Markham (src/data/careers.ts, kept in step with the Hey Markham careers page). Each role expands to
// its full description; applications go through the form at the foot of the page (ApplicationForm, api/apply.ts).
const Careers = () => {
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<Role["type"] | null>(null);

  // The role the application form is set to; "Apply for this role" sets it and jumps to the form
  const [applyRole, setApplyRole] = useState(GENERAL_APPLICATION);

  const query = normalize(searchQuery);
  const filteredJobs = roles.filter(
    (role) => (!typeFilter || role.type === typeFilter) && (!query || normalize(searchableText(role)).includes(query)),
  );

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
              <p className="mt-5 text-lg text-body leading-relaxed">
                Several data quality interns and a community and growth intern, plus four more roles, to bring Hey Markham
                to more residents and more cities.
              </p>
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-3">
            <a href="#positions" className="key">
              See open roles <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
            </a>
            <a href="#apply" className="key-ghost">
              How to apply
            </a>
          </div>
        </PageHero>

        {/* How we work: principles set full width and side by side under rules, as About's are, so the page doesn't
            run three split sections of rows in a row */}
        <section aria-labelledby="how-we-work" className="section">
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

        {/* Open roles */}
        <section id="positions" aria-labelledby="positions-title" className="scroll-mt-20 section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <div className="lg:col-span-4" data-reveal>
              <h2 id="positions-title" className="h-sub text-ink">Open roles</h2>
              <p className="mt-4 text-body leading-relaxed">Select any role to see the full description.</p>
            </div>
            <div className="lg:col-span-8 min-w-0">
              {/* Search and filter */}
              <div className="relative">
                <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" />
                <input
                  id="role-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, skill or team"
                  aria-label="Search roles"
                  className="w-full pl-12 pr-12 py-3 bg-surface text-ink placeholder-muted border border-field hover:border-muted rounded-full focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted hover:text-ink"
                    aria-label="Clear search"
                  >
                    <Icon name="xMark" className="w-5 h-5" />
                  </button>
                )}
              </div>
              {types.length > 1 && (
                <div role="group" aria-label="Filter roles by type" className="mt-4 flex flex-wrap gap-2">
                  {[null, ...types].map((t) => {
                    const selected = typeFilter === t;
                    return (
                      <button
                        key={t ?? "all"}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setTypeFilter(t)}
                        className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                          selected ? "border-ink bg-ink text-paper" : "border-rule text-body hover:border-field hover:text-ink"
                        }`}
                      >
                        {t ?? "All roles"}
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="mt-5 mb-6 text-sm text-muted" aria-live="polite">
                {searchQuery || typeFilter
                  ? `Found ${filteredJobs.length} role${filteredJobs.length !== 1 ? "s" : ""}${typeFilter ? ` (${typeFilter.toLowerCase()})` : ""}${searchQuery ? ` matching “${searchQuery}”` : ""}`
                  : `${roles.length} open role${roles.length !== 1 ? "s" : ""}`}
              </p>

              {filteredJobs.length > 0 ? (
                <ul className="border-t border-rule">
                  {filteredJobs.map((job) => {
                    const expanded = expandedJob === job.title;
                    const panelId = `job-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                    return (
                      <li key={job.title} className="border-b border-rule">
                        <h3>
                          <button
                            type="button"
                            onClick={() => setExpandedJob(expanded ? null : job.title)}
                            aria-expanded={expanded}
                            aria-controls={expanded ? panelId : undefined}
                            className="group w-full text-left grid grid-cols-[1fr_auto] gap-4 py-6"
                          >
                            <span className="min-w-0">
                              {/* Each fact stays whole, so a narrow screen wraps between facts, never inside one */}
                              <span className="annun flex flex-wrap gap-x-1">
                                {[job.team, job.type, ROLE_LOCATION].map((fact, i, all) => (
                                  <span key={fact} className="whitespace-nowrap">
                                    {fact}
                                    {i < all.length - 1 && (
                                      <>
                                        <span aria-hidden="true" className="ml-1">·</span>
                                        <span className="sr-only">, </span>
                                      </>
                                    )}
                                  </span>
                                ))}
                              </span>
                              <span className="block mt-2 text-lg font-display font-semibold tracking-tight text-ink">{job.title}</span>
                              <span className="block mt-2 font-normal text-body leading-relaxed">{job.summary}</span>
                            </span>
                            <span className="inline-flex w-8 h-8 items-center justify-center rounded-full border border-rule text-muted group-hover:text-ink group-hover:border-field transition-colors">
                              <Icon name={expanded ? "minus" : "plus"} className="w-4 h-4" />
                            </span>
                          </button>
                        </h3>

                        {expanded && (
                          <div id={panelId} className="pb-10 pt-2">
                            <p className="text-body leading-relaxed max-w-3xl">{job.about}</p>
                            {job.details.length > 0 && (
                              <ul className="mt-5 flex flex-wrap gap-2">
                                {job.details.map((detail) => (
                                  <li key={detail} className="rounded-full border border-rule px-3 py-1 text-sm text-body">{detail}</li>
                                ))}
                              </ul>
                            )}
                            <h4 className="mt-10 text-base font-semibold text-ink">What you’ll do</h4>
                            <div className="mt-4 grid md:grid-cols-2 gap-x-10 gap-y-6">
                              {job.duties.map((group) => (
                                <div key={group.heading}>
                                  <p className="text-sm font-semibold text-ink mb-3">{group.heading}</p>
                                  <ul className="space-y-2">
                                    {group.items.map((item) => (
                                      <li key={item} className="flex gap-3 text-body leading-relaxed">
                                        <Icon name="check" className="w-4 h-4 shrink-0 mt-1 text-accent" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                            <div className="mt-10 pt-8 border-t border-rule grid md:grid-cols-2 gap-x-10 gap-y-8">
                              <JobList title="Qualifications" items={job.qualifications} />
                              <JobList title="Assets" items={job.assets} />
                              <JobList title="What success looks like" items={job.success} />
                            </div>
                            <a href="#apply" onClick={() => setApplyRole(job.title)} className="mt-10 key">
                              Apply for this role <Icon name="arrowRight" className="w-4 h-4" />
                            </a>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="border-y border-rule py-10">
                  <h3 className="text-lg font-display font-semibold tracking-tight text-ink">No roles found</h3>
                  <p className="mt-2 text-body">
                    {searchQuery ? `We couldn’t find any roles matching “${searchQuery}”` : "There are no open roles of this type right now."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setTypeFilter(null);
                    }}
                    className="mt-4 action"
                  >
                    Clear filters and view all roles
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* How to apply */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-20 section-tight border-t border-rule">
          {/* On wide screens the notes for applicants sit under the heading, beside the form, as Contact's "What happens
              next" does; on phones they follow the form */}
          <div className="container-x grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-8">
            <h2 id="apply-title" className="lg:col-span-4 h-sub text-ink" data-reveal>How to apply</h2>
            <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 min-w-0" data-reveal>
              <p className="max-w-3xl text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink">
                Send your résumé and a short note. We’ll reply by email.
              </p>
              <div className="mt-10 card p-6 md:p-10">
                <ApplicationForm roles={roles.map((r) => r.title)} role={applyRole} onRoleChange={setApplyRole} />
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2" data-reveal>
              <ul className="border-t border-rule text-sm text-body leading-relaxed">
                <li className="border-b border-rule py-4">If you meet most of the qualifications but not all, we’d still like to hear from you.</li>
                <li className="border-b border-rule py-4">Don’t see your role? Send a general application and tell us how you’d help.</li>
                <li className="border-b border-rule py-4">Accommodations are available on request for candidates taking part in all aspects of the selection process.</li>
              </ul>
              <p className="mt-5 text-sm text-muted">
                Prefer email? Send your application to{" "}
                <a href={`mailto:${CAREERS_EMAIL}`} className="link">{CAREERS_EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default Careers;
