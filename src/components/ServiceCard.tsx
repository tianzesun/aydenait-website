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

// The consulting service as a wide card above the build services: what it is on the left, the four kinds of advice on
// the right. One link, like the other service cards.
export const ConsultingCard = ({ service }: { service: Solution }) => (
  <Link to={`/services/${service.slug}`} className="group card card-link grid md:grid-cols-12 gap-x-10 gap-y-6 p-6 md:p-8">
    <div className="md:col-span-5 flex flex-col">
      <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl border border-rule bg-glass">
        <Icon name={service.icon} className="w-5 h-5 text-ink" />
      </span>
      <h3 className="mt-5 text-2xl font-display font-bold tracking-tight text-ink group-hover:text-accent transition-colors">{service.title}</h3>
      <p className="mt-3 text-body leading-relaxed">{service.desc}</p>
      <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        How we advise <Icon name="arrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </div>
    <ul className="md:col-span-7 grid sm:grid-cols-2 gap-x-6 gap-y-5 md:pt-1">
      {service.useCases.map((useCase) => (
        <li key={useCase.title} className="flex gap-3">
          <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
          <span>
            <span className="block font-display font-bold text-ink">{useCase.title}</span>
            <span className="block mt-1 text-sm text-body leading-relaxed">{useCase.text}</span>
          </span>
        </li>
      ))}
    </ul>
  </Link>
);

export default ServiceCard;
