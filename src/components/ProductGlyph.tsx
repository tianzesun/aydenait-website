import type { ReactNode } from "react";

// Drawn product symbols for ProductMark: one per product, on a 24px grid, 1.6px rounded strokes in the ink colour,
// with one detail in the product's own collection hue (the `accent` class below). Each shows what the product does,
// not a letter. Add a symbol here and name it in the product's `glyph` in src/data/projects.ts.
const accent = "stroke-hue";
const accentFill = "fill-hue stroke-none";

const glyphs = {
  // Workload bars measured against the department norm
  workload: (
    <>
      <path d="M4 7h8M4 12h12M4 17h6" />
      <path d="M15 4.5v15" className={accent} strokeDasharray="1.5 2.5" />
    </>
  ),
  // Two submissions compared, with the evidence point between them
  provenance: (
    <>
      <path d="M8.5 7 4.5 12l4 5M15.5 7l4 5-4 5" />
      <circle cx="12" cy="12" r="1.9" className={accentFill} />
    </>
  ),
  // A rubric grid with one criterion marked
  rubric: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M4 10h16M10 4v16" />
      <path d="m12.8 15.2 1.7 1.7 3.2-3.6" className={accent} />
    </>
  ),
  // Exam seats in rows, one student's seat assigned
  seating: (
    <>
      <path d="M5 19h14" />
      <circle cx="7" cy="8" r="1.3" />
      <circle cx="12" cy="8" r="1.3" />
      <circle cx="17" cy="8" r="1.3" />
      <circle cx="7" cy="13.5" r="1.3" />
      <circle cx="17" cy="13.5" r="1.3" />
      <circle cx="12" cy="13.5" r="1.9" className={accentFill} />
    </>
  ),
  // An option's payoff: flat, then rising past the break-even point
  payoff: (
    <>
      <path d="M4 19.5h16M4 4.5v15" strokeOpacity="0.45" />
      <path d="M5 15.5h6l8-9" />
      <circle cx="11" cy="15.5" r="1.9" className={accentFill} />
    </>
  ),
  // A path through onboarding stages to the first tutorial
  path: (
    <>
      <path d="M5 18.5c4.5 0 3.5-6.5 7-6.5s2.5-6.5 7-6.5" />
      <circle cx="5" cy="18.5" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="5.5" r="1.9" className={accentFill} />
    </>
  ),
  // An open door: the welcome
  welcome: (
    <>
      <path d="M5 20h14M8 20V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V20" />
      <circle cx="13.5" cy="12.5" r="1.3" className={accentFill} />
    </>
  ),
  // A calendar with the clash-free slot found
  slot: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      <rect x="12.5" y="13" width="4.5" height="4" rx="1" className={accentFill} />
    </>
  ),
  // A question answered, with its source
  answer: (
    <>
      <path d="M4.5 5.5h11v7.5H9.5l-3 2.5V13h-2z" />
      <path d="M17.5 10.5h2v8h-6v-2" strokeOpacity="0.45" />
      <circle cx="15.5" cy="5.5" r="1.9" className={accentFill} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type GlyphName = keyof typeof glyphs;

const ProductGlyph = ({ name, className = "" }: { name: GlyphName; className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {glyphs[name]}
  </svg>
);

export default ProductGlyph;
