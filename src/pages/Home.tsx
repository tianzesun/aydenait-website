import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import Icon from "../components/Icon";
import Readout from "../components/Readout";
import SignalField from "../components/SignalField";
import { HeroStage } from "../components/ProductStage";
import ProductMark from "../components/ProductMark";
import PageCTA from "../components/PageCTA";
import { featuredProject } from "../lib/systems";
import { heyMarkhamLinks } from "../data/projects";
import { plans } from "../data/businessModel";
import { roles } from "../data/careers";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// The company's home (the official site): who AydenAIT is, its one product in brief, its business model, how it
// builds, and who it's hiring. The product tour lives on the product's own site (heymarkham.aydenait.com), so this
// page shows the product once and links out rather than repeating its features.
const Home = () => {
  const product = featuredProject;
  const checkpoint = product?.productPage?.checkpoint;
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
        title="AydenAIT Solutions - the company behind Hey Markham"
        description="AydenAIT Solutions is a Toronto software company. We build Hey Markham, a city assistant that answers residents from official city information, with sources."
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
            We build Hey Markham, <span className="text-body">the city assistant people can check</span>
          </h1>
          <p className="mt-7 max-w-2xl mx-auto lead">
            AydenAIT Solutions is a Toronto software company. Hey Markham, our product, answers residents’ questions
            from official city information and shows every source.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={heyMarkhamLinks.site} className="key">
              Visit Hey Markham <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
            <a href={heyMarkhamLinks.municipalities} className="key-ghost">
              For municipalities <Icon name="arrowRight" className="w-4 h-4" />
            </a>
          </div>
          <Readout items={["Toronto, Canada", "Software as a service"]} className="mt-8 text-center" />
        </div>

        <div className="relative container-x mt-16 md:mt-20 pb-16 md:pb-20">
          <HeroStage />
        </div>
      </section>

      {/* Who we are, in plain words */}
      <section aria-labelledby="company" className="section">
        <div className="container-x grid lg:grid-cols-12 gap-x-10 gap-y-6">
          <h2 id="company" className="lg:col-span-5 h-section text-ink" data-reveal>Who we are</h2>
          <div className="lg:col-span-7 space-y-5 text-xl md:text-2xl leading-snug tracking-tight text-ink" data-reveal>
            <p>
              AydenAIT is a software startup in Toronto. We design, build and run Hey Markham, an AI
              assistant for city services.
            </p>
            <p className="text-body">
              Hey Markham is in a pilot, live in the browser for Markham residents, free, in English, French, Mandarin and Cantonese.
              Municipalities subscribe to bring it to their own residents.
            </p>
            <Link to="/about" className="action text-lg">
              About the company <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The product, once: what it is and where to see it. The tour is on its own site */}
      {product && (
        <section aria-labelledby="product" className="section-tight border-t border-rule">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
            <h2 id="product" className="lg:col-span-4 h-sub text-ink" data-reveal>Our product</h2>
            <div className="lg:col-span-8 min-w-0" data-reveal>
              <a href={heyMarkhamLinks.site} className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 md:gap-x-5 border-y border-rule py-6">
                <ProductMark project={product} size="sm" />
                <span className="min-w-0 pt-1">
                  <span className="block text-lg font-display font-semibold tracking-tight text-ink">{product.title}</span>
                  <span className="mt-1 block text-body leading-relaxed">{product.summary}</span>
                  <span className="mt-3 block text-sm text-muted">heymarkham.aydenait.com</span>
                </span>
                <Icon name="arrowUpRight" className="w-5 h-5 mt-1.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-ink" />
              </a>
              {product.disclaimer && <p className="mt-4 text-sm text-muted">{product.disclaimer}</p>}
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
                <p className="annun">{plan.who}</p>
                <h3 className="mt-3 text-2xl font-display font-semibold tracking-tight text-ink">{plan.title}</h3>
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

      {/* Who we're hiring, from src/data/careers.ts */}
      {roles.length > 0 && (
        <section aria-labelledby="hiring" className="section-tight">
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
