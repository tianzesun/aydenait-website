import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { organizationSchema, websiteSchema } from "../data/schemas";
import Icon from "../components/Icon";
import Readout from "../components/Readout";
import SignalField from "../components/SignalField";
import { FeaturedProduct, HeroStage } from "../components/ProductStage";
import PageCTA from "../components/PageCTA";
import { featuredProject } from "../lib/systems";
import { heyMarkhamLinks } from "../data/projects";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

// The company's home: a short page that introduces AydenAIT and its product, Hey Markham, and sends visitors to the
// product's own site. Product facts come from src/data/projects.ts.
const Home = () => {
  const product = featuredProject;
  const checkpoint = product?.productPage?.checkpoint;
  const approach = product?.productPage?.approach ?? [];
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
        ogUrl="https://aydenait.com"
        canonical="https://aydenait.com"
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
          <Readout items={["Toronto", "Web, iPhone and Android", "English, French, Mandarin, Cantonese"]} className="mt-8 text-center" />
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
              AydenAIT is a software startup in Toronto. We design, build and run one product: Hey Markham, an AI
              assistant for city services.
            </p>
            <p className="text-body">
              Residents use it free, in the browser or the app. Municipalities subscribe to bring it to their own
              residents.
            </p>
            <Link to="/about" className="action text-lg">
              About the company <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* The product, on the night stage in its own hue */}
      <section aria-label="Hey Markham" className="scheme-night relative overflow-hidden bg-paper section">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light opacity-50" />
        <div className="relative container-x">
          <FeaturedProduct showResult={false} />
        </div>
      </section>

      {/* How it works: the product's approach, as rows */}
      {approach.length > 0 && (
        <section aria-labelledby="how" className="section">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-10">
            <div className="lg:col-span-4">
              <h2 id="how" className="h-section text-ink lg:sticky lg:top-28" data-reveal>How Hey Markham works</h2>
            </div>
            <ul className="lg:col-span-8 min-w-0 border-t border-rule">
              {approach.map((step, i) => (
                <li key={step.title} className="grid md:grid-cols-12 gap-x-8 gap-y-2 border-b border-rule py-7" data-reveal style={delay((i % 3) * 80)}>
                  <h3 className="md:col-span-5 text-lg font-display font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="md:col-span-7 text-body leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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

      <div className="container-x">
        <PageCTA />
      </div>
    </>
  );
};

export default Home;
