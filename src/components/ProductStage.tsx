import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { featuredProject, hueFor, phonesOf, productHref, proofProject, stageShotsOf } from "../lib/systems";
import Icon from "./Icon";
import Cover from "./Cover";
import ResultValue from "./ResultValue";
import { EdgeCode } from "./SystemParts";

type Shot = NonNullable<Project["screenshots"]>[number];


// A capture's screen number, counted the way the product page's gallery counts (desktop captures first, then phones)
const screenNumber = (project: Project, shot: Shot) => {
  const shots = project.screenshots ?? [];
  const ordered = [...shots.filter((s) => s.device !== "phone"), ...shots.filter((s) => s.device === "phone")];
  return ordered.indexOf(shot) + 1;
};

const stageShots = stageShotsOf(proofProject);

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

// A product's phone stage: a real answer with its sources, on the phone in the middle, with what the AI computed and
// where people decide pinned beside it, and two more screens of the same product either side.
// project: whose stage (Home: the proof product); caption: the product link and edge code under it (Home only, as a
// product page names the product already and captions the screen itself).
export const HeroStage = ({ project = proofProject, caption = true }: { project?: Project; caption?: boolean }) => {
  const checkpoint = project?.productPage?.checkpoint;
  const shotsHere = stageShotsOf(project);
  if (!project || !shotsHere || !checkpoint) return null;
  const { left, centre, right } = shotsHere;
  return (
    <figure className="relative mx-auto max-w-5xl">
      <div className="relative">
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

        {/* What the AI did and where people decide, as the plate's captions under the screens, so the screens read whole */}
        <dl className="relative z-20 mt-4 mx-auto max-w-3xl grid gap-3 sm:grid-cols-2">
          <div className="rounded-[3px] border border-rule bg-surface px-4 py-3.5">
            <dt className="annun text-computed">AI computes</dt>
            <dd className="mt-1.5 text-sm text-body leading-snug">{checkpoint.computes}</dd>
          </div>
          <div className="rounded-[3px] border border-rule bg-surface px-4 py-3.5">
            <dt className="annun text-accent">People decide</dt>
            <dd className="mt-1.5 text-sm text-body leading-snug">{checkpoint.decides}</dd>
          </div>
        </dl>
      </div>

      <figcaption className="relative z-20 mt-6 flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-body">
          {caption ? (
            <>
              <Link to={productHref(project)} className="font-semibold text-ink link">{project.title}</Link>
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

// The featured product's showcase: what it is and what it does on one side, three more of its real screens on the
// other, in its own hue. Used on Home and Products.
// showResult: its first measured result beside the actions (off where the page lists the results anyway)
export const FeaturedProduct = ({ headingLevel = "h2", showResult = true }: { headingLevel?: "h2" | "h3"; showResult?: boolean }) => {
  const project = featuredProject;
  if (!project) return null;
  const Heading = headingLevel;
  const used = stageShots && project === proofProject ? [stageShots.left, stageShots.centre, stageShots.right] : [];
  const phones = phonesOf(project).filter((s) => !used.includes(s)).slice(0, 3);
  const result = showResult ? project.productPage?.results?.[0] : undefined;
  const host = project.liveUrl ? new URL(project.liveUrl).host : undefined;

  return (
    <div style={hueFor(project)} className="relative grid lg:grid-cols-12 gap-x-12 gap-y-14 items-center">
      <div className="lg:col-span-5 relative">
        <Cover project={project} decorative plate className="w-48 sm:w-56" />
        <Heading className="mt-8 h-section text-ink">{project.title}</Heading>
        <p className="mt-5 lead">{project.summary}</p>
        {project.highlights.length > 0 && (
          <ul className="mt-8 border-t border-rule">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 py-3.5 border-b border-rule text-body">
                <Icon name="check" className="w-5 h-5 shrink-0 mt-0.5 text-accent" />
                {h}
              </li>
            ))}
          </ul>
        )}
        {result && (
          <p className="mt-8 flex items-baseline gap-4">
            <span className="font-display font-semibold text-5xl tracking-[-0.03em] text-ink">
              <ResultValue value={result.value} />
            </span>
            <span className="text-sm text-body leading-snug max-w-[16rem]">{result.label}</span>
          </p>
        )}
        <div className="mt-9 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="key">
              Try it live <Icon name="arrowUpRight" className="w-4 h-4" />
              <span className="sr-only"> (opens {host} in a new tab)</span>
            </a>
          )}
          <Link to={productHref(project)} className={project.liveUrl ? "key-ghost" : "key"}>
            View product <Icon name="arrowRight" className="w-4 h-4" />
            <span className="sr-only">: {project.title}</span>
          </Link>
        </div>
        {project.disclaimer && <p className="mt-5 text-xs text-muted">{project.disclaimer}</p>}
      </div>

      <div className="lg:col-span-7 relative">
        {phones.length > 0 ? (
          <ul className="relative grid grid-cols-3 gap-3 sm:gap-5 items-start">
            {phones.map((shot, k) => (
              <li key={shot.src} className={k === 1 ? "mt-0" : "mt-10 sm:mt-16"} data-reveal style={{ "--reveal-delay": `${k * 110}ms` } as CSSProperties}>
                <figure>
                  <Phone shot={shot} sizes="(min-width: 1024px) 200px, 30vw" screenClassName="aspect-[1080/2200]" className="rounded-[1.6rem] sm:rounded-[2.2rem]" />
                  <figcaption className="mt-3 text-xs sm:text-sm text-body leading-snug">{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}
        {phones.length > 0 && <p className="relative mt-5 annun">Screens · <span className="text-caution">Demo data</span></p>}
      </div>
    </div>
  );
};
