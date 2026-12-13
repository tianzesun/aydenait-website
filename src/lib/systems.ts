import type { CSSProperties } from "react";

// Two-digit codes for products, screens, steps and list items: 0 -> "01"
export const sysCode = (index: number) => String(index + 1).padStart(2, "0");

// Each product in the collection has its own colour, like the spine of a volume in a set: --c-hue-1 to
// --c-hue-8 in src/index.css, in collection order. Set on a wrapper, it drives the `hue` Tailwind colour and the
// .hue-glow / .numeral classes inside it. Decoration only: never the colour of a word a visitor has to read.
export const hueStyle = (index: number) => ({ "--hue": `var(--c-hue-${(index % 8) + 1})` }) as CSSProperties;
