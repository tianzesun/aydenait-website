import { Link } from "react-router-dom";
import type { Solution } from "../data/solutions";
import Icon from "./Icon";

// A build service as a linked row: icon, title, what it does, the product that proves it, and an arrow that nudges
// on hover. Sits in a <ul className="border-t border-rule">. Used on Services and on each service page.
const ServiceRow = ({ service, proof = true }: { service: Solution; proof?: boolean }) => (
  <li className="border-b border-rule">
    <Link to={`/services/${service.slug}`} className="group grid grid-cols-[auto_1fr_auto] gap-x-5 py-6 md:py-7">
      <Icon name={service.icon} className="w-5 h-5 mt-1 text-muted group-hover:text-ink transition-colors" />
      <span className="min-w-0">
        <span className="block text-lg font-display font-semibold tracking-tight text-ink">{service.title}</span>
        <span className="block mt-1.5 text-body leading-relaxed">{service.desc}</span>
        {proof && <span className="block mt-2 text-sm text-muted">{service.proof}</span>}
      </span>
      <Icon name="arrowRight" className="w-5 h-5 mt-1 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
    </Link>
  </li>
);

// The consulting service as one wide panel above the build services: what it is, then the kinds of advice, each with
// a line on what it covers. One link, with a pointer-following light.
export const ConsultingCard = ({ service }: { service: Solution }) => (
  <Link
    to={`/services/${service.slug}`}
    className="group spotlight block rounded-2xl border border-rule bg-surface p-7 md:p-9 transition-colors hover:border-field"
  >
    <h3 className="h-sub text-ink">{service.title}</h3>
    <p className="mt-3 max-w-xl text-body leading-relaxed">{service.desc}</p>
    <ul className="mt-8 pt-8 border-t border-rule grid sm:grid-cols-2 gap-x-8 gap-y-6">
      {service.useCases.map((useCase) => (
        <li key={useCase.title} className="flex gap-3">
          <Icon name="check" className="w-4 h-4 shrink-0 mt-1 text-accent" />
          <span>
            <span className="block font-semibold text-ink">{useCase.title}</span>
            <span className="block mt-1 text-sm text-body leading-relaxed">{useCase.text}</span>
          </span>
        </li>
      ))}
    </ul>
    <span className="mt-8 action">
      How we advise <Icon name="arrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
    </span>
  </Link>
);

export default ServiceRow;
