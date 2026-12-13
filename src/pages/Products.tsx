import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import PageCTA from "../components/PageCTA";
import BookingLink from "../components/BookingLink";
import Backdrop from "../components/Backdrop";
import ProductCarousel from "../components/ProductCarousel";
import ProductCard from "../components/ProductCard";
import { hueStyle, sysCode } from "../lib/systems";

const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);

// The collection: the carousel first (one product at a time, arrows to browse, the cover opens the product
// page), then the catalogue of every product at a glance, with the numbers still to be published held open.
const Products = () => (
  <>
    <SEO
      title="Products - AI platforms | AydenAIT"
      description="AI products built by AydenAIT: CodeProvenance, DeepRubric, ExamFlow, a faculty workload system and a TA onboarding and training system for universities, the Hey Markham assistant and AlphOpt."
      keywords="AI products, AI in higher education, code similarity detection, AI grading, TA training, AI city services assistant, options analysis AI"
      ogUrl="https://aydenait.com/products"
      canonical="https://aydenait.com/products"
    />

    <article className="text-body">
      <header className="relative overflow-hidden">
        <Backdrop />
        <div className="relative max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-10 md:pb-14">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 min-w-0">
              <p className="eyebrow mb-5">The collection</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-6">Our products</h1>
              <p className="text-xl md:text-2xl leading-snug text-body">AI products designed, built and supported by AydenAIT.</p>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <p className="text-body leading-relaxed mb-8">
                {projects.length} products for higher education, civic services and financial services, each keeping a person
                in charge of the decisions that matter. Browse with the arrows, or open a product to see every screen.
              </p>
              <div className="flex flex-wrap gap-3">
                <BookingLink arrow className="key">Book a free consultation</BookingLink>
                <Link to="/services" className="key-ghost">
                  Explore services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 pb-16 md:pb-20">
          <ProductCarousel label="Our products" />
        </div>
      </header>

      <div className="border-t border-rule">
        <div className="max-w-6xl mx-auto px-4">
          {/* Every product at a glance */}
          <section aria-labelledby="catalogue-title" className="py-16 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow mb-4">Catalogue</p>
                <h2 id="catalogue-title" className="text-3xl md:text-4xl font-display font-bold tracking-tight text-ink">Every product at a glance</h2>
              </div>
              <p className="annun">
                <span className="text-ink">{String(projects.length).padStart(2, "0")}</span> products
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <li key={project.title}>
                  <ProductCard project={project} />
                </li>
              ))}
              {/* Numbers held for products still to be published */}
              {Array.from({ length: reserved }, (_, k) => (
                <li
                  key={`reserved-${k}`}
                  style={hueStyle(projects.length + k)}
                  className="rounded-2xl border border-dashed border-rule p-5 sm:p-6 flex flex-col min-h-72"
                >
                  <span aria-hidden="true" className="numeral text-6xl">{sysCode(projects.length + k)}</span>
                  <p className="mt-auto pt-10 text-xl font-display font-bold tracking-tight text-ink">
                    <span className="sr-only">No. {sysCode(projects.length + k)}: </span>
                    Next in the collection
                  </p>
                  <p className="mt-2 text-sm text-body leading-relaxed">A product we have built, shown here once it is ready to publish.</p>
                </li>
              ))}
            </ul>
          </section>

          <PageCTA heading="Want to see it in action?" procurement>
            We would be pleased to demonstrate these products, explain how they were built, and discuss what a similar
            project could look like for your organization.
          </PageCTA>
        </div>
      </div>
    </article>
  </>
);

export default Products;
