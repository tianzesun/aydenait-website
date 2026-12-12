import type { ReactNode } from "react";

// The section header used across the site: the heading in the left four columns, the intro in the right eight,
// where the section's content then continues. No label above the heading: the heading carries the section.
const SectionHead = ({ title, id, children, className = "mb-12" }: {
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  className?: string;
}) => (
  <div className={`grid lg:grid-cols-12 gap-x-6 gap-y-4 ${className}`}>
    <h2 id={id} className="lg:col-span-4 text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-ink">{title}</h2>
    {children && <p className="lg:col-span-8 text-lg text-body leading-relaxed max-w-2xl lg:pt-2">{children}</p>}
  </div>
);

export default SectionHead;
