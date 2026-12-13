import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { hueStyle } from "../lib/systems";
import Icon from "./Icon";
import ResultValue from "./ResultValue";
import { CaptureSlot } from "./SystemParts";

// A product as a collection card, lit by its own hue: its cover screen, summary, first measured result and
// a link to its page. Used for the catalogue grid on the Products page.
const ProductCard = ({ project }: { project: Project }) => {
  const index = projects.indexOf(project);
  const cover = project.screenshots?.find((s) => s.device !== "phone");
  const result = project.productPage?.results?.[0];
  return (
    <Link
      to={project.productPage ? `/products/${project.productPage.slug}` : "/products"}
      style={hueStyle(index)}
      className="group card card-link relative flex flex-col h-full overflow-hidden hover:border-hue/50"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 hue-glow pointer-events-none opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <p className="relative annun px-5 sm:px-6 pt-5 sm:pt-6">{project.sector}</p>
      <div className="relative mx-5 sm:mx-6 mt-4 aspect-[16/10] rounded-xl border border-rule bg-glass overflow-hidden">
        {cover ? (
          <>
            <img
              src={cover.src}
              srcSet={cover.srcSet}
              sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, calc(100vw - 5rem)"
              width={1440}
              height={900}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            />
            {cover.illustration && <span className="absolute left-2.5 bottom-2.5 tag text-caution bg-surface">Illustration</span>}
          </>
        ) : (
          <CaptureSlot title={project.title} compact className="absolute inset-0" />
        )}
      </div>
      <div className="relative flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-xl font-display font-bold tracking-tight text-ink group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-body leading-relaxed">{project.summary}</p>
        {result && (
          <p className="mt-4 rounded-xl border border-rule bg-glass px-4 py-3">
            <span className="block font-display font-bold text-xl tracking-tight text-ink whitespace-nowrap"><ResultValue value={result.value} /></span>
            <span className="block mt-0.5 text-xs text-muted leading-snug">{result.label}</span>
          </p>
        )}
        {project.disclaimer && <p className="mt-4 text-xs text-muted">{project.disclaimer}</p>}
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          View product <Icon name="arrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
