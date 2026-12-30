import { Link } from "react-router-dom";
import { featuredProject } from "../lib/systems";
import { heyMarkhamLinks } from "../data/projects";
import Icon from "./Icon";

// The close of a page, on the night stage in both themes: the product's offer to municipalities, from
// src/data/projects.ts (forOrganizations), with the two next steps on the product's own site.
const PageCTA = () => {
  const offer = featuredProject?.productPage?.forOrganizations;
  return (
    <section className="py-16 md:py-24" data-reveal>
      <div className="scheme-night relative overflow-hidden rounded-3xl border border-rule bg-paper">
        <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light" />
        <div className="relative px-6 py-14 md:px-12 md:py-20 text-center">
          <h2 className="max-w-3xl mx-auto h-section text-ink">Hey Markham for your municipality</h2>
          {offer && <p className="max-w-2xl mx-auto mt-5 lead">{offer.lead}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to={heyMarkhamLinks.pilot} className="key">
              Request a pilot <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
            <Link to={heyMarkhamLinks.municipalities} className="key-ghost">
              How it works for municipalities <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
          {offer && offer.points.length > 0 && (
            <ul className="mt-9 flex flex-wrap justify-center gap-2">
              {offer.points.map((point) => (
                <li key={point} className="rounded-full border border-rule px-3.5 py-1.5 text-sm text-body">{point}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageCTA;
