import { useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { hueStyle, sysCode } from "../lib/systems";
import Icon from "./Icon";
import { CaptureSlot, WindowDots } from "./SystemParts";

const count = projects.length;
const countCode = String(count).padStart(2, "0");
const wrap = (i: number) => ((i % count) + count) % count;
const productHref = (i: number) => {
  const slug = projects[i].productPage?.slug;
  return slug ? `/products/${slug}` : "/products";
};

type Direction = "next" | "prev";

const arrowClass =
  "inline-flex w-12 h-12 items-center justify-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-field hover:bg-bezel";

// The product collection, one product at a time: its number, name and summary beside its cover screen, in the
// product's own collection hue. Previous/next arrows (and the arrow keys while focus is on the controls), a swipe
// on touch screens, or the picker below move between products; clicking the cover opens the product page.
// No autoplay. Carousel pattern (WAI-ARIA APG): every slide is in the prerendered page, stacked in one grid cell
// so the height never jumps; the hidden ones are `invisible`, which also takes them out of the tab order and the
// accessibility tree. A polite live region names the new product after each move. Slides slide in from the side
// they were called from; prefers-reduced-motion makes it instant.
const ProductCarousel = ({ initial = 0, label = "Product collection" }: { initial?: number; label?: string }) => {
  const [selected, setSelected] = useState(initial);
  const [direction, setDirection] = useState<Direction | null>(null);
  // Covers load only once their slide is shown or next to the one shown, so the first view stays light
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([initial]));
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slidesId = `${useId()}-slides`;

  const warm = (i: number) =>
    setSeen((s) => (s.has(wrap(i - 1)) && s.has(wrap(i + 1)) ? s : new Set(s).add(wrap(i - 1)).add(wrap(i + 1))));
  const go = (i: number, dir: Direction) => {
    const n = wrap(i);
    setSelected(n);
    setDirection(dir);
    setSeen((s) => new Set(s).add(n).add(wrap(n - 1)).add(wrap(n + 1)));
  };
  const next = () => go(selected + 1, "next");
  const prev = () => go(selected - 1, "prev");
  const pick = (i: number) => {
    if (i !== selected) go(i, i > selected ? "next" : "prev");
  };

  // Arrow keys only while focus is on the controls: inside a slide they would hide the focused link
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // A clear sideways swipe, not a scroll
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => warm(selected)}
      onFocus={() => warm(selected)}
    >
      <div id={slidesId} className="grid" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {projects.map((project, i) => {
          const isSelected = i === selected;
          const cover = project.screenshots?.find((s) => s.device !== "phone");
          const href = productHref(i);
          const motion = isSelected && direction ? (direction === "next" ? "animate-slide-next" : "animate-slide-prev") : "";
          return (
            <div
              key={project.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${project.title}`}
              style={hueStyle(i)}
              className={`[grid-area:1/1] min-w-0 ${isSelected ? motion : "invisible"}`}
            >
              <div className="relative h-full overflow-hidden rounded-3xl border border-rule bg-surface">
                <div aria-hidden="true" className="absolute inset-0 hue-glow pointer-events-none" />
                <div className="relative h-full grid lg:grid-cols-12">
                  {/* The cover: a link to the product page for pointer users; keyboard and screen-reader users
                      get the same link as "View product", so this one is skipped */}
                  <div className="lg:col-span-7 lg:order-last min-w-0 p-3 sm:p-6 lg:p-10 lg:pl-0 flex items-center">
                    <Link to={href} tabIndex={-1} aria-hidden="true" className="group block w-full">
                      <div className="rounded-2xl border border-rule bg-glass overflow-hidden transition duration-500 group-hover:border-hue/60 group-hover:-translate-y-1">
                        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-rule">
                          <WindowDots />
                          <span className="flex-1 min-w-0 truncate text-center text-xs font-semibold text-ink">{project.title}</span>
                          <span className="w-12 shrink-0" />
                        </div>
                        <div className="relative aspect-[16/10] overflow-hidden">
                          {cover ? (
                            seen.has(i) && (
                              <img
                                src={cover.src}
                                srcSet={cover.srcSet}
                                sizes="(min-width: 1024px) 620px, calc(100vw - 3rem)"
                                width={1440}
                                height={900}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                              />
                            )
                          ) : (
                            <CaptureSlot title={project.title} className="absolute inset-0" />
                          )}
                          {cover?.illustration && <span className="absolute left-3 bottom-3 tag text-caution bg-surface">Illustration</span>}
                          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-3 py-1.5 text-xs font-semibold text-ink opacity-0 translate-y-1 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                            View product <Icon name="arrowRight" className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* What it is */}
                  <div className="lg:col-span-5 min-w-0 flex flex-col px-6 pb-8 pt-4 sm:px-10 sm:pb-10 lg:p-12">
                    <div className="flex items-end justify-between gap-4">
                      <span aria-hidden="true" className="numeral text-8xl lg:text-9xl -ml-1">{sysCode(i)}</span>
                      <span className="annun pb-2 text-right">{project.sector}</span>
                    </div>
                    <h2 className="mt-5 text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.08] text-ink [overflow-wrap:anywhere]">
                      <span className="sr-only">No. {sysCode(i)}: </span>
                      {project.title}
                    </h2>
                    <p className="mt-4 text-lg text-body leading-relaxed">{project.summary}</p>
                    {project.highlights.length > 0 && (
                      <ul className="mt-6 space-y-2.5">
                        {project.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex gap-3 text-sm text-body leading-snug">
                            <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-hue" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                    {project.disclaimer && <p className="mt-5 text-xs text-muted">{project.disclaimer}</p>}
                    <div className="mt-auto pt-8 flex flex-wrap gap-3">
                      <Link to={href} className="key">
                        View product <Icon name="arrowRight" className="w-4 h-4" />
                        <span className="sr-only">: {project.title}</span>
                      </Link>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key-ghost">
                          Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
                          <span className="sr-only"> (opens {new URL(project.liveUrl).host} in a new tab)</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls: arrows and the count, then the picker (one row from lg up, a sideways-scrolling row on phones) */}
      <div className="mt-5 flex flex-wrap items-start gap-x-8 gap-y-4" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-4 lg:pt-1">
          <div className="flex gap-2">
            <button type="button" aria-controls={slidesId} onClick={prev} className={arrowClass}>
              <Icon name="arrowLeft" className="w-5 h-5" />
              <span className="sr-only">Previous product</span>
            </button>
            <button type="button" aria-controls={slidesId} onClick={next} className={arrowClass}>
              <Icon name="arrowRight" className="w-5 h-5" />
              <span className="sr-only">Next product</span>
            </button>
          </div>
          <p aria-hidden="true" className="font-mono text-sm text-muted">
            <span className="text-ink">{sysCode(selected)}</span> / {countCode}
          </p>
        </div>
        <ul className="basis-full lg:basis-0 lg:flex-1 min-w-0 -mx-4 px-4 lg:mx-0 lg:px-0 flex gap-3 overflow-x-auto snap-x no-scrollbar">
          {projects.map((p, i) => {
            const isSelected = i === selected;
            return (
              <li key={p.title} style={hueStyle(i)} className="shrink-0 w-32 lg:w-auto lg:flex-1 lg:min-w-0 snap-start">
                <button
                  type="button"
                  aria-controls={slidesId}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => pick(i)}
                  className="group w-full flex flex-col gap-2 pt-1 pb-1 text-left"
                >
                  <span
                    aria-hidden="true"
                    className={`h-0.5 w-full rounded-full transition-colors ${isSelected ? "bg-hue" : "bg-rule group-hover:bg-field"}`}
                  />
                  <span className={`font-mono text-xs ${isSelected ? "text-ink" : "text-muted"}`}>{sysCode(i)}</span>
                  <span className={`text-sm font-semibold leading-snug transition-colors ${isSelected ? "text-ink" : "text-muted group-hover:text-ink"}`}>
                    <span className="sr-only">Show </span>
                    {p.shortTitle ?? p.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p aria-live="polite" className="sr-only">
        {direction ? `${selected + 1} of ${count}: ${projects[selected].title}` : ""}
      </p>
    </section>
  );
};

export default ProductCarousel;
