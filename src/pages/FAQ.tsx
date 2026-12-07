import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import BookingLink from "../components/BookingLink";
import { faqGroups, faqs } from "../data/faqs";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const FAQ = () => {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const { hash } = useLocation();

  // A link to /faq#<id> opens that question (ScrollToTop scrolls to it)
  useEffect(() => {
    const id = hash.slice(1);
    if (faqs.some((f) => f.id === id)) setOpen((prev) => new Set(prev).add(id));
  }, [hash]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  const allOpen = open.size === faqs.length;

  return (
    <>
      <SEO
        title="FAQ - AI solutions for education and business | AydenAIT"
        description="Common questions about working with AydenAIT: services, sectors, engagement process, timelines, pricing, data security, ownership and ongoing support."
        keywords="AydenAIT FAQ, AI project questions, AI pilot, AI pricing, AI data security"
        ogUrl="https://aydenait.com/faq"
        canonical="https://aydenait.com/faq"
      />
      <StructuredData data={faqSchema} />
      <article className="bg-paper text-body">
        <header className="max-w-6xl mx-auto px-4 pt-20 pb-14">
          <p className="text-sm font-medium text-accent mb-4">FAQ</p>
          <h1 className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-ink mb-6">Frequently asked questions</h1>
          <p className="text-2xl leading-snug text-body max-w-3xl">
            How we work, what projects cost and take, and how we handle your data.
          </p>
        </header>

        <div className="border-t border-rule">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-x-6 py-14">
              {/* Topics: sticky beside the questions on large screens */}
              <nav aria-label="FAQ topics" className="lg:col-span-3 mb-10 lg:mb-0">
                <div className="lg:sticky lg:top-28">
                  <p className="text-sm font-semibold text-ink mb-3">Topics</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1 text-sm">
                    {faqGroups.map((g) => (
                      <li key={g.title}>
                        <a href={`#${slug(g.title)}`} className="block py-1 text-muted hover:text-accent transition-colors">{g.title}</a>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setOpen(allOpen ? new Set() : new Set(faqs.map((f) => f.id)))}
                    className="mt-4 py-1 text-sm font-semibold text-accent hover:text-accent-strong transition-colors"
                  >
                    {allOpen ? "Collapse all" : "Expand all"}
                  </button>
                </div>
              </nav>

              <div className="lg:col-span-8 lg:col-start-5 space-y-14">
                {faqGroups.map((group) => (
                  <section key={group.title} id={slug(group.title)} aria-labelledby={`${slug(group.title)}-heading`} className="scroll-mt-28">
                    <h2 id={`${slug(group.title)}-heading`} className="text-2xl font-display font-semibold text-ink mb-4">{group.title}</h2>
                    <ul className="divide-y divide-rule border-y border-rule">
                      {group.items.map((f) => {
                        const isOpen = open.has(f.id);
                        return (
                          <li key={f.id} id={f.id} className="scroll-mt-28">
                            <h3>
                              <button
                                type="button"
                                className="w-full grid grid-cols-[1fr_auto] gap-4 py-5 text-left text-lg font-semibold text-ink hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors"
                                aria-expanded={isOpen}
                                aria-controls={`${f.id}-answer`}
                                onClick={() => toggle(f.id)}
                              >
                                <span>{f.q}</span>
                                <span className="text-2xl leading-none text-accent" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                              </button>
                            </h3>
                            {/* Always rendered (hidden when closed) so answers are in the prerendered HTML for search and find-in-page */}
                            <div id={`${f.id}-answer`} hidden={!isOpen} className="pb-6 pr-10 text-body leading-relaxed max-w-[68ch]">
                              <p>{f.a}</p>
                              {f.more && (
                                <Link to={f.more.to} className="inline-block mt-3 font-semibold text-accent hover:text-accent-strong transition-colors">
                                  {f.more.label} <span aria-hidden="true">→</span>
                                </Link>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>

            {/* Call to action */}
            <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 py-16 border-t border-rule">
              <div>
                <h2 className="text-3xl font-display font-semibold text-ink mb-2">Still have questions?</h2>
                <p className="text-body">Book a complimentary consultation or send us a message.</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <BookingLink className="px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors">
                  Book a consultation
                </BookingLink>
                <Link to="/contact" className="font-semibold text-ink hover:text-accent transition-colors">
                  Send a message
                </Link>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default FAQ;
