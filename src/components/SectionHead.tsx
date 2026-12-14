import type { ReactNode } from "react";

// A section's heading and intro. Left-aligned: the heading takes seven columns and the intro the other five,
// aligned to the bottom; centred: they stack.
const SectionHead = ({ title, id, children, align = "left", className = "mb-14 md:mb-20" }: {
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) =>
  align === "center" ? (
    <div className={`max-w-3xl mx-auto text-center ${className}`} data-reveal>
      <h2 id={id} className="h-section text-ink">{title}</h2>
      {children && <p className="mt-6 lead">{children}</p>}
    </div>
  ) : (
    <div className={`grid lg:grid-cols-12 gap-x-10 gap-y-5 lg:items-end ${className}`} data-reveal>
      <h2 id={id} className="lg:col-span-7 h-section text-ink">{title}</h2>
      {children && <p className="lg:col-span-5 text-lg text-body leading-relaxed">{children}</p>}
    </div>
  );

export default SectionHead;
