import type { Project } from "../data/projects";
import { hueFor } from "../lib/systems";
import CoverArt from "./CoverArt";

// A product's cover, the unit of the collection: the series band (AydenAIT and the product's sector), the product's
// own colour field with its artwork, and the title band (name and summary). Every product gets one from its data
// alone. Printed on its own stock in both themes; its type scales with its width (src/index.css .cover-*), so one
// cover serves the shelf, the grid and a product page's jacket.
// Decorative where the page already names the product (a product page's jacket): pass decorative.
// plate: the series band and artwork only, at 4:3, for a spot where the heading beside it already names the product.
const Cover = ({ project, decorative = false, plate = false, className = "" }: { project: Project; decorative?: boolean; plate?: boolean; className?: string }) => (
  <div
    style={hueFor(project)}
    aria-hidden={decorative || undefined}
    className={`cover relative flex flex-col ${plate ? "aspect-[4/3]" : "aspect-[3/4]"} overflow-hidden rounded-[2px] ring-1 ring-inset ring-stock-ink/10 ${className}`}
  >
    <div className="cover-series flex items-baseline justify-between gap-3 px-[6cqi] py-[3.6cqi] leading-none">
      <span className="font-display font-bold tracking-[-0.01em] whitespace-nowrap">AydenAIT</span>
      <span className="cover-sector font-semibold text-stock-muted truncate">{project.sector}</span>
    </div>
    <div className={`cover-art relative overflow-hidden ${plate ? "flex-1 !h-auto" : "shrink-0"}`}>
      <CoverArt project={project} className="absolute inset-0 w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
    </div>
    {!plate && <div className="cover-band flex flex-1 flex-col gap-[3cqi] px-[6cqi] pt-[5cqi] pb-[5.5cqi] min-h-0">
      <span className="cover-title block font-display font-extrabold [overflow-wrap:anywhere]">{project.title}</span>
      <span className="cover-summary mt-auto block leading-snug line-clamp-3">{project.summary}</span>
    </div>}
  </div>
);

export default Cover;
