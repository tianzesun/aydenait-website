import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import ContactForm from "../components/ContactForm";
import { engagementSteps, solutions } from "../data/solutions";
import { projects } from "../data/projects";
import { BOOKING_URL } from "../data/booking";
import BookingLink from "../components/BookingLink";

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
      <article className="relative overflow-hidden bg-paper text-body">
        <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-24">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-accent mb-4">Contact</p>
              <h1 className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-ink mb-6">Contact us</h1>
              <p className="text-2xl leading-snug text-body mb-10">
                Tell us what you'd like AI to help with. The first consultation is complimentary.
              </p>

              {BOOKING_URL && (
                <div className="mb-10">
                  <BookingLink className="inline-block px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors">
                    Book a 30-minute call
                  </BookingLink>
                  <p className="mt-3 text-sm text-muted">Pick a time that suits you, or send us a message.</p>
                </div>
              )}

              <dl className="divide-y divide-rule border-y border-rule mb-10">
                <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <dt className="text-sm text-muted pt-0.5">Email</dt>
                  <dd><a className="text-ink hover:text-accent transition-colors" href="mailto:contact@aydenait.com">contact@aydenait.com</a></dd>
                </div>
                <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <dt className="text-sm text-muted pt-0.5">Phone</dt>
                  <dd><a className="text-ink hover:text-accent transition-colors" href="tel:+12898599523">(289) 859-9523</a></dd>
                </div>
                <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <dt className="text-sm text-muted pt-0.5">Office</dt>
                  <dd className="text-ink">Toronto, Ontario, Canada</dd>
                </div>
              </dl>

              <h2 className="text-xl font-display font-semibold text-ink mb-4">What happens next</h2>
              <ol className="space-y-3">
                {engagementSteps.slice(0, 2).map((step, idx) => (
                  <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="font-display font-semibold tabular-nums text-accent">{String(idx + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-semibold text-ink">{step.title}</span>
                      <span className="block text-body">{step.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-muted">Confidential consultation · NDA available</p>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl p-6 md:p-10 bg-surface border border-rule">
                {topic && (
                  <p className="mb-6 text-sm text-body">
                    Enquiry about: <span className="font-semibold text-ink">{topic}</span>
                  </p>
                )}
                <ContactForm
                  source="contact"
                  topic={topic}
                  messagePlaceholder={topic ? "Tell us a little about your organization and what you'd like to see." : undefined}
                />
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default Contact;
