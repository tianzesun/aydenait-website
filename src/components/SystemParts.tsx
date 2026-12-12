import type { Project } from "../data/projects";
import { statusOf, sysCode } from "../lib/systems";

// Small shared pieces of the project showcases: status pills, edge codes, capture slots and the window frame.

export const StatusTag = ({ project, className = "" }: { project: Project; className?: string }) => {
  const status = statusOf(project);
  if (!status) return null;
  return <span className={`tag ${status.tone === "live" ? "text-live" : "text-caution"} ${className}`}>{status.label}</span>;
};

// The caption code on every capture: which system, which screen, and that the data is for demonstration.
// A drawn mock-up says "Illustration" instead. No screen number means no image yet, so there is nothing to label.
export const EdgeCode = ({ index, screen, device, illustration = false, className = "" }: {
  index: number;
  screen?: number;
  device?: string;
  illustration?: boolean;
  className?: string;
}) => (
  <p className={`font-mono text-xs uppercase tracking-widest text-muted ${className}`}>
    SYS {sysCode(index)}
    {screen !== undefined && (
      <>
        {" · "}SCR {String(screen).padStart(2, "0")}
        {device && <> · {device}</>}
        {" · "}
        <span className="text-caution">{illustration ? "Illustration" : "Demo data"}</span>
      </>
    )}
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

// Where a system's screen capture will go until the client supplies it. Says so plainly; never fakes a UI.
// Callers position it ("absolute inset-0" inside an aspect-ratio box); the crop marks are placed against it.
export const CaptureSlot = ({ title, compact = false, className = "" }: { title: string; compact?: boolean; className?: string }) => (
  <div
    role="img"
    aria-label={`Screen capture of ${title} to come`}
    className={`flex flex-col items-center justify-center gap-2 text-center bg-glass ${className}`}
  >
    {/* Corner crop marks */}
    <span aria-hidden="true" className="absolute left-3 top-3 w-3 h-3 border-l border-t border-field" />
    <span aria-hidden="true" className="absolute right-3 top-3 w-3 h-3 border-r border-t border-field" />
    <span aria-hidden="true" className="absolute left-3 bottom-3 w-3 h-3 border-l border-b border-field" />
    <span aria-hidden="true" className="absolute right-3 bottom-3 w-3 h-3 border-r border-b border-field" />
    <span className="annun">Screen capture</span>
    {!compact && <span className="font-display font-bold text-lg md:text-xl text-ink px-4">{title}</span>}
    <span className="font-mono text-xs uppercase tracking-widest text-caution">Awaiting capture</span>
  </div>
);

// What the AI computes and what people decide: the human checkpoint every system has.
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

// A system's main screen in an app window: title bar, the capture (or its slot), the edge code, and the
// computes/decides checkpoint. Used on the Products page, each product page and each service page.
export const SystemFrame = ({ project, index, sizes, priority = false, checkpoint = true }: {
  project: Project;
  index: number;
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
          <p className="flex-1 min-w-0 flex items-baseline justify-center gap-2">
            <span className="font-mono text-xs text-muted shrink-0">SYS {sysCode(index)}</span>
            <span className="text-xs font-semibold text-ink truncate">{project.title}</span>
          </p>
          <StatusTag project={project} className="shrink-0" />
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
      <figcaption className="mt-3 px-1">
        <EdgeCode index={index} screen={capture ? 1 : undefined} illustration={capture?.illustration} />
      </figcaption>
    </figure>
  );
};
