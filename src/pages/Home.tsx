import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import Icon from "../components/Icon";
import Readout from "../components/Readout";
import SignalField from "../components/SignalField";
import { HeroStage } from "../components/ProductStage";
import ProductRow from "../components/ProductRow";
import PageCTA from "../components/PageCTA";
import { featuredProject } from "../lib/systems";
import { heyMarkhamLinks } from "../data/projects";
import { plans } from "../data/businessModel";
import { roles } from "../data/careers";
import { trust } from "../data/company";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// The company's home (the official site): who AydenAIT is, why it built its one product, its business model, how it
// builds, what a buyer checks first, and who it's hiring. The product tour lives on the product's own site (heymarkham.aydenait.com), so this
// page shows the product once and links out rather than repeating its features.
const Home = () => {
  const product = featuredProject;
  const checkpoint = product?.productPage?.checkpoint;
  const challenge = product?.productPage?.challenge ?? [];
  const helps = product?.productPage?.helps ?? [];
  const results = product?.productPage?.results ?? [];
  const teams = [...new Set(roles.map((role) => role.team))];
  const steps = checkpoint
    ? [
        { word: "AI computes", tone: "text-computed", dot: "bg-computed", desc: checkpoint.computes },
        { word: "Evidence shown", tone: "text-ink", dot: "bg-ink", desc: "Every answer lists the pages it came from, so anyone can check it." },
        { word: "People decide", tone: "text-accent", dot: "bg-accent", desc: checkpoint.decides },
      ]
    : [];

  return (
    <>
      <SEO
        title="AydenAIT Solutions - better ways to connect with your city"
        description="AydenAIT Solutions is a Canadian technology company. We build Hey Markham, which helps residents find city information and services, with sources."
        keywords="AydenAIT Solutions, Hey Markham, city assistant, civic technology, government software, municipal software, Toronto software company"
        ogUrl="https://www.aydenait.com"
        canonical="https://www.aydenait.com"
      />
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />

      {/* Hero: the company and its product, then a real answer being checked, on the night stage */}
      <section className="scheme-night relative overflow-hidden bg-paper -mt-16 pt-16">
        <SignalField />
        <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
        <div className="relative container-x pt-16 sm:pt-24 lg:pt-28 text-center">
          <h1 className="h-hero text-ink max-w-5xl mx-auto">
            Building better ways <span className="text-body">to connect with your city</span>
          </h1>
          <p className="mt-7 max-w-2xl mx-auto lead">
            AydenAIT is a Canadian technology company. We build Hey Markham, which uses AI to help residents find
            municipal information, understand city services and reach trusted public resources.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={heyMarkhamLinks.site} className="key">
              Discover Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
            <Link to={heyMarkhamLinks.municipalities} className="key-ghost">
              Municipal partnerships <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
          <Readout items={["Toronto, Canada", "Software as a service"]} className="mt-8 text-center" />
        </div>

        <div className="relative container-x mt-16 md:mt-20 pb-16 md:pb-20">
          <HeroStage />
        </div>
      </section>

      {/* What we're building, and why, in plain words */}
      <section aria-labelledby="company" className="section">
        <div className="container-x grid lg:grid-cols-12 gap-x-10 gap-y-6">
          <h2 id="company" className="lg:col-span-5 h-section text-ink" data-reveal>What we’re building</h2>
          <div className="lg:col-span-7 space-y-5 text-xl md:text-2xl leading-snug tracking-tight text-ink" data-reveal>
            <p>
              We believe public information should be simple to find, easy to understand and open to everyone.
            </p>
            <p className="text-body">
              With Hey Markham, residents ask about their city in their own words, in English, French, Mandarin or
              Cantonese, on the web or in the iPhone and Android app. It answers from official city information and
              shows every source. Residents use it free; municipalities subscribe to bring it to their own residents.
            </p>
            <Link to="/about" className="action text-lg">
              About the company <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why the product exists and what it helps with, in words, then the product once, linking out. The screen
          tour is on its own site */}
      {product && (
        <section aria-labelledby="why" className="section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="why" className="lg:col-span-4 h-sub text-ink" data-reveal>Why we built {product.title}</h2>
            <div className="lg:col-span-8 min-w-0">
              {challenge.length > 0 && (
                <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-body" data-reveal>
                  {challenge.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              )}
              {helps.length > 0 && (
                <>
                  <h3 className="mt-14 h-sub text-ink" data-reveal>What it helps with</h3>
                  <ul className="mt-6 border-t border-rule">
                    {helps.map((item) => (
                      <li key={item.title} className="border-b border-rule py-6 grid md:grid-cols-[14rem_1fr] gap-x-8 gap-y-2" data-reveal>
                        <h4 className="text-lg font-display font-semibold tracking-tight leading-snug text-ink">{item.title}</h4>
                        <p className="text-body leading-relaxed">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-14" data-reveal>
                <ProductRow product={product} />
              </div>
              {results.length > 0 && (
                <dl className="mt-10 space-y-6" data-reveal>
                  {results.map((r) => (
                    <div key={r.label} className="flex items-baseline gap-4">
                      <dt className="font-mono text-4xl md:text-5xl tracking-tight text-ink tabular-nums">{r.value}</dt>
                      <dd className="max-w-sm text-body leading-snug">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>
      )}

      {/* The business model, in brief; the full page is /municipalities */}
      <section aria-labelledby="model" className="section border-t border-rule">
        <div className="container-x">
          <h2 id="model" className="max-w-3xl h-section text-ink" data-reveal>Business model</h2>
          <ul className="mt-12 md:mt-16 grid md:grid-cols-3 border-t border-rule md:divide-x md:divide-rule">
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
          <Link to={heyMarkhamLinks.municipalities} className="mt-10 action" data-reveal>
            How Hey Markham is sold to municipalities <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* The working principle, on the inverse band: light in Night, the night stage in Day */}
      {steps.length > 0 && (
        <section aria-labelledby="checkpoint" className="scheme-inverse bg-surface border-y border-rule section">
          <div className="container-x">
            <h2 id="checkpoint" className="max-w-4xl h-section text-ink" data-reveal>
              The system finds the answer; people stay the authority
            </h2>
            <ol className="mt-16 md:mt-24 grid gap-y-12 md:grid-cols-3 md:gap-x-12" data-reveal>
              {steps.map((step, i) => (
                <li key={step.word} className="relative pl-10 md:pl-0 md:pt-14">
                  {/* The trace that joins the steps: down the left on phones, across the top from 768px; drawn in on reveal */}
                  <span aria-hidden="true" className={`absolute left-0 top-2.5 md:top-0 w-3.5 h-3.5 rounded-full ring-4 ring-surface ${step.dot}`} />
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="trace absolute bg-field left-[6px] top-8 -bottom-10 w-px md:left-7 md:right-[-2.25rem] md:top-[6px] md:bottom-auto md:w-auto md:h-px"
                      style={delay(300 + i * 350)}
                    />
                  )}
                  <p className={`text-3xl md:text-4xl lg:text-[2.75rem] font-display font-semibold tracking-[-0.03em] leading-[1.05] md:whitespace-nowrap ${step.tone}`}>{step.word}</p>
                  <p className="mt-4 max-w-xs text-body leading-relaxed">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* What a cautious buyer checks first, from src/data/company.ts; each item links to the policy that says more */}
      <section aria-labelledby="trust" className="section">
        <div className="container-x">
          <h2 id="trust" className="max-w-3xl h-section text-ink" data-reveal>Before you sign</h2>
          <p className="mt-6 max-w-2xl lead" data-reveal>
            What a municipality’s procurement, privacy and accessibility reviews ask first, answered up front.
          </p>
          <ul className="mt-12 md:mt-16 grid md:grid-cols-2 gap-x-12 lg:gap-x-16">
            {trust.map((item, i) => (
              <li key={item.title} className="border-t border-rule pt-7 pb-10" data-reveal style={delay((i % 2) * 120)}>
                <h3 className="text-xl md:text-2xl font-display font-semibold tracking-tight leading-tight text-ink">{item.title}</h3>
                <p className="mt-3 max-w-md text-body leading-relaxed">{item.text}</p>
                <Link to={item.href} className="mt-4 action text-sm">
                  {item.link} <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we're hiring, from src/data/careers.ts */}
      {roles.length > 0 && (
        <section aria-labelledby="hiring" className="section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="hiring" className="lg:col-span-4 h-sub text-ink" data-reveal>We’re hiring</h2>
            <div className="lg:col-span-8 min-w-0" data-reveal>
              <p className="text-lg text-body leading-relaxed">
                Open roles across {teams.map((t) => t.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}, hybrid in
                Markham and the GTA.
              </p>
              <Link to={heyMarkhamLinks.careers} className="mt-6 key-ghost">
                See open roles <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="container-x">
        <PageCTA />
      </div>
    </>
  );
};

export default Home;
