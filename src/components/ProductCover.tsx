import type { Project } from "../data/projects";
import { hueFor } from "../lib/systems";
import { WindowDots } from "./SystemParts";

// The diagram's last step, from a product's human-review passage: its first sentence that says who decides what.
// A lead-in that only repeats the label ("The portal keeps track; people decide.") is skipped, and a long sentence
// keeps its first clause, so the step reads as one whole sentence in a small box.
const decideLine = (text: string) => {
  const sentences = text.match(/[^.!?]+[.!?](?=\s|$)/g)?.map((s) => s.trim()) ?? [text];
  let line = sentences.find((s) => !/people decide\.$/i.test(s)) ?? sentences[0];
  const clause = line.indexOf(", ");
  if (line.length > 90 && clause > 0) line = `${line.slice(0, clause)}.`;
  return line;
};

// The nodes of a product's diagram, from its own data: the first steps of how it works, then what the AI computes
// (when it has an AI checkpoint) and where people decide. Every product with a page gets one, so a new product
// arrives with a picture of how it works before its screens do.
const nodesOf = (project: Project) => {
  const page = project.productPage;
  // Numbered as "How it works" numbers them, so the diagram's steps read as a sequence, not repeated filler labels
  const steps = (page?.approach ?? []).map((a, i) => ({ kind: "step" as const, label: `Step ${i + 1}`, text: a.title }));
  const decide = page?.checkpoint?.decides ?? (page?.humanReview ? decideLine(page.humanReview) : undefined);
  const tail = [
    ...(page?.checkpoint ? [{ kind: "computes" as const, label: "AI computes", text: page.checkpoint.computes }] : []),
    ...(decide ? [{ kind: "decides" as const, label: "People decide", text: decide }] : []),
  ];
  return [...steps.slice(0, 4 - tail.length), ...tail];
};

const nodeTone = {
  step: { label: "text-muted", edge: "border-rule" },
  computes: { label: "text-computed", edge: "border-computed/40" },
  decides: { label: "text-accent", edge: "border-accent/50" },
};

// Until a product's screens are published: a drawn diagram of how it works, ending where people decide, labelled as
// an illustration. Not a screen. Its layout follows the width it is given (container queries in src/index.css).
const Schematic = ({ project }: { project: Project }) => {
  const nodes = nodesOf(project);
  return (
    <div
      role="img"
      aria-label={`Illustration of how ${project.title} works: ${nodes.map((n) => `${n.label}, ${n.text}`).join("; ")}. Screen captures coming soon.`}
      className="schematic absolute inset-0 flex flex-col justify-between gap-3 p-3 sm:p-6"
    >
      <span aria-hidden="true" className="absolute inset-0 hue-glow opacity-70" />
      <div aria-hidden="true" className="relative flex justify-end">
        <span className="tag text-caution bg-surface">Illustration</span>
      </div>
      <ol aria-hidden="true" className="schematic-flow relative">
        {nodes.map((node, i) => (
          <li key={node.label + node.text} className={`schematic-node ${i < nodes.length - 2 ? "schematic-extra" : ""}`}>
            <span className={`schematic-box block h-full rounded-xl border bg-surface ${nodeTone[node.kind].edge}`}>
              <span className={`block text-[11px] font-semibold ${nodeTone[node.kind].label}`}>{node.label}</span>
              <span className="schematic-text mt-1 block text-ink leading-snug">{node.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <p aria-hidden="true" className="schematic-foot relative text-right text-xs text-muted">Screens coming soon</p>
    </div>
  );
};

// A product's cover at 16:10, wherever the product is shown (explorer, cards, product page): its first desktop
// capture or labelled illustration in an app window, or, until a capture is supplied, a typeset panel of its mark,
// name and key features, clearly marked "Screens coming soon". Never an invented screen.
const ProductCover = ({
  project,
  sizes,
  priority = false,
  chrome = true,
  wide = false,
  className = "",
}: {
  project: Project;
  sizes: string;
  // The page's main image: fetched first and not lazy
  priority?: boolean;
  // The window title bar above the screen
  chrome?: boolean;
  // A product page's hero: a placeholder panel (no capture yet) is set shorter from 768px, so it doesn't fill the
  // screen with an empty frame
  wide?: boolean;
  className?: string;
}) => {
  const cover = project.screenshots?.find((s) => s.device !== "phone");
  return (
    <div style={hueFor(project)} className={`overflow-hidden rounded-xl border border-rule bg-glass ${className}`}>
      {chrome && (
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-rule bg-surface">
          <WindowDots />
          <span className="flex-1 min-w-0 truncate text-center text-xs font-medium text-muted">{project.title}</span>
          <span aria-hidden="true" className="w-12 shrink-0" />
        </div>
      )}
      <div className={`relative overflow-hidden ${wide && !cover ? "aspect-[16/10] md:aspect-[21/8]" : "aspect-[16/10]"}`}>
        {cover ? (
          <>
            <img
              src={cover.src}
              srcSet={cover.srcSet}
              sizes={sizes}
              width={1440}
              height={900}
              alt={cover.alt}
              loading={priority ? undefined : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {cover.illustration && <span className="absolute left-3 bottom-3 tag text-caution bg-surface">Illustration</span>}
          </>
        ) : (
          <Schematic project={project} />
        )}
      </div>
    </div>
  );
};

export default ProductCover;
