import type { CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import BookingLink from "../components/BookingLink";
import { engagementSteps, solutions } from "../data/solutions";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import PageCTA from "../components/PageCTA";
import PageHero from "../components/PageHero";
import ProductCover from "../components/ProductCover";
import ServiceRow from "../components/ServiceCard";
import { Checkpoint } from "../components/SystemParts";
import { productHref } from "../lib/systems";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// Detail page for each service in src/data/solutions.ts
const ServicePage = () => {
  const { slug } = useParams();
  const service = solutions.find((s) => s.slug === slug);
  if (!service) return <NotFound />;
  const url = `https://aydenait.com/services/${service.slug}`;
  const product = projects.find((p) => p.productPage && p.productPage.slug === service.relatedProduct);
  const otherServices = solutions.filter((s) => s !== service);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.desc,
    url,
    areaServed: "CA",
    provider: { "@type": "Organization", name: "AydenAIT Solutions Inc.", url: "https://aydenait.com" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://aydenait.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://aydenait.com/services" },
      { "@type": "ListItem", position: 3, name: service.title, item: url },
    ],
  };

  return (
    <>
      <SEO
        title={`${service.title} | AydenAIT`}
        description={service.desc}
        ogUrl={url}
        canonical={url}
      />
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbSchema} />

      <article className="text-body">
        <PageHero
          title={service.title}
          lead={service.desc}
          crumbs={[{ to: "/", label: "Home" }, { to: "/services", label: "Services" }, { label: service.title }]}
        >
          <div className="flex flex-wrap gap-3">
            <BookingLink arrow className="key">Book a free consultation</BookingLink>
            <Link to={`/contact?topic=${service.slug}`} className="key-ghost">
              Send us a message
            </Link>
          </div>
        </PageHero>

        {/* What we can build, or advise on */}
        <section aria-labelledby="use-cases" className="section">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="use-cases" className="lg:col-span-4 h-sub text-ink" data-reveal>
              {service.consulting ? "What we advise on" : "What we can build"}
            </h2>
            <ul className="lg:col-span-8 min-w-0 border-t border-rule">
              {service.useCases.map((useCase) => (
                <li key={useCase.title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-6" data-reveal>
                  <h3 className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{useCase.title}</h3>
                  <p className="md:col-span-7 text-body leading-relaxed">{useCase.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proof: the product the service is based on, with its human checkpoint, or how the service is grounded */}
        <section aria-labelledby="proof" className="section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="proof" className="lg:col-span-4 h-sub text-ink" data-reveal>
              {product ? "Built into our own products" : (service.proofTitle ?? "Built to fit")}
            </h2>
            <div className="lg:col-span-8 min-w-0">
              <p className="max-w-2xl text-xl md:text-2xl leading-snug tracking-[-0.01em] text-ink" data-reveal>{service.proof}</p>
              {product && (
                <div className="mt-10" data-reveal>
                  <Link to={productHref(product)} className="group block" aria-label={`See how ${product.title} works`}>
                    <ProductCover
                      project={product}
                      sizes="(min-width: 1152px) 740px, (min-width: 1024px) 62vw, calc(100vw - 2rem)"
                      className="transition-colors group-hover:border-field"
                    />
                  </Link>
                  <Checkpoint project={product} className="mt-4 sm:grid-cols-2" />
                  {product.disclaimer && <p className="mt-4 text-xs text-muted">{product.disclaimer}</p>}
                  <Link to={productHref(product)} className="mt-6 action">
                    See how {product.title} works <Icon name="arrowRight" className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* How we work: four stages, and the client decides at each one */}
        <section aria-labelledby="how-we-work" className="section-tight border-t border-rule">
          <div className="container-x">
            <h2 id="how-we-work" className="h-sub text-ink" data-reveal>How we work</h2>
            <ol className="mt-12 md:mt-16 grid gap-y-10 md:grid-cols-4 md:gap-x-8" data-reveal>
              {engagementSteps.map((step, i) => (
                <li key={step.title} className="relative pl-10 md:pl-0 md:pt-12">
                  <span aria-hidden="true" className={`absolute left-0.5 top-1.5 md:left-0 md:top-0 w-3 h-3 rounded-full ring-4 ring-paper ${i === 0 ? "bg-accent" : "bg-field"}`} />
                  {i < engagementSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="trace absolute bg-rule left-[7px] top-7 -bottom-9 w-px md:left-6 md:right-[-2rem] md:top-[5px] md:bottom-auto md:w-auto md:h-px"
                      style={delay(200 + i * 250)}
                    />
                  )}
                  <p className="font-mono text-xs text-muted">Stage {i + 1}</p>
                  <h3 className="mt-2 text-lg font-display font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm text-body leading-relaxed">{step.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-14 pt-8 border-t border-rule text-body">
              People stay in control: every system has a clear point where a person reviews the result.{" "}
              <Link to="/security" className="link">How we protect your data</Link>
            </p>
          </div>
        </section>

        {/* Other services */}
        <section aria-labelledby="other-services" className="section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="other-services" className="lg:col-span-4 h-sub text-ink" data-reveal>Other services</h2>
            <ul className="lg:col-span-8 min-w-0 border-t border-rule" data-reveal>
              {otherServices.map((other) => (
                <ServiceRow key={other.slug} service={other} proof={false} />
              ))}
            </ul>
          </div>
        </section>

        <div className="container-x">
          <PageCTA heading="Talk to us about your project" topic={service.slug} procurement>
            Start with a free consultation. We will tell you honestly whether AI is the right fit and what it would take.
          </PageCTA>
        </div>
      </article>
    </>
  );
};

export default ServicePage;
