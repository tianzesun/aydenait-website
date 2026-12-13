import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Backdrop from "../components/Backdrop";

const NotFound = () => (
  <>
    <SEO
      title="404 - Page not found - AydenAIT Solutions"
      description="The page you're looking for doesn't exist or has been moved."
      noindex={true}
    />
    <article className="relative overflow-hidden text-body">
      <Backdrop />
      <div className="relative max-w-6xl mx-auto px-4 pt-16 md:pt-24 pb-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05] text-ink mb-4">Page not found</h1>
        <p className="mb-6"><span className="tag text-warning">Error 404</span></p>
        <p className="text-xl md:text-2xl leading-snug text-body max-w-2xl mb-10">
          The page you requested does not exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center gap-3 mb-16">
          <Link to="/" className="key">
            Return to Home <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contact" className="key-ghost">
            Contact us <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid sm:grid-cols-3 gap-4 max-w-3xl">
          {[
            ["/products", "Products", "The AI platforms we've built"],
            ["/services", "Services", "What we can build for you"],
            ["/faq", "FAQ", "Answers to common questions"],
          ].map(([to, label, desc]) => (
            <li key={to}>
              <Link to={to} className="group card card-link block h-full p-5">
                <span className="block font-display font-bold text-ink group-hover:text-accent transition-colors">{label} <span aria-hidden="true">→</span></span>
                <span className="block text-sm text-body">{desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  </>
);

export default NotFound;
