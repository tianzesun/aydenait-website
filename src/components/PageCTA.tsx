import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import BookingLink from "./BookingLink";
import ProcurementLinks from "./ProcurementLinks";
import Readout from "./Readout";

// The close of an interior page: one offer (the free consultation) and one fallback (a message), on the night stage
// in both themes. Every page ends the same way, so a visitor never has to work out which ask is which.
const PageCTA = ({
  heading,
  children,
  topic,
  procurement = false,
}: {
  heading: string;
  children: ReactNode;
  // Pre-selects the subject on /contact (?topic=slug)
  topic?: string;
  procurement?: boolean;
}) => (
  <section className="py-16 md:py-24" data-reveal>
    <div className="scheme-night relative overflow-hidden rounded-3xl border border-rule bg-paper">
      <div aria-hidden="true" className="absolute inset-0 dot-grid pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 light-wash pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px edge-light" />
      <div className="relative px-6 py-14 md:px-12 md:py-20 text-center">
        <h2 className="max-w-3xl mx-auto h-section text-ink">{heading}</h2>
        <p className="max-w-2xl mx-auto mt-5 lead">{children}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <BookingLink arrow className="key">Book a free consultation</BookingLink>
          <Link to={topic ? `/contact?topic=${topic}` : "/contact"} className="key-ghost">
            Send us a message
          </Link>
        </div>
        <Readout items={["30 min", "No commitment", "NDA available"]} className="mt-7 justify-center" />
        {procurement && <ProcurementLinks className="mt-12 pt-8 border-t border-rule justify-center" />}
      </div>
    </div>
  </section>
);

export default PageCTA;
