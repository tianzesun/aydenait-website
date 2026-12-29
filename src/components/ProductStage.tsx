import type { Project } from "../data/projects";
import { productHref, proofProject, stageShotsOf } from "../lib/systems";
import { EdgeCode } from "./SystemParts";

type Shot = NonNullable<Project["screenshots"]>[number];


// A capture's screen number, counted the way the product page's gallery counts (desktop captures first, then phones)
const screenNumber = (project: Project, shot: Shot) => {
  const shots = project.screenshots ?? [];
  const ordered = [...shots.filter((s) => s.device !== "phone"), ...shots.filter((s) => s.device === "phone")];
  return ordered.indexOf(shot) + 1;
};


// A phone: a capture in a device frame. Shows the top of the screen at the frame's height.
export const Phone = ({ shot, sizes, priority = false, className = "", screenClassName = "aspect-[1080/2160]" }: {
  shot: Shot;
  sizes: string;
  priority?: boolean;
  className?: string;
  screenClassName?: string;
}) => (
  <div className={`rounded-[2.2rem] border border-rule bg-bezel p-[7px] ${className}`}>
    <div className={`relative overflow-hidden rounded-[1.8rem] bg-glass ${screenClassName}`}>
      <img
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={sizes}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
    </div>
  </div>
);

// Home's hero stage: a real answer with its sources, on the phone in the middle, with what the AI computed and where
// people decide pinned beside it, and two more screens of the same product either side. It rises in on first load
// and flattens from a slight tilt as it scrolls into full view (src/index.css .stage-tilt).
// project: whose stage (Home: the proof product); caption: the product link and edge code under it (Home only, as a
// product page names the product already and captions the screen itself).
export const HeroStage = ({ project = proofProject, caption = true }: { project?: Project; caption?: boolean }) => {
  const checkpoint = project?.productPage?.checkpoint;
  const shotsHere = stageShotsOf(project);
  if (!project || !shotsHere || !checkpoint) return null;
  const { left, centre, right } = shotsHere;
  return (
    <figure className="relative mx-auto max-w-5xl animate-stage-in">
      <div className="stage-tilt relative">
        <div className="relative h-[30rem] sm:h-[36rem] lg:h-[38rem] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_62%,transparent)]">
          {left && (
            <Phone
              shot={left}
              sizes="240px"
              className="hidden sm:block absolute top-16 left-1/2 w-56 lg:w-60 -translate-x-[calc(50%+13.5rem)] lg:-translate-x-[calc(50%+15.5rem)] -rotate-[5deg] opacity-90"
            />
          )}
          {right && (
            <Phone
              shot={right}
              sizes="240px"
              className="hidden sm:block absolute top-16 left-1/2 w-56 lg:w-60 translate-x-[calc(-50%+13.5rem)] lg:translate-x-[calc(-50%+15.5rem)] rotate-[5deg] opacity-90"
            />
          )}
          <Phone
            shot={centre}
            sizes="(min-width: 1024px) 288px, 256px"
            priority
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 lg:w-72 z-10"
          />
        </div>

        {/* What the AI did and where people decide, pinned to the answer from 1024px; listed under it below that */}
        <dl className="relative z-20 mt-2 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:block lg:absolute lg:inset-x-0 lg:top-0">
          <div className="rounded-xl border border-rule bg-surface px-4 py-3.5 lg:absolute lg:w-60 lg:top-[9.5rem] lg:right-[calc(50%+10.5rem)]">
            <dt className="annun text-computed">AI computes</dt>
            <dd className="mt-1.5 text-sm text-body leading-snug">{checkpoint.computes}</dd>
            <span aria-hidden="true" className="hidden lg:block absolute top-1/2 -right-[1.5rem] w-6 h-px bg-computed/60" />
          </div>
          <div className="rounded-xl border border-rule bg-surface px-4 py-3.5 lg:absolute lg:w-60 lg:top-[19rem] lg:left-[calc(50%+10.5rem)]">
            <dt className="annun text-accent">People decide</dt>
            <dd className="mt-1.5 text-sm text-body leading-snug">{checkpoint.decides}</dd>
            <span aria-hidden="true" className="hidden lg:block absolute top-1/2 -left-[1.5rem] w-6 h-px bg-accent/60" />
          </div>
        </dl>
      </div>

      <figcaption className="relative z-20 mt-6 flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-body">
          {caption ? (
            <>
              <a href={productHref(project)} className="font-semibold text-ink link">{project.title}</a>
              {": "}
            </>
          ) : null}
          {centre.caption}
        </p>
        <EdgeCode screen={screenNumber(project, centre)} device="Phone" />
        {caption && project.disclaimer && <p className="text-xs text-muted">{project.disclaimer}</p>}
      </figcaption>
    </figure>
  );
};
