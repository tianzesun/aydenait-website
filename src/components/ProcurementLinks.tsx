import { Link } from "react-router-dom";

// What a procurement review asks for, without a trip to the footer. Used on Home and the product pages.
const links = [
  { to: "/security", label: "Security" },
  { to: "/privacy", label: "Privacy" },
  { to: "/accessibility", label: "Accessibility" },
  { to: "/faq", label: "FAQ" },
];

const ProcurementLinks = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-wrap items-baseline gap-x-6 gap-y-3 ${className}`}>
    <h3 className="annun">For procurement</h3>
    {links.map((l) => (
      <Link key={l.to} to={l.to} className="font-display font-bold text-xs uppercase tracking-widest text-ink hover:text-accent transition-colors">
        {l.label} <span aria-hidden="true" className="text-muted">→</span>
      </Link>
    ))}
  </div>
);

export default ProcurementLinks;
