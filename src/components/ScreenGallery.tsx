import { useEffect, useRef } from "react";
import type { Project } from "../data/projects";
import { sysCode } from "../lib/systems";
import Icon from "./Icon";
import { CaptureSlot, EdgeCode } from "./SystemParts";

type Shot = NonNullable<Project["screenshots"]>[number];

// A product page shows at least this many screen tiles; until enough captures are supplied, the rest are
// "coming soon" slots, so the gallery keeps its shape and shows where the captures will go.
const GALLERY_MIN = 3;

const deviceLabel = (shot: Shot) => (shot.device === "phone" ? "Phone" : undefined);

// The product page's screen gallery: every capture, desktop screens first (the first one full width when they
// don't pair up), then phone screens in device frames. Each opens the lightbox. Captions carry the edge code
// (screen number, Demo data or Illustration) so it is always clear what a visitor is looking at.
export const ScreenGallery = ({ project, onOpen }: { project: Project; onOpen: (shot: number) => void }) => {
  const shots = (project.screenshots ?? []).map((shot, i) => ({ shot, i }));
  const phones = shots.filter(({ shot }) => shot.device === "phone");
  // A lone desktop capture is already the page's cover; with a full set of phone screens it isn't shown again
  // here (it stays in the lightbox)
  const allDesktop = shots.filter(({ shot }) => shot.device !== "phone");
  const desktop = allDesktop.length === 1 && phones.length > 3 ? [] : allDesktop;
  const slots = Math.max(0, GALLERY_MIN - shots.length);
  const desktopCount = desktop.length + slots;
  const firstWide = desktopCount % 2 === 1;
  // More than three phone screens sit small in one row (six across from 1024px); open one to see it full size
  const manyPhones = phones.length > 3;

  return (
    <div className="space-y-10 md:space-y-14">
      {desktopCount > 0 && (
        <ul className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {desktop.map(({ shot, i }, k) => (
            <li key={shot.src} className={firstWide && k === 0 ? "sm:col-span-2" : ""}>
              <figure>
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  className="group relative block w-full rounded-2xl border border-rule bg-surface p-2 sm:p-3 text-left transition-colors hover:border-hue/50"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-glass">
                    <img
                      src={shot.src}
                      srcSet={shot.srcSet}
                      sizes={firstWide && k === 0 ? "(min-width: 1152px) 1100px, calc(100vw - 3rem)" : "(min-width: 1152px) 540px, (min-width: 640px) 46vw, calc(100vw - 3rem)"}
                      width={1440}
                      height={900}
                      alt={shot.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </span>
                  <EnlargeBadge />
                </button>
                <Caption shot={shot} screen={i + 1} />
              </figure>
            </li>
          ))}
          {Array.from({ length: slots }, (_, k) => (
            <li key={`slot-${k}`} className={firstWide && desktop.length === 0 && k === 0 ? "sm:col-span-2" : ""}>
              <div className="rounded-2xl border border-dashed border-rule p-2 sm:p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <CaptureSlot title={project.title} compact className="absolute inset-0" />
                </div>
              </div>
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
  const shots = project.screenshots ?? [];
  const shot = current !== null ? shots[current] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (current !== null && !dialog.open) dialog.showModal();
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
            <button type="button" onClick={() => ref.current?.close()} className={navClass}>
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
