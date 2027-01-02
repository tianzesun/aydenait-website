import { useState, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import ApplicationForm from "../components/ApplicationForm";
import RoleList from "../components/RoleList";
import NotFound from "./NotFound";
import { CAREERS_EMAIL, roleBySlug, roles, ROLE_LOCATION, type Role } from "../data/careers";

// A heading and its content in the reading column
const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-14 first:mt-0">
    <h2 className="text-2xl font-display font-semibold tracking-tight text-ink">{title}</h2>
    <div className="mt-5">{children}</div>
  </section>
);

// Plain bullets: a job description is read, not scanned for check marks
const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 text-lg text-body leading-relaxed">
    {items.map((item) => (
      <li key={item} className="flex gap-4">
        <span aria-hidden="true" className="mt-[0.8em] w-1.5 h-1.5 shrink-0 rounded-full bg-muted" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

// The facts a candidate checks first, as a definition list
const facts = (role: Role): [string, string[]][] =>
  (
    [
      ["Team", [role.team]],
      ["Type", [role.type]],
      ["Location", [ROLE_LOCATION]],
      ["Details", role.details],
    ] as [string, string[]][]
  ).filter(([, lines]) => lines.length > 0);

const pageTitle = (role: Role) => {
  const full = `${role.title} | AydenAIT careers`;
  const short = `${role.title} | AydenAIT`;
  return full.length <= 60 ? full : short.length <= 60 ? short : role.title;
};

// One open role, at /careers/<slug> (src/data/careers.ts): what the job is, the work, who we’re looking for, and
// the application form set to this role. Unknown slugs show the 404 page.
const CareerRole = () => {
  const { slug } = useParams();
  const role = roleBySlug(slug);
  const [applyRole, setApplyRole] = useState(role?.title ?? "");

  if (!role) return <NotFound />;
  const url = `https://www.aydenait.com/careers/${role.slug}`;
  const others = roles.filter((r) => r.slug !== role.slug);

  return (
    <>
      <SEO title={pageTitle(role)} description={role.summary} ogUrl={url} canonical={url} />

      <article className="text-body">
        <PageHero
          title={role.title}
          lead={role.summary}
          crumbs={[{ to: "/careers", label: "Careers" }, { label: role.title }]}
        >
          <a href="#apply" className="key">
            Apply for this role <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
          </a>
        </PageHero>

        <div className="section-tight">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-12">
            {/* The facts: first on a phone, beside the reading from 1024px */}
            <aside aria-label="About this role" className="lg:col-span-4 lg:col-start-9 lg:row-start-1">
              <div className="lg:sticky lg:top-24">
                <dl className="border-t border-rule">
                  {facts(role).map(([term, detail]) => (
                    <div key={term} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-rule py-4 text-sm">
                      <dt className="text-muted">{term}</dt>
                      <dd className="text-ink space-y-1">
                        {detail.map((line) => <p key={line}>{line}</p>)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-sm text-muted leading-relaxed">
                  Questions about the role? Email{" "}
                  <a href={`mailto:${CAREERS_EMAIL}`} className="link">{CAREERS_EMAIL}</a>.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 min-w-0 max-w-2xl">
              <Part title="About the role">
                <div className="space-y-5 text-lg text-body leading-relaxed">
                  {role.intro.map((p) => <p key={p}>{p}</p>)}
                </div>
              </Part>
              <Part title="What you’ll do">
                <div className="space-y-10">
                  {role.work.map((group) => (
                    <div key={group.heading}>
                      <h3 className="mb-4 text-lg font-semibold text-ink">{group.heading}</h3>
                      <Bullets items={group.items} />
                    </div>
                  ))}
                </div>
              </Part>
              <Part title="What we’re looking for">
                <Bullets items={role.lookingFor} />
                <p className="mt-6 text-body leading-relaxed">
                  If you meet most of this but not all of it, apply anyway.
                </p>
              </Part>
            </div>
          </div>
        </div>

        {/* Apply, with the form set to this role */}
        <section id="apply" aria-labelledby="apply-title" className="scroll-mt-20 section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-x-12 gap-y-8">
            <h2 id="apply-title" className="lg:col-span-4 h-sub text-ink" data-reveal>Apply</h2>
            <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2 min-w-0" data-reveal>
              <p className="max-w-3xl text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink">
                Send your résumé and a short note on why this role. We’ll reply by email.
              </p>
              <div className="mt-10 card p-6 md:p-10">
                <ApplicationForm roles={roles.map((r) => r.title)} role={applyRole} onRoleChange={setApplyRole} />
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2" data-reveal>
              <p className="text-sm text-body leading-relaxed">
                Accommodations are available on request at every stage of hiring.
              </p>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section aria-labelledby="other-roles" className="section-tight border-t border-rule">
            <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
              <h2 id="other-roles" className="lg:col-span-4 h-sub text-ink" data-reveal>Other open roles</h2>
              <div className="lg:col-span-8 min-w-0" data-reveal>
                <RoleList roles={others} />
              </div>
            </div>
          </section>
        )}
      </article>
    </>
  );
};

export default CareerRole;
