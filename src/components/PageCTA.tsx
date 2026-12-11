import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import BookingLink from "./BookingLink";
import ProcurementLinks from "./ProcurementLinks";

const primaryButton = "px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors";
const secondaryLink = "font-semibold text-ink hover:text-accent transition-colors";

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
  <section className="py-16 border-t border-rule">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-display font-semibold text-ink mb-2">{heading}</h2>
        <p className="text-body">{children}</p>
        <p className="mt-3 text-sm text-muted">30-minute consultation · No commitment required · NDA available</p>
      </div>
      <div className="shrink-0 flex flex-wrap items-center gap-x-6 gap-y-4">
        <BookingLink arrow className={primaryButton}>Book a free consultation</BookingLink>
        <Link to={topic ? `/contact?topic=${topic}` : "/contact"} className={secondaryLink}>
          Send us a message
        </Link>
      </div>
    </div>
    {procurement && <ProcurementLinks className="mt-10 pt-6 border-t border-rule" />}
  </section>
);

export default PageCTA;
