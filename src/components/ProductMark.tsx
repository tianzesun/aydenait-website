import type { Project } from "../data/projects";
import { hueFor, productMark } from "../lib/systems";

const sizes = {
  sm: "w-8 h-8 rounded-lg text-[11px]",
  md: "w-11 h-11 rounded-xl text-sm",
  lg: "w-16 h-16 rounded-2xl text-xl",
  xl: "w-24 h-24 rounded-[1.75rem] text-3xl",
};

// A product's identity mark: its two-letter monogram on a tile tinted in its own collection hue. Every product gets
// one from its data alone (src/lib/systems.ts productMark), so a new product arrives with an identity. Decorative:
// the product's name is always beside it.
const ProductMark = ({ project, size = "md", className = "" }: { project: Project; size?: keyof typeof sizes; className?: string }) => (
  <span
    aria-hidden="true"
    style={hueFor(project)}
    className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-hue/40 bg-hue/15 font-display font-semibold tracking-tight text-ink ${sizes[size]} ${className}`}
  >
    {/* A soft light in the tile's top corner, in the product's hue */}
    <span className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-hue/30 blur-xl" />
    <span className="relative">{productMark(project)}</span>
  </span>
);

export default ProductMark;
