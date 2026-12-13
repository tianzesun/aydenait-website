import { useState } from "react";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import Backdrop from "../components/Backdrop";
import { howWeWork, ROLE_LOCATION, roles, type Role } from "../data/careers";

const CAREERS_EMAIL = "contact@aydenait.com";

const perks = ["Hybrid in Markham/GTA", "Full-time, internships and contract", "Co-op welcome"];

const applySteps = [
  "Put the role title in the subject line",
  "Attach your résumé, and a cover letter if you like (PDF preferred)",
  "Add a link to your portfolio, GitHub or LinkedIn, if you have one",
];

const JobList = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="annun mb-3">{title}</h4>
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body leading-relaxed">
          <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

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

// Open roles on Hey Markham (src/data/careers.ts, kept in step with the Hey Markham careers page). Applications go by
// email; each role expands to its full description.
const Careers = () => {
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const applyHref = (position?: string) =>
    `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${position ?? "General"}`)}`;

  const query = normalize(searchQuery);
  const filteredJobs = roles.filter((role) => !query || normalize(searchableText(role)).includes(query));

  return (
    <>
      <SEO
        title="Careers at AydenAIT - Build AI people can trust"
        description="Hybrid roles in Markham and the GTA on Hey Markham, AydenAIT's assistant for residents: AI/RAG and full-stack engineering, data quality and community internships, municipal partnerships, and privacy, security and accessibility."
        keywords="AI jobs Markham, AI jobs Toronto, RAG engineer, full-stack engineer React Native, data quality internship, co-op internship GTA, municipal business development, privacy and accessibility advisor"
        ogUrl="https://aydenait.com/careers"
        canonical="https://aydenait.com/careers"
      />

      <article className="text-body">
        {/* Hero */}
        <header className="relative overflow-hidden">
          <Backdrop />
          <div className="relative max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-16">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-5">Careers</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-6">Build AI people can trust</h1>
                <p className="text-xl md:text-2xl leading-snug text-body">
                  Help every resident get answers from their city. We're hiring for Hey Markham, our assistant for Markham
                  residents.
                </p>
              </div>
              <div className="lg:col-span-5">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 annun mb-6">
                  {perks.map((perk) => <li key={perk}>{perk}</li>)}
                </ul>
                <p className="text-body leading-relaxed mb-8">
                  Several data quality interns and a community and growth intern, plus four more roles, to bring Hey Markham
                  to more residents and more cities.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a href="#positions" className="key">
                    See open roles <span aria-hidden="true">→</span>
                  </a>
                  <a href="#apply" className="key-ghost">
                    How to apply
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="border-t border-rule">
          <div className="max-w-6xl mx-auto px-4">
            {/* How we work */}
            <section className="grid lg:grid-cols-12 gap-6 py-20">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">How we work</h2>
              <dl className="lg:col-span-8 grid sm:grid-cols-3 gap-4">
                {howWeWork.map(({ title, text }) => (
                  <div key={title} className="card p-6">
                    <dt className="font-display font-bold text-lg text-ink mb-3">{title}</dt>
                    <dd className="text-body leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Open roles */}
            <section id="positions" className="scroll-mt-20 grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
              <div className="lg:col-span-4">
                <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-2">Open roles</h2>
                <p className="text-body">Select any role to see the full description.</p>
              </div>
              <div className="lg:col-span-8">
                {/* Search */}
                <div className="relative mb-2">
                  <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" />
                  <input
                    id="role-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, skill or team"
                    aria-label="Search roles"
                    className="w-full pl-12 pr-12 py-3 bg-glass text-ink placeholder-muted border border-field hover:border-muted rounded-full focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/20 transition"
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
                <p className="text-sm text-muted mb-6" aria-live="polite">
                  {searchQuery
                    ? `Found ${filteredJobs.length} role${filteredJobs.length !== 1 ? "s" : ""} matching "${searchQuery}"`
                    : `${roles.length} open role${roles.length !== 1 ? "s" : ""}`}
                </p>

                {filteredJobs.length > 0 ? (
                  <ul className="space-y-3">
                    {filteredJobs.map((job) => {
                      const expanded = expandedJob === job.title;
                      const panelId = `job-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                      return (
                        <li key={job.title} className="card px-5 sm:px-6">
                          <button
                            type="button"
                            onClick={() => setExpandedJob(expanded ? null : job.title)}
                            aria-expanded={expanded}
                            aria-controls={expanded ? panelId : undefined}
                            className="group w-full text-left grid grid-cols-[1fr_auto] gap-4 py-6"
                          >
                            <span>
                              <span className="block annun mb-2">{job.team} · {job.type} · {ROLE_LOCATION}</span>
                              <span className="block font-display font-bold text-lg text-ink group-hover:text-accent transition-colors mb-2">{job.title}</span>
                              <span className="block text-body leading-relaxed">{job.summary}</span>
                            </span>
                            <span className="inline-flex w-8 h-8 items-center justify-center rounded-full border border-rule text-muted group-hover:text-accent group-hover:border-field transition-colors">
                              <Icon name={expanded ? "minus" : "plus"} className="w-4 h-4" />
                            </span>
                          </button>

                          {expanded && (
                            <div id={panelId} className="pb-8 pt-6 border-t border-rule">
                              <p className="text-body leading-relaxed max-w-3xl">{job.about}</p>
                              {job.details.length > 0 && (
                                <ul className="mt-5 flex flex-wrap gap-2">
                                  {job.details.map((detail) => (
                                    <li key={detail} className="rounded-full border border-rule bg-glass px-3 py-1 text-sm text-body">{detail}</li>
                                  ))}
                                </ul>
                              )}
                              <h4 className="annun mt-8 mb-4">What you'll do</h4>
                              <div className="grid md:grid-cols-2 gap-x-10 gap-y-6">
                                {job.duties.map((group) => (
                                  <div key={group.heading}>
                                    <p className="font-display font-bold text-ink mb-3">{group.heading}</p>
                                    <ul className="space-y-2">
                                      {group.items.map((item) => (
                                        <li key={item} className="flex gap-3 text-body leading-relaxed">
                                          <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                              <div className="mt-8 pt-8 border-t border-rule grid md:grid-cols-2 gap-x-10 gap-y-8">
                                <JobList title="Qualifications" items={job.qualifications} />
                                <JobList title="Assets" items={job.assets} />
                                <JobList title="What success looks like" items={job.success} />
                              </div>
                              <a href={applyHref(job.title)} className="mt-8 key">
                                Apply for this role <span aria-hidden="true">→</span>
                              </a>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="card p-8">
                    <h3 className="font-display font-bold text-lg text-ink mb-2">No roles found</h3>
                    <p className="text-body mb-4">We couldn't find any roles matching "{searchQuery}"</p>
                    <button type="button" onClick={() => setSearchQuery("")} className="text-sm font-semibold text-accent hover:text-accent-strong transition-colors">
                      Clear search and view all roles
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* How to apply */}
            <section id="apply" className="scroll-mt-20 grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">How to apply</h2>
              <div className="lg:col-span-8">
                <p className="text-xl md:text-2xl leading-relaxed text-ink mb-8">
                  Email your résumé and a short note about yourself. We'll reply by email.
                </p>
                <ol className="divide-y divide-rule mb-10">
                  {applySteps.map((step, idx) => (
                    <li key={step} className="grid grid-cols-[4rem_1fr] gap-2 py-4 first:pt-0">
                      <span className="font-mono text-xs text-muted pt-1.5">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="text-lg text-body">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <a href={applyHref()} className="key">
                    Email your application <span aria-hidden="true">→</span>
                  </a>
                  <a href={`mailto:${CAREERS_EMAIL}`} className="link font-semibold">{CAREERS_EMAIL}</a>
                </div>
                <div className="space-y-2 text-sm text-muted max-w-2xl">
                  <p>If you meet most of the qualifications but not all, we'd still like to hear from you.</p>
                  <p>Don't see your role? Send a general application and tell us how you'd help.</p>
                  <p>Accommodations are available on request for candidates taking part in all aspects of the selection process.</p>
                  <p>All applications are confidential.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
};

export default Careers;
