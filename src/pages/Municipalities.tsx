import type { CSSProperties, ReactNode } from "react";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import { covers, plans, reasons, scale, startSteps } from "../data/businessModel";
import { heyMarkhamLinks } from "../data/projects";
import { featuredProject } from "../lib/systems";
import { faqs } from "../data/company";
import StructuredData from "../components/StructuredData";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// A split section: the heading in the left four columns, the content in the right eight
const Split = ({ id, title, children, className = "" }: { id: string; title: string; children: ReactNode; className?: string }) => (
  <section aria-labelledby={id} className={`section-tight border-t border-rule ${className}`}>
    <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
      <h2 id={id} className="lg:col-span-4 h-sub text-ink" data-reveal>{title}</h2>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </div>
  </section>
);

// How Hey Markham is sold, and where a city asks for a pilot. Content from src/data/businessModel.ts.
const Municipalities = () => (
  <>
    <SEO
      title="Hey Markham for municipalities - AydenAIT Solutions"
      description="How Hey Markham is sold: free for residents, an annual subscription for municipalities priced by population, and an optional premium tier. Request a pilot."
      keywords="Hey Markham pricing, municipal software subscription, civic technology, city assistant pilot, AydenAIT Solutions"
      ogUrl="https://www.aydenait.com/municipalities"
      canonical="https://www.aydenait.com/municipalities"
    />
    <StructuredData data={faqSchema} />

    <article className="text-body">
      <PageHero
        title="Hey Markham for municipalities"
        lead="Hey Markham is a software product: an AI assistant that answers residents’ questions from a city’s own official information, with its sources. Residents use it free. Municipalities subscribe."
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#pilot" className="key">
            Request a pilot <Icon name="arrowRight" className="w-4 h-4 rotate-90" />
          </a>
          <a href={heyMarkhamLinks.site} className="key-ghost">
            See Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
          </a>
        </div>
      </PageHero>

      {/* The business model: who pays, as three columns divided by hairlines */}
      <section aria-labelledby="model" className="section">
        <div className="container-x">
          <h2 id="model" className="max-w-3xl h-section text-ink" data-reveal>Free for residents. A subscription for cities.</h2>
          <p className="mt-6 max-w-2xl lead" data-reveal>
            AydenAIT Solutions builds, hosts and keeps improving Hey Markham. Every city gets the same product, set up on
            its own official information.
          </p>
          <ul className="mt-14 md:mt-20 grid md:grid-cols-3 border-t border-rule md:divide-x md:divide-rule">
            {plans.map((plan, i) => (
              <li
                key={plan.title}
                className={`pt-8 pb-2 ${i === 0 ? "md:pr-8" : "mt-8 md:mt-0 border-t border-rule md:border-t-0 md:px-8"}`}
                data-reveal
                style={delay(i * 120)}
              >
                <h3 className="text-2xl font-display font-semibold tracking-tight text-ink">{plan.title}</h3>
                <p className="mt-3 text-body leading-relaxed">{plan.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split id="why" title="Why cities subscribe">
        <ul className="border-t border-rule">
          {reasons.map((r) => (
            <li key={r.title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-6" data-reveal>
              <h3 className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{r.title}</h3>
              <p className="md:col-span-7 text-body leading-relaxed">{r.text}</p>
            </li>
          ))}
        </ul>
      </Split>

      {/* Why the model scales, on the inverse band: light in Night, the night stage in Day */}
      <section aria-labelledby="scale" className="scheme-inverse bg-surface border-y border-rule section">
        <div className="container-x">
          <h2 id="scale" className="max-w-3xl h-section text-ink" data-reveal>Built to scale</h2>
          <ul className="mt-14 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
            {scale.map((item, i) => (
              <li key={item.title} className="border-t border-rule pt-7" data-reveal style={delay(i * 100)}>
                <h3 className="text-xl font-display font-semibold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-3 text-body leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split id="covers" title="What a subscription covers">
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4" data-reveal>
          {covers.map((item) => (
            <li key={item} className="flex gap-3 text-body">
              <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </Split>

      {/* How a city starts: three stages, numbered because the order matters */}
      <Split id="start" title="How a city starts">
        <ol className="border-t border-rule">
          {startSteps.map((step, i) => (
            <li key={step.title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-6" data-reveal>
              <div className="md:col-span-5">
                <p className="font-mono text-xs text-muted">Stage {i + 1}</p>
                <h3 className="mt-1 text-lg font-display font-semibold tracking-tight text-ink">{step.title}</h3>
              </div>
              <p className="md:col-span-7 text-body leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Split>

      {/* Questions a city asks before a pilot, from src/data/company.ts; native disclosure, so it works before hydration */}
      <Split id="faq" title="Questions from municipalities">
        <ul className="border-t border-rule" data-reveal>
          {faqs.map((item) => (
            <li key={item.q} className="border-b border-rule">
              <details className="group">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-display font-semibold tracking-tight text-ink">{item.q}</h3>
                  <span aria-hidden="true" className="inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-full border border-rule text-muted group-hover:text-ink group-hover:border-field transition-colors">
                    <Icon name="plus" className="w-4 h-4 transition-transform group-open:rotate-45" />
                  </span>
                </summary>
                <p className="pb-6 -mt-1 pr-14 max-w-3xl text-body leading-relaxed">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </Split>

      {/* Pricing and the pilot request, on the night stage */}
      <section id="pilot" aria-labelledby="pilot-title" className="scheme-night relative overflow-hidden bg-paper scroll-mt-16 section">
        <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
        <div className="relative container-x grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 id="pilot-title" className="h-section text-ink">Request a pilot</h2>
            <p className="mt-6 text-lg text-body leading-relaxed">
              Pricing depends on your city’s population. Tell us about your city and we’ll send pricing for a pilot and a
              subscription.
            </p>
            <p className="mt-6 text-body">
              Or email <a href="mailto:contact@aydenait.com" className="link">contact@aydenait.com</a> or call{" "}
              <a href="tel:+12898599523" className="link whitespace-nowrap">(289) 859-9523</a>.
            </p>
            {featuredProject?.disclaimer && <p className="mt-8 text-sm text-muted">{featuredProject.disclaimer}</p>}
          </div>
          <div className="lg:col-span-7" data-reveal style={delay(120)}>
            <div className="rounded-2xl border border-rule bg-surface p-6 md:p-8">
              <ContactForm
                source="pilot"
                submitLabel="Request a pilot"
              />
            </div>
          </div>
        </div>
      </section>
    </article>
  </>
);

export default Municipalities;
