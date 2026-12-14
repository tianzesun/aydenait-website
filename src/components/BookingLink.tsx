import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { BOOKING_URL } from "../data/booking";
import Icon from "./Icon";

// "Book a consultation" button: opens Calendly in a new tab once BOOKING_URL is set, otherwise goes to /contact
const BookingLink = ({ className, arrow = false, children }: { className: string; arrow?: boolean; children: ReactNode }) =>
  BOOKING_URL ? (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <Icon name="arrowUpRight" className="w-4 h-4" />
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  ) : (
    <Link to="/contact" className={className}>
      {children}
      {arrow && <Icon name="arrowRight" className="w-4 h-4" />}
    </Link>
  );

export default BookingLink;
