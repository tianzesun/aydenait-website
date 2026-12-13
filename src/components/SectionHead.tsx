import type { ReactNode } from "react";

// The section header used on Home: a small eyebrow, a large heading and an intro. Left-aligned, the heading takes
// seven columns and the intro the other five, aligned to the heading's baseline; centred, they stack.
const SectionHead = ({ eyebrow, title, id, children, align = "left", className = "mb-12 md:mb-14" }: {
  eyebrow?: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) =>
  align === "center" ? (
    <div className={`max-w-3xl mx-auto text-center ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] text-ink">{title}</h2>
      {children && <p className="mt-5 text-lg text-body leading-relaxed">{children}</p>}
    </div>
  ) : (
    <div className={`grid lg:grid-cols-12 gap-x-10 gap-y-5 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 id={id} className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] text-ink">{title}</h2>
      </div>
      {children && <p className="lg:col-span-5 text-lg text-body leading-relaxed">{children}</p>}
    </div>
  );

export default SectionHead;
