import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { projects, TOTAL_SYSTEMS } from "../data/projects";
import { CaptureSlot, EdgeCode, StatusTag } from "./SystemParts";
import { sysCode } from "../lib/systems";

// The multi-function display on Home: one system on screen at a time, chosen with the softkeys below it.
// Tabs pattern: arrow keys move between systems, Home/End jump to the ends. The screen wipes in on change
// (animate-scan); prefers-reduced-motion makes it instant. Prerendered with the featured system selected.
const SystemsDisplay = ({ initial = 0 }: { initial?: number }) => {
  const [selected, setSelected] = useState(initial);
  const [changed, setChanged] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[selected];
  const capture = project.screenshots?.find((s) => s.device !== "phone");
  const reserved = Math.max(0, TOTAL_SYSTEMS - projects.length);

  const select = (i: number, focus = false) => {
    setSelected(i);
    setChanged(true);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = projects.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    // On phones the softkeys sit on the top bezel so the screen and the keys share the first viewport
    <div className="flex flex-col rounded-sm border border-rule bg-bezel p-2 sm:p-3">
      {/* Softkeys */}
      {/* One scrolling row of keys on phones (above the screen), a 4 x 2 bank below it from sm up.
          First in the markup, so keyboard and screen-reader users meet the tabs before the panel they control */}
      <div role="tablist" aria-label="Systems" className="mb-1 sm:mb-0 -mx-2 -mt-1 px-2 py-1 sm:m-0 sm:mt-3 sm:p-0 flex sm:grid sm:grid-cols-4 gap-1.5 overflow-x-auto sm:overflow-visible snap-x no-scrollbar">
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
                className={`group shrink-0 sm:shrink snap-start w-36 sm:w-auto min-h-14 flex flex-col items-start justify-between gap-1 px-2.5 py-2 rounded-sm border text-left transition-colors ${
                  isSelected ? "border-accent bg-accent text-on-accent" : "border-rule bg-surface text-ink hover:border-field"
                }`}
              >
                <span className={`shrink-0 font-mono text-xs ${isSelected ? "text-on-accent" : "text-muted"}`}>{sysCode(i)}</span>
                <span className="font-display font-bold text-xs uppercase leading-tight">{p.shortTitle ?? p.title}</span>
              </button>
            );
          })}
        {/* Reserved slots for systems not yet published; announced once, below, instead of as fake tabs */}
        {Array.from({ length: reserved }, (_, k) => (
          <div
            key={k}
            aria-hidden="true"
            className="shrink-0 sm:shrink snap-start w-36 sm:w-auto min-h-14 flex flex-col items-start justify-between gap-1 px-2.5 py-2 rounded-sm border border-dashed border-rule text-muted"
          >
            <span className="font-mono text-xs">{sysCode(projects.length + k)}</span>
            <span className="font-mono text-xs uppercase leading-tight">To be published</span>
          </div>
        ))}
      </div>
      <div
        id="systems-display"
        role="tabpanel"
        aria-labelledby={`system-tab-${selected}`}
        className="sm:order-first rounded-sm border border-rule bg-glass overflow-hidden"
      >
        {/* Page title strip */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 border-b border-rule">
          <p className="flex items-baseline gap-3 min-w-0">
            <span className="font-mono text-xs text-muted shrink-0">
              SYS {sysCode(selected)}/{String(TOTAL_SYSTEMS).padStart(2, "0")}
            </span>
            <span className="font-display font-bold text-sm uppercase tracking-wider text-ink truncate">{project.title}</span>
          </p>
          <StatusTag project={project} className="shrink-0" />
        </div>

        {/* Screen */}
        <div key={selected} className={`relative aspect-[16/10] ${changed ? "animate-scan" : ""}`}>
          {capture ? (
            <img
              src={capture.src}
              srcSet={capture.srcSet}
              sizes="(min-width: 1024px) 640px, calc(100vw - 3rem)"
              width={1440}
              height={900}
              alt={capture.alt}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          ) : (
            <CaptureSlot title={project.title} className="absolute inset-0" />
          )}
        </div>

        {/* Trace: what the AI computes, what people decide. On phones it moves below the softkeys,
            so the screen and the keys fit in the first viewport */}
        {project.productPage && (
          <dl className="hidden sm:grid sm:grid-cols-2 border-t border-rule">
            <div className="px-3 py-3">
              <dt className="annun text-computed mb-1">AI computes</dt>
              <dd className="text-sm text-body leading-snug">{project.productPage.checkpoint.computes}</dd>
            </div>
            <div className="px-3 py-3 border-t sm:border-t-0 sm:border-l border-rule">
              <dt className="annun text-accent mb-1">People decide</dt>
              <dd className="text-sm text-body leading-snug">{project.productPage.checkpoint.decides}</dd>
            </div>
          </dl>
        )}
      </div>

      {reserved > 0 && <p className="sr-only">{reserved} more systems will be published here.</p>}

      {project.productPage && (
        <dl className="sm:hidden mt-2 rounded-sm border border-rule bg-glass">
          <div className="px-3 py-3">
            <dt className="annun text-computed mb-1">AI computes</dt>
            <dd className="text-sm text-body leading-snug">{project.productPage.checkpoint.computes}</dd>
          </div>
          <div className="px-3 py-3 border-t border-rule">
            <dt className="annun text-accent mb-1">People decide</dt>
            <dd className="text-sm text-body leading-snug">{project.productPage.checkpoint.decides}</dd>
          </div>
        </dl>
      )}

      {project.disclaimer && <p className="mt-3 px-1 text-xs text-muted">{project.disclaimer}</p>}

      {/* What to do with the system on screen */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1">
        <EdgeCode index={selected} screen={capture ? 1 : undefined} illustration={capture?.illustration} />
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-display font-bold text-xs uppercase tracking-widest text-accent hover:text-accent-strong">
              Try it live <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens {new URL(project.liveUrl).host} in a new tab)</span>
            </a>
          )}
          {project.productPage && (
            <Link to={`/products/${project.productPage.slug}`} className="font-display font-bold text-xs uppercase tracking-widest text-accent hover:text-accent-strong">
              System page <span aria-hidden="true">→</span>
              <span className="sr-only">: {project.title}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default SystemsDisplay;
