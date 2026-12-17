import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "../data/projects";
import { sysCode } from "../lib/systems";
import Icon from "./Icon";
import { EdgeCode } from "./SystemParts";

type Shot = NonNullable<Project["screenshots"]>[number];

const deviceLabel = (shot: Shot) => (shot.device === "phone" ? "Phone" : undefined);

// The product page's screen gallery: every capture, desktop screens first, then phone screens in device frames.
// Each opens the lightbox. Captions carry the edge code (screen number, Demo data or Illustration) so it is always
// clear what a visitor is looking at. Three or more desktop screens become a tour (ScreenTour, without the cover
// when the hero shows it); one or two sit in a grid (the first full width when they don't pair up).
export const ScreenGallery = ({ project, onOpen, coverShown = false }: {
  project: Project;
  onOpen: (shot: number) => void;
  // The page's hero already shows the first desktop capture large, so a tour leaves it out
  coverShown?: boolean;
}) => {
  const shots = (project.screenshots ?? []).map((shot, i) => ({ shot, i }));
  const phones = shots.filter(({ shot }) => shot.device === "phone");
  // A lone desktop capture is already the page's cover; with a full set of phone screens it isn't shown again
  // here (it stays in the lightbox)
  const allDesktop = shots.filter(({ shot }) => shot.device !== "phone");
  const desktop = allDesktop.length === 1 && phones.length > 3 ? [] : allDesktop;
  const desktopCount = desktop.length;
  const firstWide = desktopCount % 2 === 1;
  // More than three phone screens sit small in one row (six across from 1024px); open one to see it full size
  const manyPhones = phones.length > 3;

  return (
    <div className="space-y-10 md:space-y-14">
      {desktopCount >= 3 && <ScreenTour shots={coverShown ? desktop.slice(1) : desktop} onOpen={onOpen} />}

      {desktopCount > 0 && desktopCount < 3 && (
        <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {desktop.map(({ shot, i }, k) => (
            <li key={shot.src} className={firstWide && k === 0 ? "sm:col-span-2" : ""}>
              <figure>
                <DesktopFrame
                  shot={shot}
                  onOpen={() => onOpen(i)}
                  sizes={firstWide && k === 0 ? "(min-width: 1152px) 1100px, calc(100vw - 3rem)" : "(min-width: 1152px) 540px, (min-width: 640px) 46vw, calc(100vw - 3rem)"}
                />
                <Caption shot={shot} screen={i + 1} />
              </figure>
            </li>
          ))}
        </ul>
      )}

      {phones.length > 0 && (
        <ul className={manyPhones ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5" : "flex flex-wrap justify-center gap-6 md:gap-10"}>
          {phones.map(({ shot, i }) => (
            <li key={shot.src} className={manyPhones ? "min-w-0" : "w-[calc(50%-0.75rem)] sm:w-56 lg:w-64"}>
              <figure>
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  className={`group relative block w-full border border-rule bg-surface text-left transition-colors hover:border-hue/50 ${manyPhones ? "rounded-[1.5rem] p-1.5" : "rounded-[2rem] p-2"}`}
                >
                  <img
                    src={shot.src}
                    srcSet={shot.srcSet}
                    sizes={manyPhones ? "(min-width: 1024px) 180px, (min-width: 640px) 30vw, 45vw" : "(min-width: 1024px) 240px, (min-width: 640px) 208px, 45vw"}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    loading="lazy"
                    className={`block w-full h-auto ${manyPhones ? "rounded-[1.125rem]" : "rounded-[1.5rem]"}`}
                  />
                  <EnlargeBadge />
                </button>
                <Caption shot={shot} screen={i + 1} />
              </figure>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

type Indexed = { shot: Shot; i: number };

// A desktop capture in its frame: a button that opens the lightbox
const DesktopFrame = ({ shot, onOpen, sizes }: { shot: Shot; onOpen: () => void; sizes: string }) => (
  <button
    type="button"
    onClick={onOpen}
    className="group relative block w-full rounded-2xl border border-rule bg-surface p-2 sm:p-3 text-left transition-colors hover:border-hue/50"
  >
    <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-glass">
      <img
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={sizes}
        width={1440}
        height={900}
        alt={shot.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </span>
    <EnlargeBadge />
  </button>
);

// Three or more desktop screens, as a tour: a row of short pill tabs (click or the arrow keys select one) over the
// selected screen at the full content width, which opens the lightbox, with its edge code and caption beneath.
// Every screen is stacked in the one frame and cross-fades, so switching never waits on a download. On phones the
// tab row scrolls sideways.
const ScreenTour = ({ shots, onOpen }: { shots: Indexed[]; onOpen: (shot: number) => void }) => {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = shots[selected];

  const choose = (k: number, focus = false) => {
    setSelected(k);
    if (focus) tabRefs.current[k]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      choose((selected + keys[e.key] + shots.length) % shots.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      choose(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      choose(shots.length - 1, true);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Screens"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
      >
        {shots.map(({ shot }, k) => {
          const on = k === selected;
          return (
            <button
              key={shot.src}
              ref={(el) => {
                tabRefs.current[k] = el;
              }}
              type="button"
              role="tab"
              id={`screen-tab-${k}`}
              aria-selected={on}
              aria-controls="screen-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => choose(k)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-rule text-body hover:border-field hover:text-ink"
              }`}
            >
              {shot.label ?? shot.caption ?? `Screen ${k + 1}`}
            </button>
          );
        })}
      </div>

      <div id="screen-panel" role="tabpanel" aria-labelledby={`screen-tab-${selected}`} className="mt-6 md:mt-8">
        <figure>
          <button
            type="button"
            onClick={() => onOpen(current.i)}
            className="group relative block w-full rounded-2xl border border-rule bg-surface p-2 sm:p-3 text-left transition-colors hover:border-hue/50"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-glass">
              {shots.map(({ shot }, k) => (
                <img
                  key={shot.src}
                  src={shot.src}
                  srcSet={shot.srcSet}
                  sizes="(min-width: 1152px) 1100px, calc(100vw - 3rem)"
                  width={1440}
                  height={900}
                  alt={k === selected ? shot.alt : ""}
                  aria-hidden={k === selected ? undefined : true}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-out ${k === selected ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </span>
            <EnlargeBadge />
          </button>
          <figcaption className="mt-4 px-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <EdgeCode screen={current.i + 1} device={deviceLabel(current.shot)} illustration={current.shot.illustration} />
            {current.shot.caption && <span className="text-sm text-body">{current.shot.caption}</span>}
          </figcaption>
        </figure>
      </div>
    </div>
  );
};

// Shown on hover and keyboard focus; the button's name already says what it does
const EnlargeBadge = () => (
  <>
    <span className="sr-only">Enlarge screen</span>
    <span
      aria-hidden="true"
      className="absolute right-4 top-4 inline-flex w-9 h-9 items-center justify-center rounded-full border border-rule bg-surface text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      <Icon name="arrowsPointingOut" className="w-4 h-4" />
    </span>
  </>
);

const Caption = ({ shot, screen }: { shot: Shot; screen: number }) => (
  <figcaption className="mt-3 px-1">
    <EdgeCode screen={screen} device={deviceLabel(shot)} illustration={shot.illustration} />
    {shot.caption && <span className="mt-1 block text-sm text-body">{shot.caption}</span>}
  </figcaption>
);

const navClass =
  "inline-flex w-10 h-10 items-center justify-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-field hover:bg-bezel";

// One screen at a time, as large as the window allows, in a modal <dialog>: Escape or the close button closes it
// (focus returns to the screen that opened it), the arrow keys and buttons step through the screens, and a click
// on the dark surround closes it. The page behind stops scrolling while it is open (index.css).
export const Lightbox = ({ project, current, onChange, onClose }: {
  project: Project;
  // The open screen's position in project.screenshots, or null when closed
  current: number | null;
  onChange: (shot: number) => void;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shots = project.screenshots ?? [];
  const shot = current !== null ? shots[current] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (current !== null && !dialog.open) {
      dialog.showModal();
      // Start on Close rather than the first control (Previous), so an early Enter doesn't change the screen
      closeRef.current?.focus();
    }
    if (current === null && dialog.open) dialog.close();
  }, [current]);

  const step = (delta: number) => {
    if (current !== null && shots.length > 1) onChange((current + delta + shots.length) % shots.length);
  };

  return (
    <dialog
      ref={ref}
      aria-label={`${project.title} screens`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        }
      }}
      className="lightbox m-auto w-[calc(100%-1.5rem)] max-w-6xl max-h-[calc(100dvh-1.5rem)] overflow-auto rounded-2xl border border-rule bg-surface p-0 text-ink"
    >
      {shot && current !== null && (
        <figure>
          <div className="flex items-center gap-3 px-4 py-3 border-b border-rule">
            <p className="flex-1 min-w-0 flex items-baseline gap-3">
              <span className="font-mono text-xs text-muted shrink-0">
                <span className="text-ink">{sysCode(current)}</span> / {String(shots.length).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-ink truncate">{project.title}</span>
            </p>
            {shots.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} className={navClass}>
                  <Icon name="arrowLeft" className="w-4 h-4" />
                  <span className="sr-only">Previous screen</span>
                </button>
                <button type="button" onClick={() => step(1)} className={navClass}>
                  <Icon name="arrowRight" className="w-4 h-4" />
                  <span className="sr-only">Next screen</span>
                </button>
              </>
            )}
            <button ref={closeRef} type="button" onClick={() => ref.current?.close()} className={navClass}>
              <Icon name="xMark" className="w-5 h-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <div className="flex items-center justify-center bg-glass p-2 sm:p-4">
            <img
              key={shot.src}
              src={shot.src}
              srcSet={shot.srcSet}
              sizes="(min-width: 1200px) 1150px, 100vw"
              width={shot.width ?? 1440}
              height={shot.height ?? 900}
              alt={shot.alt}
              className="w-auto h-auto max-w-full max-h-[72dvh] rounded-lg animate-page-in"
            />
          </div>
          <figcaption className="px-4 py-3 border-t border-rule">
            <EdgeCode screen={current + 1} device={deviceLabel(shot)} illustration={shot.illustration} />
            {shot.caption && <span className="mt-1 block text-sm text-body">{shot.caption}</span>}
          </figcaption>
        </figure>
      )}
    </dialog>
  );
};
