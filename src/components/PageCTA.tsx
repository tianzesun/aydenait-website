import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import BookingLink from "./BookingLink";
import ProcurementLinks from "./ProcurementLinks";
import Readout from "./Readout";

// The close of an interior page: one offer (the free consultation) and one fallback (a message).
// Every page ends the same way, so a visitor never has to work out which ask is which.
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
  <section className="py-16 md:py-20 border-t border-rule">
    <div className="rounded-sm border border-rule bg-surface">
      <div className="grid lg:grid-cols-12 gap-8 p-6 md:p-10">
        <div className="lg:col-span-7">
          <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-3">{heading}</h2>
          <p className="text-body leading-relaxed max-w-2xl">{children}</p>
        </div>
        <div className="lg:col-span-5 flex flex-col justify-end gap-5 lg:items-end">
          <div className="flex flex-wrap gap-3">
            <BookingLink arrow className="key">Book a free consultation</BookingLink>
            <Link to={topic ? `/contact?topic=${topic}` : "/contact"} className="key-ghost">
              Send us a message
            </Link>
          </div>
          <Readout items={["30 min", "No commitment", "NDA available"]} className="lg:justify-end" />
        </div>
      </div>
      {procurement && <ProcurementLinks className="px-6 md:px-10 py-5 border-t border-rule" />}
    </div>
  </section>
);

export default PageCTA;
