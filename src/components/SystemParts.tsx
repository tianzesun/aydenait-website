import type { Project } from "../data/projects";

// Small shared pieces of the product showcases: edge codes, capture slots, the computes/decides checkpoint and
// the window frame.

// The caption code on every capture: which screen, and that the data is for demonstration.
// A drawn mock-up says "Illustration" instead.
export const EdgeCode = ({ screen, device, illustration = false, className = "" }: {
  screen: number;
  device?: string;
  illustration?: boolean;
  className?: string;
}) => (
  // Each part stays whole and keeps its separator, so narrow captions break between parts, never before a dot
  <p className={`font-mono text-xs uppercase tracking-widest text-muted ${className}`}>
    <span className="whitespace-nowrap">Screen {String(screen).padStart(2, "0")} ·</span>{" "}
    {device && <><span className="whitespace-nowrap">{device} ·</span>{" "}</>}
    <span className="whitespace-nowrap text-caution">{illustration ? "Illustration" : "Demo data"}</span>
  </p>
);

// The three window dots of an app frame. Decorative.
export const WindowDots = () => (
  <span aria-hidden="true" className="flex shrink-0 gap-1.5">
    <span className="w-2.5 h-2.5 rounded-full bg-rule" />
    <span className="w-2.5 h-2.5 rounded-full bg-rule" />
    <span className="w-2.5 h-2.5 rounded-full bg-rule" />
  </span>
);

// Where a product's screen capture will go until it is supplied. Says so plainly; never fakes a UI.
// Callers position it ("absolute inset-0" inside an aspect-ratio box); the crop marks are placed against it.
export const CaptureSlot = ({ title, compact = false, className = "" }: { title: string; compact?: boolean; className?: string }) => (
  <div
    role="img"
    aria-label={`Screen capture of ${title}, coming soon`}
    className={`flex flex-col items-center justify-center gap-2 text-center bg-glass ${className}`}
  >
    {/* Corner crop marks */}
    <span aria-hidden="true" className="absolute left-3 top-3 w-3 h-3 border-l border-t border-field" />
    <span aria-hidden="true" className="absolute right-3 top-3 w-3 h-3 border-r border-t border-field" />
    <span aria-hidden="true" className="absolute left-3 bottom-3 w-3 h-3 border-l border-b border-field" />
    <span aria-hidden="true" className="absolute right-3 bottom-3 w-3 h-3 border-r border-b border-field" />
    <span className="annun">Screen capture</span>
    {!compact && <span className="font-display font-bold text-lg md:text-xl text-ink px-4">{title}</span>}
    <span className="font-mono text-xs uppercase tracking-widest text-caution">Coming soon</span>
  </div>
);

// What the AI computes and what people decide: the human checkpoint each product has.
export const Checkpoint = ({ project, className = "" }: { project: Project; className?: string }) => {
  const checkpoint = project.productPage?.checkpoint;
  if (!checkpoint) return null;
  return (
    <dl className={`grid gap-2 ${className}`}>
      <div className="rounded-xl border border-rule bg-glass px-4 py-3">
        <dt className="annun text-computed mb-1">AI computes</dt>
        <dd className="text-sm text-body leading-snug">{checkpoint.computes}</dd>
      </div>
      <div className="rounded-xl border border-rule bg-glass px-4 py-3">
        <dt className="annun text-accent mb-1">People decide</dt>
        <dd className="text-sm text-body leading-snug">{checkpoint.decides}</dd>
      </div>
    </dl>
  );
};

// A product's cover screen in an app window: title bar, the capture (or its slot), the edge code, and the
// computes/decides checkpoint. Used on each service page, as proof of the service.
export const SystemFrame = ({ project, sizes, priority = false, checkpoint = true }: {
  project: Project;
  sizes: string;
  // The first frame on a page loads eagerly; the rest wait until they are near the viewport
  priority?: boolean;
  checkpoint?: boolean;
}) => {
  const capture = project.screenshots?.find((s) => s.device !== "phone");
  return (
    <figure className="card p-2 sm:p-3">
      <div className="rounded-xl border border-rule bg-glass overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-rule">
          <WindowDots />
          <p className="flex-1 min-w-0 truncate text-center text-xs font-semibold text-ink">{project.title}</p>
          <span aria-hidden="true" className="w-12 shrink-0" />
        </div>
        <div className="relative aspect-[16/10]">
          {capture ? (
            <img
              src={capture.src}
              srcSet={capture.srcSet}
              sizes={sizes}
              width={1440}
              height={900}
              alt={capture.alt}
              loading={priority ? undefined : "lazy"}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          ) : (
            <CaptureSlot title={project.title} className="absolute inset-0" />
          )}
        </div>
      </div>
      {checkpoint && <Checkpoint project={project} className="sm:grid-cols-2 mt-2" />}
      {capture && (
        <figcaption className="mt-3 px-1">
          <EdgeCode screen={1} illustration={capture.illustration} />
        </figcaption>
      )}
    </figure>
  );
};
