import type { Project } from "../data/projects";
import { heyMarkhamLinks } from "../data/projects";
import Icon from "./Icon";
import ProductMark from "./ProductMark";

// The product, once, as a row that links out to its own site: mark, name, summary and the site's address.
// Home and About both show it; keep one copy so the two never drift.
const ProductRow = ({ product, reveal = false }: { product: Project; reveal?: boolean }) => {
  const host = new URL(heyMarkhamLinks.site).host;
  return (
    <>
      <a
        href={heyMarkhamLinks.site}
        className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 md:gap-x-5 border-y border-rule py-6"
        {...(reveal ? { "data-reveal": "" } : {})}
      >
        <ProductMark project={product} size="sm" />
        <span className="min-w-0 pt-1">
          <span className="block text-lg font-display font-semibold tracking-tight text-ink">{product.title}</span>
          <span className="mt-1 block text-body leading-relaxed">{product.summary}</span>
          <span className="mt-3 block text-sm text-muted">{host}</span>
        </span>
        <Icon name="arrowUpRight" className="w-5 h-5 mt-1.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-ink" />
      </a>
      {product.disclaimer && <p className="mt-4 text-sm text-muted">{product.disclaimer}</p>}
    </>
  );
};

export default ProductRow;
