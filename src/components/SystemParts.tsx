import type { Project } from "../data/projects";

// Small shared pieces of the product showcases: edge codes, the window dots and the computes/decides checkpoint.

// The caption code on every capture: which screen, and that the data is for demonstration.
// A drawn mock-up says "Illustration" instead.
export const EdgeCode = ({ screen, device, illustration = false, className = "" }: {
  screen: number;
  device?: string;
  illustration?: boolean;
  className?: string;
}) => (
  // Each part stays whole and keeps its separator, so narrow captions break between parts, never before a dot
  <p className={`font-mono text-xs text-muted ${className}`}>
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
