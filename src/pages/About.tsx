import type { ReactNode } from "react";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import { heyMarkhamLinks } from "../data/projects";
import { team, teamNote } from "../data/team";
import PageCTA from "../components/PageCTA";
import PageHero from "../components/PageHero";
import ProductRow from "../components/ProductRow";
import { Link } from "react-router-dom";
import { featuredProject } from "../lib/systems";
import { atAGlance, principles } from "../data/company";

// A split section: the heading in the left four columns, the content in the right eight
const Split = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section aria-labelledby={id} className="section-tight border-t border-rule">
    <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
      <h2 id={id} className="lg:col-span-4 h-sub text-ink" data-reveal>{title}</h2>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </div>
  </section>
);

const About = () => {
  const product = featuredProject;
  return (
    <>
      <SEO
        title="About AydenAIT Solutions - makers of Hey Markham"
        description="AydenAIT Solutions is a Toronto software startup. We design, build and run Hey Markham, an AI assistant that answers residents from official city information."
        keywords="about AydenAIT, AydenAIT Solutions, Hey Markham, Toronto software startup, civic technology"
        ogUrl="https://www.aydenait.com/about"
        canonical="https://www.aydenait.com/about"
      />

      <article className="text-body">
        <PageHero
          title="About AydenAIT"
          lead="A Toronto software startup. We make Hey Markham, an AI assistant that helps residents get answers about their city, with the sources to check them."
        >
          <div className="flex flex-wrap items-center gap-3">
            <a href={heyMarkhamLinks.site} className="key">
              Visit Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
            <Link to={heyMarkhamLinks.careers} className="key-ghost">
              Careers <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </PageHero>

        {/* The company: an editorial opening paragraph, then the rest at reading size */}
        <section aria-labelledby="story" className="section">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="story" className="lg:col-span-4 h-sub text-ink" data-reveal>The company</h2>
            <div className="lg:col-span-8 max-w-3xl" data-reveal>
              <p className="text-2xl md:text-[2rem] leading-snug md:leading-[1.3] tracking-[-0.015em] text-ink">
                City information is spread across many pages and documents, and the answer a resident needs often belongs to
                another public body altogether. We started AydenAIT to fix that with a product.
              </p>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-body">
                <p>
                  Hey Markham is that product. Residents ask in their own words and language, and it answers from official
                  city information, lists every source, and points them to whoever handles what they need.
                </p>
                <p>
                  We design, build and operate it ourselves as software: one product, set up for each city from its own
                  official information. Residents use it free; municipalities subscribe to offer it to their residents.
                </p>
                <p>
                  Hey Markham is in a pilot today, live in the browser and the iPhone and Android app for Markham residents,
                  in English, French, Mandarin and Cantonese. We ship updates most days and publish a release note for each one.
                </p>
                <a href={heyMarkhamLinks.releases} className="action">
                  Read the release notes <Icon name="arrowUpRight" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* The company in a few facts, as rows */}
        <Split id="glance" title="At a glance">
          <dl className="border-t border-rule" data-reveal>
            {atAGlance.map((fact) => (
              <div key={fact.term} className="grid sm:grid-cols-12 gap-x-8 gap-y-1 border-b border-rule py-4">
                <dt className="sm:col-span-4 text-muted">{fact.term}</dt>
                <dd className="sm:col-span-8 text-ink">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Split>

        {/* The product, by name */}
        {product && (
          <Split id="product" title="Our product">
            <ProductRow product={product} reveal />
          </Split>
        )}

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
                    {person.bio && <p className="mt-3 text-body leading-relaxed">{person.bio}</p>}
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
            {teamNote && <p className="mt-6 text-body leading-relaxed">{teamNote}</p>}
          </Split>
        )}

        {/* How we build: set full width and larger, two by two */}
        <section aria-labelledby="how-we-build" className="section border-t border-rule">
          <div className="container-x">
            <h2 id="how-we-build" className="h-section text-ink" data-reveal>How we build</h2>
            <ul className="mt-12 md:mt-16 grid md:grid-cols-2 gap-x-12 lg:gap-x-16">
              {principles.map(({ title, text: desc }) => (
                <li key={title} className="border-t border-rule pt-7 pb-10 md:pb-14" data-reveal>
                  <h3 className="text-2xl md:text-[1.75rem] font-display font-semibold tracking-tight leading-tight text-ink">{title}</h3>
                  <p className="mt-3 max-w-md text-lg text-body leading-relaxed">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Getting in touch */}
        <Split id="contact" title="Contact">
          <address className="not-italic text-lg leading-relaxed text-body" data-reveal>
            AydenAIT Solutions Inc.
            <br />
            Toronto, Ontario, Canada
            <br />
            <a href="mailto:contact@aydenait.com" className="link">contact@aydenait.com</a> ·{" "}
            <a href="tel:+12898599523" className="link whitespace-nowrap">(289) 859-9523</a>
          </address>
        </Split>

        <div className="container-x">
          <PageCTA />
        </div>
      </article>
    </>
  );
};
export default About;
