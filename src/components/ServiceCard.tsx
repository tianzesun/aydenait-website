import { Link } from "react-router-dom";
import type { Solution } from "../data/solutions";
import Icon from "./Icon";

// A service as a card: icon, title, what it does, and the product that proves it. Used on Home and Services.
const ServiceCard = ({ service }: { service: Solution }) => (
  <Link to={`/services/${service.slug}`} className="group card card-link flex flex-col h-full p-6">
    <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl border border-rule bg-glass">
      <Icon name={service.icon} className="w-5 h-5 text-ink" />
    </span>
    <h3 className="mt-5 text-lg font-display font-bold tracking-tight text-ink group-hover:text-accent transition-colors">{service.title}</h3>
    <p className="mt-2 text-sm text-body leading-relaxed">{service.desc}</p>
    <p className="mt-auto pt-5">
      <span className="block pt-4 border-t border-rule text-sm text-muted">{service.proof}</span>
    </p>
  </Link>
);

export default ServiceCard;
