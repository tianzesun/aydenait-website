import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SEO from "../components/SEO";
import StructuredData from "../components/StructuredData";
import { faqGroups, faqs } from "../data/faqs";
import PageCTA from "../components/PageCTA";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";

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

  // Keeps state in step with a question the visitor opened or closed (or find-in-page opened)
  const setOne = (id: string, isOpen: boolean) =>
    setOpen((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id); else next.delete(id);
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
      <article className="text-body">
        <PageHero
          title="Frequently asked questions"
          lead="How we work, what projects cost and take, and how we handle your data."
        />

        <div className="container-x grid lg:grid-cols-12 gap-x-12 section-tight">
          {/* Topics: sticky beside the questions on large screens, a row of pills above them on small ones */}
          <nav aria-label="FAQ topics" className="lg:col-span-3 mb-12 lg:mb-0">
            <div className="lg:sticky lg:top-28">
              <p className="hidden lg:block text-sm text-muted mb-3">Topics</p>
              <ul className="flex flex-wrap gap-2 lg:block lg:space-y-0.5 lg:border-l lg:border-rule">
                {faqGroups.map((g) => (
                  <li key={g.title}>
                    <a
                      href={`#${slug(g.title)}`}
                      className="block px-3.5 py-1.5 rounded-full border border-rule text-sm text-body hover:text-ink hover:border-field transition-colors lg:rounded-none lg:border-0 lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-ink"
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setOpen(allOpen ? new Set() : new Set(faqs.map((f) => f.id)))}
                className="mt-5 lg:ml-4 action"
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            </div>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5 min-w-0 space-y-16 md:space-y-20">
            {faqGroups.map((group) => (
              <section key={group.title} id={slug(group.title)} aria-labelledby={`${slug(group.title)}-heading`} className="scroll-mt-28">
                <h2 id={`${slug(group.title)}-heading`} className="h-sub text-ink">{group.title}</h2>
                <ul className="mt-6 border-t border-rule">
                  {group.items.map((f) => {
                    const isOpen = open.has(f.id);
                    return (
                      <li key={f.id} id={f.id} className="scroll-mt-28 border-b border-rule">
                        {/* A native disclosure: it opens without JavaScript (and before the page's script loads), and
                            find-in-page opens the answer it lands in. State only drives Expand all and /faq#<id> links. */}
                        <details open={isOpen} onToggle={(e) => setOne(f.id, e.currentTarget.open)} className="group">
                          <summary className="group/q w-full grid grid-cols-[1fr_auto] items-start gap-6 py-6 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <h3 className="text-lg font-display font-semibold tracking-tight text-ink">{f.q}</h3>
                            <span aria-hidden="true" className="inline-flex w-7 h-7 items-center justify-center rounded-full border border-rule text-muted group-hover/q:text-ink group-hover/q:border-field transition-colors">
                              <Icon name="plus" className="w-4 h-4 group-open:hidden" />
                              <Icon name="minus" className="w-4 h-4 hidden group-open:block" />
                            </span>
                          </summary>
                          <div className="-mt-1 pb-7 sm:pr-12 text-body leading-relaxed max-w-[68ch]">
                            <p>{f.a}</p>
                            {f.more && (
                              <Link to={f.more.to} className="mt-4 action">
                                {f.more.label} <Icon name="arrowRight" className="w-4 h-4" />
                              </Link>
                            )}
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="container-x">
          <PageCTA heading="Still have questions?">
            Book a complimentary consultation or send us a message. We reply within one business day.
          </PageCTA>
        </div>
      </article>
    </>
  );
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default FAQ;
