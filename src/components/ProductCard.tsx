import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";
import { sysCode } from "../lib/systems";
import Icon from "./Icon";
import ResultValue from "./ResultValue";
import { CaptureSlot, StatusTag } from "./SystemParts";

// A product as a case-study card: its screen, status, summary, first measured result and a link to its page.
// Used for the product grid on Home and "More case studies" on each product page.
const ProductCard = ({ project }: { project: Project }) => {
  const index = projects.indexOf(project);
  const capture = project.screenshots?.find((s) => s.device !== "phone");
  const result = project.productPage?.results?.[0];
  return (
    <Link
      to={project.productPage ? `/products/${project.productPage.slug}` : "/products"}
      className="group card card-link flex flex-col h-full overflow-hidden"
    >
      <div className="relative aspect-[16/10] border-b border-rule bg-glass overflow-hidden">
        {capture ? (
          <>
            <img
              src={capture.src}
              srcSet={capture.srcSet}
              sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
              width={1440}
              height={900}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {capture.illustration && <span className="absolute left-3 bottom-3 tag text-caution bg-surface">Illustration</span>}
          </>
        ) : (
          <CaptureSlot title={project.title} compact className="absolute inset-0" />
        )}
      </div>
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs text-muted">SYS {sysCode(index)} · {project.sector}</span>
          <StatusTag project={project} />
        </div>
        <h3 className="text-xl font-display font-bold tracking-tight text-ink group-hover:text-accent transition-colors">{project.title}</h3>
        <p className="mt-2 text-sm text-body leading-relaxed">{project.summary}</p>
        {result && (
          <p className="mt-4 rounded-xl border border-rule bg-glass px-4 py-3">
            <span className="block font-display font-bold text-xl tracking-tight text-ink whitespace-nowrap"><ResultValue value={result.value} /></span>
            <span className="block mt-0.5 text-xs text-muted leading-snug">{result.label}</span>
          </p>
        )}
        {project.disclaimer && <p className="mt-4 text-xs text-muted">{project.disclaimer}</p>}
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          View case study <Icon name="arrowRight" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
