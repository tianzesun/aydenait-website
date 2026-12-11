import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const NotFound = () => (
  <>
    <SEO
      title="404 - Page not found - AydenAIT Solution"
      description="The page you're looking for doesn't exist or has been moved."
      noindex={true}
    />
    <article className="relative overflow-hidden bg-paper text-body">
      <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-28">
        <p className="text-sm font-medium text-accent mb-4">Error 404</p>
        <h1 className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-ink mb-6">Page not found</h1>
        <p className="text-2xl leading-snug text-body max-w-2xl mb-10">
          The page you requested does not exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-16">
          <Link to="/" className="px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors">
            Return to Home <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contact" className="font-semibold text-ink hover:text-accent transition-colors">
            Contact us <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid sm:grid-cols-3 gap-6 border-t border-rule pt-8 max-w-3xl">
          {[
            ["/products", "Products", "The AI platforms we've built"],
            ["/services", "Services", "What we can build for you"],
            ["/faq", "FAQ", "Answers to common questions"],
          ].map(([to, label, desc]) => (
            <li key={to}>
              <Link to={to} className="group block">
                <span className="block font-semibold text-ink group-hover:text-accent transition-colors">{label} <span aria-hidden="true">→</span></span>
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
