import type { Project } from "../data/projects";
import { hueFor, productMark } from "../lib/systems";
import ProductGlyph from "./ProductGlyph";

const sizes = {
  sm: { tile: "w-8 h-8 text-[11px]", glyph: "w-[18px] h-[18px]" },
  md: { tile: "w-11 h-11 text-sm", glyph: "w-6 h-6" },
  lg: { tile: "w-16 h-16 text-xl", glyph: "w-9 h-9" },
  xl: { tile: "w-24 h-24 text-3xl", glyph: "w-12 h-12" },
};

// A product's identity mark, from its data alone, in order of preference: its own app icon (`logo`), a drawn symbol
// of what it does (`glyph`, src/components/ProductGlyph.tsx) in cover stock on a swatch of its collection ink (a
// cover in miniature), or, for a new product with neither yet, its two-letter monogram on that swatch. Decorative: the product's name is always beside it.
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
        className={`shrink-0 object-cover rounded-[3px] ${s.tile} ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={hueFor(project)}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[2px] bg-hue font-display font-bold tracking-tight text-stock [&_.stroke-hue]:stroke-stock-ink [&_.fill-hue]:fill-stock-ink ${s.tile} ${className}`}
    >
      {project.glyph ? <ProductGlyph name={project.glyph} className={`relative ${s.glyph}`} /> : <span className="relative">{productMark(project)}</span>}
    </span>
  );
};

export default ProductMark;
