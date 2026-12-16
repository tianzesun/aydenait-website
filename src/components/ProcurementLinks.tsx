import { Link } from "react-router-dom";
import Icon from "./Icon";

// What a procurement review asks for, without a trip to the footer. Used on Home and in the closing offers.
const links = [
  { to: "/security", label: "Security" },
  { to: "/privacy", label: "Privacy" },
  { to: "/accessibility", label: "Accessibility" },
  { to: "/faq", label: "FAQ" },
];

const ProcurementLinks = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-wrap items-center gap-x-3 gap-y-3 ${className}`}>
    <h3 className="text-sm font-semibold text-ink mr-2">For procurement</h3>
    {links.map((l) => (
      <Link
        key={l.to}
        to={l.to}
        className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule px-3.5 py-1.5 text-sm font-medium text-body hover:border-field hover:text-ink transition-colors"
      >
        {l.label} <Icon name="arrowRight" className="w-3.5 h-3.5 text-muted" />
      </Link>
    ))}
  </div>
);

export default ProcurementLinks;
