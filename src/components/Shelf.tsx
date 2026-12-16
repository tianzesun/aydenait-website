import { useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { projects, type Project } from "../data/projects";
import { featuredProject, productHref, sectors } from "../lib/systems";
import Cover from "./Cover";
import Icon from "./Icon";

type Sector = Project["sector"];

// The collection in shelf order: the featured product first, then the rest in collection order
const shelfOrder = featuredProject ? [featuredProject, ...projects.filter((p) => p !== featuredProject)] : projects;

// One cover as a link to its product. Hover or focus pulls it up off the shelf and shows the way in.
const CoverLink = ({ project, index, rise = false, sizes = "" }: { project: Project; index: number; rise?: boolean; sizes?: string }) => (
  <Link
    to={productHref(project)}
    className={`group block rounded-[2px] focus-visible:outline-offset-4 ${rise ? "shelve" : ""} ${sizes}`}
    style={rise ? ({ "--shelve-delay": `${120 + index * 70}ms` } as CSSProperties) : undefined}
  >
    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-focus-visible:-translate-y-3">
      <Cover project={project} />
    </span>
    <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
      View product <Icon name="arrowRight" className="w-4 h-4" />
    </span>
  </Link>
);

// Home's first screen: every cover on one shelf, at full height, scrolling sideways when it runs past the screen
// (snap on touch, arrow keys and the buttons on desktop). Covers rise onto the shelf once on first load.
export const Shelf = () => {
  const listRef = useRef<HTMLUListElement>(null);
  const page = (dir: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const step = (list.firstElementChild as HTMLElement | null)?.offsetWidth ?? 320;
    list.scrollBy({ left: dir * (step + 24) * 2, behavior: "smooth" });
  };
  return (
    <div>
      <ul
        ref={listRef}
        aria-label="Products"
        className="flex gap-4 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pt-4 pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 scroll-px-4 sm:scroll-px-6 lg:scroll-px-10"
      >
        {shelfOrder.map((project, i) => (
          <li key={project.title} className="snap-start shrink-0 w-[68vw] sm:w-[38vw] lg:w-[clamp(14rem,calc((100svh-29rem)*0.75),21rem)]">
            <CoverLink project={project} index={i} rise />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-rule pt-5">
        <p className="text-sm text-body">
          <span className="font-semibold text-ink">{projects.length} products</span> for {sectors.join(", ").toLowerCase()}
          {featuredProject?.disclaimer && <span className="block mt-1 text-xs text-muted">{featuredProject.title}: {featuredProject.disclaimer}</span>}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => page(-1)} className="key-ghost px-3 py-2.5" aria-label="Scroll the shelf back">
            <Icon name="arrowLeft" className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => page(1)} className="key-ghost px-3 py-2.5" aria-label="Scroll the shelf on">
            <Icon name="arrowRight" className="w-4 h-4" />
          </button>
          <Link to="/products" className="key ml-2">
            All products <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

// The Products page: the whole series as one grid of covers, in shelf order, with sector filters
export const SeriesGrid = () => {
  const [sector, setSector] = useState<Sector | null>(null);
  // Each cover prints its sector in its series band, so the series runs as one grid; a filter narrows it
  const shown = shelfOrder.filter((p) => !sector || p.sector === sector);

  const filter = (value: Sector | null, label: string, count: number) => {
    const on = sector === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={on}
        onClick={() => setSector(value)}
        className={`inline-flex items-center gap-2 rounded-[2px] border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
          on ? "border-ink bg-ink text-paper" : "border-rule text-body hover:border-field hover:text-ink"
        }`}
      >
        {label}
        <span className={`font-mono text-xs ${on ? "text-paper/70" : "text-muted"}`}>{count}</span>
      </button>
    );
  };

  return (
    <div>
      <div role="group" aria-label="Filter products by sector" className="mb-12 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
        {filter(null, "All products", projects.length)}
        {sectors.map((s) => filter(s, s, projects.filter((p) => p.sector === s).length))}
      </div>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-8 lg:gap-x-12 gap-y-10 lg:gap-y-14">
        {shown.map((project, i) => (
          <li key={project.title} className="min-w-0">
            <CoverLink project={project} index={i} />
          </li>
        ))}
      </ul>
    </div>
  );
};
