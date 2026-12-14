import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import PageCTA from "../components/PageCTA";
import PageHero from "../components/PageHero";
import BookingLink from "../components/BookingLink";
import Icon from "../components/Icon";
import ProductExplorer from "../components/ProductExplorer";
import { FeaturedProduct } from "../components/ProductStage";
import SectionHead from "../components/SectionHead";
import { sectors } from "../lib/systems";

const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);

// What every product in the collection shares, whatever its sector
const standard = [
  { title: "Checkable results", desc: "Answers show their sources and scores show their reasons, so every result can be checked and defended." },
  { title: "A person decides", desc: "Each product has a clear point where a person reviews the result before it counts, or keeps every decision with the people using it." },
  { title: "Built to run", desc: "Designed, built and supported in-house, with documentation and knowledge transfer, in the cloud or on premises." },
];

// The collection: the featured product first, then every product in the explorer (filter by sector, select one to
// preview it), then what every product shares. Built entirely from src/data/projects.ts.
const Products = () => (
  <>
    <SEO
      title="Products - AI platforms | AydenAIT"
      description="AI products built by AydenAIT: Faculty Workload, CodeProvenance, DeepRubric, ExamFlow, ExamSlot, and TA and faculty onboarding portals for universities, the Hey Markham assistant and AlphOpt options analysis."
      keywords="AI products, AI in higher education, code similarity detection, AI grading, exam seating, makeup exam scheduling, faculty onboarding, TA training, AI city services assistant, options analysis"
      ogUrl="https://aydenait.com/products"
      canonical="https://aydenait.com/products"
    />

    <article className="text-body">
      <PageHero
        title="Products"
        lead="A growing collection of AI products, designed, built and supported by AydenAIT."
        aside={
          <dl className="border-t border-rule">
            {sectors.map((sector) => (
              <div key={sector} className="flex items-baseline justify-between gap-6 py-3.5 border-b border-rule">
                <dt className="text-body">{sector}</dt>
                <dd className="font-mono text-sm text-ink">{projects.filter((p) => p.sector === sector).length}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-3.5">
              <dt className="font-semibold text-ink">Products in the collection</dt>
              <dd className="font-mono text-sm text-ink">{projects.length}</dd>
            </div>
          </dl>
        }
      >
        <div className="flex flex-wrap gap-3">
          <a href="#collection" className="key">
            Explore the collection <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
          </a>
          <BookingLink arrow className="key-ghost">Book a free consultation</BookingLink>
        </div>
      </PageHero>

      {/* The featured product, continuing the night stage */}
      <section aria-label="Featured product" className="scheme-night relative overflow-hidden bg-paper section-tight pb-24 md:pb-32">
        <div className="relative container-x">
          <FeaturedProduct />
        </div>
      </section>

      {/* Every product, by sector */}
      <section id="collection" aria-labelledby="collection-title" className="scroll-mt-20 section">
        <div className="container-x">
          <SectionHead id="collection-title" title="The collection">
            Filter by sector and choose a product to preview it, or open its page to see how it works and where people
            decide.
          </SectionHead>
          <div data-reveal>
            <ProductExplorer filterable idPrefix="catalogue" />
          </div>
          {reserved > 0 && (
            <p className="mt-12 border-t border-rule pt-8 text-body">
              <span className="font-semibold text-ink">More to come.</span> {reserved === 1 ? "One more product we have built" : `${reserved} more products we have built`} will
              be shown here once {reserved === 1 ? "it is" : "they are"} ready to publish.
            </p>
          )}
        </div>
      </section>

      {/* What every product shares */}
      <section aria-labelledby="standard-title" className="section border-t border-rule">
        <div className="container-x">
          <SectionHead id="standard-title" title="One standard across the collection">
            Different sectors, the same way of working: the system does the calculations; people make the decisions.
          </SectionHead>
          <ul className="grid md:grid-cols-3 gap-x-10 gap-y-10">
            {standard.map((item) => (
              <li key={item.title} className="border-t border-rule pt-7" data-reveal>
                <h3 className="text-xl font-display font-semibold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-body leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
          <p className="mt-14 text-body">
            Need something the collection doesn't cover?{" "}
            <Link to="/services" className="link">See how we build custom AI solutions</Link>.
          </p>
        </div>
      </section>

      <div className="container-x">
        <PageCTA heading="Want to see it in action?" procurement>
          We would be pleased to demonstrate these products, explain how they were built, and discuss what a similar
          project could look like for your organization.
        </PageCTA>
      </div>
    </article>
  </>
);

export default Products;
