import type { Project } from "../data/projects";
import { hueFor, productMark } from "../lib/systems";
import ProductGlyph from "./ProductGlyph";

const sizes = {
  sm: { tile: "w-8 h-8 rounded-lg text-[11px]", glyph: "w-[18px] h-[18px]" },
  md: { tile: "w-11 h-11 rounded-xl text-sm", glyph: "w-6 h-6" },
  lg: { tile: "w-16 h-16 rounded-2xl text-xl", glyph: "w-9 h-9" },
  xl: { tile: "w-24 h-24 rounded-[1.75rem] text-3xl", glyph: "w-12 h-12" },
};

// A product's identity mark, from its data alone, in order of preference: its own app icon (`logo`), a drawn symbol
// of what it does (`glyph`, src/components/ProductGlyph.tsx) on a tile tinted in its collection hue, or, for a new
// product with neither yet, its two-letter monogram on that tile. Decorative: the product's name is always beside it.
const ProductMark = ({ project, size = "md", className = "" }: { project: Project; size?: keyof typeof sizes; className?: string }) => {
  const s = sizes[size];
  if (project.logo) {
    return (
      <img
        src={project.logo.src}
        srcSet={project.logo.srcSet}
        sizes={size === "sm" ? "32px" : size === "md" ? "44px" : size === "lg" ? "64px" : "96px"}
        width={96}
        height={96}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className={`shrink-0 object-cover ${s.tile} ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={hueFor(project)}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-hue/35 bg-hue/10 font-display font-semibold tracking-tight text-ink ${s.tile} ${className}`}
    >
      {project.glyph ? <ProductGlyph name={project.glyph} className={`relative ${s.glyph}`} /> : <span className="relative">{productMark(project)}</span>}
    </span>
  );
};

export default ProductMark;
