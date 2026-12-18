import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { projects, type Project } from "../data/projects";
import { hueFor, productHref, sectors } from "../lib/systems";
import Icon from "./Icon";
import ProductCover from "./ProductCover";
import ProductMark from "./ProductMark";

type Sector = Project["sector"];

// The product collection, explored. From 1024px: the products listed by sector on the left (tabs: pointer hover,
// click, or the arrow keys select one) and a large live preview of the selected product on the right, in its own
// hue. Below 1024px: one card per product in a row that scrolls sideways and snaps.
// Works from src/data/projects.ts alone, so a new product appears here with its mark, hue and cover.
// filterable: sector filter above the collection (Products page).
const ProductExplorer = ({ filterable = false, idPrefix = "explorer" }: { filterable?: boolean; idPrefix?: string }) => {
  const [sector, setSector] = useState<Sector | null>(null);
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number>(0);

  // Grouped by sector; `list` is the same products in the order they are shown, which the selection counts in
  const groups = sectors
    .filter((s) => !sector || s === sector)
    .map((s) => ({ sector: s, items: projects.filter((p) => p.sector === s) }))
    .filter((g) => g.items.length > 0);
  const list = groups.flatMap((g) => g.items);
  const current = list[Math.min(selected, list.length - 1)];

  const choose = (i: number, focus = false) => {
    setSelected(i);
    if (focus) tabRefs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      choose((selected + keys[e.key] + list.length) % list.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      choose(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      choose(list.length - 1, true);
    }
  };
  const onHover = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setSelected(i), 70);
  };

  const filterButton = (value: Sector | null, label: string, count: number) => {
    const on = sector === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={on}
        onClick={() => {
          setSector(value);
          setSelected(0);
        }}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
          on ? "border-ink bg-ink text-paper" : "border-rule text-body hover:border-field hover:text-ink"
        }`}
      >
        {label}
        <span className={`font-mono text-xs ${on ? "text-paper/70" : "text-muted"}`}>{count}</span>
      </button>
    );
  };

  let tabIndex = -1;

  return (
    <div>
      {filterable && (
        <div role="group" aria-label="Filter products by sector" className="mb-10 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {filterButton(null, "All products", projects.length)}
          {sectors.map((s) => filterButton(s, s, projects.filter((p) => p.sector === s).length))}
        </div>
      )}

      {/* From 1024px: list and live preview */}
      <div className="hidden lg:grid grid-cols-12 gap-10 xl:gap-14">
        <div role="tablist" aria-orientation="vertical" aria-label="Products" className="col-span-5 min-w-0" onKeyDown={onKeyDown}>
          {groups.map((group) => (
            <div key={group.sector} className="mb-6 last:mb-0">
              <p aria-hidden="true" className="annun px-3 mb-2">{group.sector}</p>
              {group.items.map((project) => {
                tabIndex += 1;
                const i = tabIndex;
                const on = project === current;
                return (
                  <button
                    key={project.title}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${idPrefix}-tab-${i}`}
                    aria-selected={on}
                    aria-controls={`${idPrefix}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && onHover(i)}
                    onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                    style={hueFor(project)}
                    className={`group w-full flex items-start gap-4 rounded-xl border px-3 py-3 text-left transition-colors duration-200 ${
                      on ? "border-rule bg-surface" : "border-transparent hover:bg-surface/60"
                    }`}
                  >
                    <ProductMark project={project} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className={`block font-display font-semibold tracking-tight text-balance transition-colors ${on ? "text-ink" : "text-body group-hover:text-ink"}`}>
                        {project.title}
                      </span>
                      {/* Name and summary in full, never cut off mid-word; the preview beside the list stays pinned as it scrolls */}
                      <span className="mt-0.5 block text-sm text-muted leading-snug text-pretty">{project.summary}</span>
                    </span>
                    <span aria-hidden="true" className={`w-1.5 h-1.5 shrink-0 self-center rounded-full transition-colors ${on ? "bg-hue" : "bg-transparent"}`} />
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="col-span-7 min-w-0">
          <div
            id={`${idPrefix}-panel`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-tab-${list.indexOf(current)}`}
            style={hueFor(current)}
            className="sticky top-24 relative"
          >
            <div key={current.title} className="animate-fade-in">
              <div className="relative">
                <span aria-hidden="true" className="absolute -inset-y-10 -inset-x-6 hue-glow pointer-events-none" />
                <Link to={productHref(current)} tabIndex={-1} aria-hidden="true" className="relative block transition-transform duration-500 hover:-translate-y-1">
                  <ProductCover project={current} sizes="(min-width: 1152px) 620px, 55vw" />
                </Link>
              </div>
              <div className="relative mt-7 flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="h-sub text-ink">{current.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{current.sector}</p>
                  <p className="mt-3 text-body leading-relaxed max-w-xl">{current.desc}</p>
                </div>
              </div>
              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                <Link to={productHref(current)} className="key">
                  View product <Icon name="arrowRight" className="w-4 h-4" />
                  <span className="sr-only">: {current.title}</span>
                </Link>
                {current.liveUrl && (
                  <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost">
                    Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                    <span className="sr-only"> (opens {new URL(current.liveUrl).host} in a new tab)</span>
                  </a>
                )}
              </div>
              {current.disclaimer && <p className="relative mt-4 text-xs text-muted">{current.disclaimer}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Below 1024px: a row of product cards that scrolls sideways */}
      <ul aria-label="Products" className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 pb-2 scroll-px-4 sm:scroll-px-6">
        {list.map((project) => (
          <li key={project.title} style={hueFor(project)} className="snap-start shrink-0 w-[86%] sm:w-[58%]">
            <Link to={productHref(project)} className="group card relative flex flex-col h-full overflow-hidden p-3">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-48 hue-glow pointer-events-none" />
              <ProductCover project={project} chrome={false} sizes="(min-width: 640px) 56vw, 84vw" className="relative" />
              <span className="relative flex flex-col flex-1 px-2 pt-5 pb-3">
                <span className="flex items-center gap-3">
                  <ProductMark project={project} size="sm" />
                  <span className="min-w-0">
                    <span className="block font-display font-semibold text-xl tracking-tight text-ink">{project.title}</span>
                    <span className="block text-sm text-muted">{project.sector}</span>
                  </span>
                </span>
                <span className="mt-2 block text-sm text-body leading-relaxed">{project.summary}</span>
                {project.disclaimer && <span className="mt-3 block text-xs text-muted">{project.disclaimer}</span>}
                <span className="mt-auto pt-5 action">
                  View product <Icon name="arrowRight" className="w-4 h-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductExplorer;
