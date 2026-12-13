import Icon from "../components/Icon";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import BookingLink from "../components/BookingLink";
import { engagementSteps, solutions } from "../data/solutions";
import { projects } from "../data/projects";
import NotFound from "./NotFound";
import PageCTA from "../components/PageCTA";
import Backdrop from "../components/Backdrop";
import { Checkpoint, SystemFrame } from "../components/SystemParts";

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
        {/* Hero */}
        <header className="relative overflow-hidden">
          <Backdrop />
          <div className="relative max-w-6xl mx-auto px-4 pt-8 md:pt-12 pb-16">
            <nav className="font-mono text-xs uppercase tracking-widest text-muted mb-10" aria-label="Breadcrumb">
              <Link to="/" className="inline-block py-1 hover:text-ink transition-colors">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link to="/services" className="inline-block py-1 hover:text-ink transition-colors">Services</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-body">{service.title}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-5">Service</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink">{service.title}</h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-xl leading-snug text-body mb-8">{service.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <BookingLink arrow className="key">
                    Book a free consultation
                  </BookingLink>
                  <Link to={`/contact?topic=${service.slug}`} className="key-ghost">
                    Send us a message
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="border-t border-rule">
          <div className="max-w-6xl mx-auto px-4">
            {/* What we can build */}
            <section className="grid lg:grid-cols-12 gap-6 py-20">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">{service.consulting ? "What we advise on" : "What we can build"}</h2>
              <dl className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
                {service.useCases.map((useCase) => (
                  <div key={useCase.title} className="card p-6">
                    <dt className="font-display font-bold text-lg text-ink mb-2">{useCase.title}</dt>
                    <dd className="text-sm text-body leading-relaxed">{useCase.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Proof */}
            <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">
                {product ? "Built into our own products" : (service.proofTitle ?? "Built to fit")}
              </h2>
              <div className="lg:col-span-8 min-w-0">
                <p className="text-2xl md:text-3xl leading-snug text-ink max-w-2xl">{service.proof}</p>
                {product && (
                  <>
                    {/* The product that proves the service: its own screen and human checkpoint, or the checkpoint alone
                        until a screen is supplied (an empty "coming soon" frame proves nothing) */}
                    {product.screenshots?.some((s) => s.device !== "phone") ? (
                      <div className="mt-8">
                        <SystemFrame project={product} sizes="(min-width: 1024px) 740px, calc(100vw - 3rem)" />
                      </div>
                    ) : (
                      <Checkpoint project={product} className="mt-8 sm:grid-cols-2" />
                    )}
                    {product.disclaimer && <p className="mt-3 px-1 text-xs text-muted">{product.disclaimer}</p>}
                    <Link to={`/products/${product.productPage!.slug}`} className="key-ghost mt-6">
                      See how {product.title} works <Icon name="arrowRight" className="w-4 h-4" />
                    </Link>
                  </>
                )}
              </div>
            </section>

            {/* How we work */}
            <section className="grid lg:grid-cols-12 gap-6 py-20 border-t border-rule">
              <h2 className="lg:col-span-4 text-2xl md:text-3xl font-display font-bold tracking-tight text-ink">How we work</h2>
              <div className="lg:col-span-8">
                <ol className="divide-y divide-rule">
                  {engagementSteps.map((step, idx) => (
                    <li key={step.title} className="grid sm:grid-cols-[4rem_1fr] gap-2 py-7 first:pt-0">
                      <span className="font-mono text-xs text-muted sm:pt-1.5">{String(idx + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="font-display font-bold text-lg text-ink mb-2">{step.title}</h3>
                        <p className="text-body leading-relaxed">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-body">
                  People stay in control: every system has a clear point where a person reviews the result.{" "}
                  <Link to="/security" className="link">
                    How we protect your data <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </div>
            </section>

            {/* Other services */}
            <section className="py-16 border-t border-rule">
              <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-6">Other services</h2>
              <ul className="divide-y divide-rule border-y border-rule">
                {otherServices.map((other) => (
                  <li key={other.slug}>
                    <Link to={`/services/${other.slug}`} className="group grid md:grid-cols-12 gap-2 items-baseline py-5">
                      <span className="md:col-span-4 font-display font-bold text-base md:text-lg text-ink group-hover:text-accent transition-colors">
                        {other.title}
                      </span>
                      <span className="md:col-span-7 text-body">{other.desc}</span>
                      <span className="hidden md:block md:col-span-1 justify-self-end text-muted group-hover:text-accent group-hover:translate-x-1 transition">
                        <Icon name="arrowRight" className="w-5 h-5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Call to action */}
            <PageCTA heading="Talk to us about your project" topic={service.slug} procurement>
              Start with a free consultation. We will tell you honestly whether AI is the right fit and what it would take.
            </PageCTA>
          </div>
        </div>
      </article>
    </>
  );
};

export default ServicePage;
