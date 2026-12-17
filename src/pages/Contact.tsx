import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import ContactForm from "../components/ContactForm";
import { engagementSteps, solutions } from "../data/solutions";
import { projects } from "../data/projects";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";
import Readout from "../components/Readout";
import PageHero from "../components/PageHero";

const contactDetails: [string, string, string?][] = [
  ["Email", "contact@aydenait.com", "mailto:contact@aydenait.com"],
  ["Phone", "(289) 859-9523", "tel:+12898599523"],
  ["Office", "Toronto, Ontario, Canada"],
];

// Product and service pages link to /contact?topic=<slug>, so the enquiry says what the visitor was looking at
const topicLabel = (slug: string | null) => {
  if (!slug) return undefined;
  const product = projects.find((p) => p.productPage?.slug === slug);
  if (product) return `${product.title} demo`;
  return solutions.find((s) => s.slug === slug)?.title;
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  // Read after hydration: the prerendered page has no query string, so the first render must match it
  const [topic, setTopic] = useState<string>();
  useEffect(() => setTopic(topicLabel(searchParams.get("topic"))), [searchParams]);

  return (
    <>
      <SEO
        title="Contact AydenAIT - Book a free AI consultation"
        description="Contact AydenAIT about AI solutions for education, civic services, finance or business. Confidential consultation, NDA provided. Email: contact@aydenait.com"
        keywords="contact AydenAIT, AI consultation, custom AI project inquiry, AI consulting Toronto"
        ogUrl="https://aydenait.com/contact"
        canonical="https://aydenait.com/contact"
      />
      <article className="text-body">
        <PageHero
          title="Contact us"
          lead="Tell us what you’d like AI to help with. The first consultation is complimentary."
          aside={
            <dl className="border-t border-rule">
              {contactDetails.map(([label, value, href]) => (
                <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-4 items-baseline py-4 border-b border-rule">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="min-w-0">
                    {href ? (
                      <a className="text-ink hover:text-accent transition-colors" href={href}>{value}</a>
                    ) : (
                      <span className="text-ink">{value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          }
        >
          {BOOKING_URL && (
            <>
              <BookingLink className="key">Book a 30-minute call</BookingLink>
              <p className="mt-4 text-sm text-muted">Pick a time that suits you, or send us a message.</p>
            </>
          )}
        </PageHero>

        <section className="section-tight">
          <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-12">
            {/* Contact form: first on phones, on the right from 1024px */}
            <div className="lg:col-span-8 lg:order-2 min-w-0">
              <div className="card p-6 md:p-10">
                <h2 id="message-title" className="h-sub text-ink">Send us a message</h2>
                {topic && (
                  <p className="mt-3 text-sm text-body">
                    Enquiry about: <span className="font-semibold text-ink">{topic}</span>
                  </p>
                )}
                <div className="mt-8">
                  <ContactForm
                    source="contact"
                    topic={topic}
                    messagePlaceholder={topic ? "Tell us a little about your organization and what you’d like to see." : undefined}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:order-1">
              <h2 id="next-steps" className="h-sub text-ink">What happens next</h2>
              <ol className="mt-8 border-t border-rule">
                {engagementSteps.slice(0, 2).map((step, idx) => (
                  <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-2 py-5 border-b border-rule">
                    <span className="font-mono text-sm text-muted pt-0.5">{idx + 1}</span>
                    <span>
                      <span className="block font-display font-semibold tracking-tight text-ink">{step.title}</span>
                      <span className="block mt-1 text-body leading-relaxed">{step.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <Readout items={["Confidential consultation", "NDA available"]} className="mt-6" />
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default Contact;
