import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import { CaptureSlot, Checkpoint, EdgeCode, StatusTag, WindowDots } from "./SystemParts";
import { sysCode } from "../lib/systems";
import Icon from "./Icon";

// The project showcase under the Home hero: one product on screen at a time, chosen with the pill tabs above it.
// Tabs pattern: arrow keys move between products, Home/End jump to the ends. The screen wipes in on change
// (animate-scan); prefers-reduced-motion makes it instant. Prerendered with the featured product selected.
const SystemsDisplay = ({ initial = 0 }: { initial?: number }) => {
  const [selected, setSelected] = useState(initial);
  const [changed, setChanged] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[selected];
  const capture = project.screenshots?.find((s) => s.device !== "phone");
  const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);
  const total = String(TOTAL_SYSTEMS).padStart(2, "0");

  const select = (i: number, focus = false) => {
    setSelected(i);
    setChanged(true);
    if (focus) {
      tabRefs.current[i]?.focus();
      tabRefs.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = projects.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <div>
      {/* Tabs: one scrolling row on phones, centred and wrapping from sm up */}
      <div
        role="tablist"
        aria-label="Products"
        className="-mx-4 px-4 pb-1 mb-4 flex gap-2 overflow-x-auto snap-x no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center sm:overflow-visible"
      >
        {projects.map((p, i) => {
          const isSelected = i === selected;
          return (
            <button
              key={p.title}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`system-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="systems-display"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 snap-start inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                isSelected ? "border-accent bg-accent text-on-accent" : "border-rule bg-surface/70 text-body hover:text-ink hover:border-field"
              }`}
            >
              <span className={`font-mono text-xs ${isSelected ? "opacity-80" : "text-muted"}`}>{sysCode(i)}</span>
              {p.shortTitle ?? p.title}
            </button>
          );
        })}
        {/* Reserved slots for systems not yet published; announced once, below, instead of as fake tabs */}
        {reserved > 0 && (
          <span
            aria-hidden="true"
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-dashed border-rule px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted"
          >
            +{reserved} to be published
          </span>
        )}
      </div>
      {reserved > 0 && <p className="sr-only">{reserved} more products will be published here.</p>}

      <div
        id="systems-display"
        role="tabpanel"
        aria-labelledby={`system-tab-${selected}`}
        className="card p-2 sm:p-3 grid lg:grid-cols-12 gap-2 sm:gap-3"
      >
        {/* The app window */}
        <div className="lg:col-span-8 min-w-0 rounded-xl border border-rule bg-glass overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-2.5 border-b border-rule">
            <WindowDots />
            <p className="flex-1 min-w-0 text-center font-mono text-xs text-muted truncate">
              SYS {sysCode(selected)}/{total} · {project.title}
            </p>
            <span aria-hidden="true" className="w-12 shrink-0" />
          </div>
          <div key={selected} className={`relative aspect-[16/10] ${changed ? "animate-scan" : ""}`}>
            {capture ? (
              <img
                src={capture.src}
                srcSet={capture.srcSet}
                sizes="(min-width: 1024px) 740px, calc(100vw - 3rem)"
                width={1440}
                height={900}
                alt={capture.alt}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <CaptureSlot title={project.title} className="absolute inset-0" />
            )}
          </div>
          <div className="px-4 py-2 border-t border-rule">
            <EdgeCode index={selected} screen={capture ? 1 : undefined} illustration={capture?.illustration} />
          </div>
        </div>

        {/* What it is, where people decide, and where to go next */}
        <div className="lg:col-span-4 min-w-0 flex flex-col p-3 sm:p-4 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="annun">{project.sector}</span>
            <StatusTag project={project} />
          </div>
          <h2 className="text-2xl font-display font-bold tracking-tight text-ink">{project.title}</h2>
          <p className="mt-2 text-sm text-body leading-relaxed">{project.summary}</p>
          <Checkpoint project={project} className="mt-5" />
          {project.disclaimer && <p className="mt-3 text-xs text-muted">{project.disclaimer}</p>}
          <div className="mt-auto pt-5 flex flex-wrap gap-2">
            {project.productPage && (
              <Link to={`/products/${project.productPage.slug}`} className="key px-4 py-2.5">
                View case study <Icon name="arrowRight" className="w-4 h-4" />
                <span className="sr-only">: {project.title}</span>
              </Link>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost px-4 py-2.5">
                Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                <span className="sr-only"> (opens {new URL(project.liveUrl).host} in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemsDisplay;
