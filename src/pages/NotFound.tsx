import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";

const elsewhere = [
  ["/products", "Products", "The AI platforms we’ve built"],
  ["/services", "Services", "What we can build for you"],
  ["/faq", "FAQ", "Answers to common questions"],
  ["/contact", "Contact", "Send us a message"],
];

const NotFound = () => (
  <>
    <SEO
      title="404 - Page not found - AydenAIT Solutions"
      description="The page you’re looking for doesn’t exist or has been moved."
      noindex={true}
    />
    <article className="text-body">
      <PageHero
        title="Page not found"
        lead="Error 404: the page you requested does not exist or has been moved."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/" className="key">
            Return to Home <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
          <Link to="/products" className="key-ghost">
            See our products <Icon name="arrowRight" className="w-4 h-4" />
          </Link>
        </div>
      </PageHero>

      <nav aria-labelledby="elsewhere" className="section-tight">
        <div className="container-x grid lg:grid-cols-12 gap-x-12 gap-y-8">
          <h2 id="elsewhere" className="lg:col-span-4 h-sub text-ink">Where to next</h2>
          <ul className="lg:col-span-8 min-w-0 border-t border-rule">
            {elsewhere.map(([to, label, desc]) => (
              <li key={to} className="border-b border-rule">
                <Link to={to} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-5 py-5">
                  <span className="min-w-0 grid sm:grid-cols-12 gap-x-6 gap-y-1 sm:items-baseline">
                    <span className="sm:col-span-4 text-lg font-display font-semibold tracking-tight text-ink">{label}</span>
                    <span className="sm:col-span-8 text-body">{desc}</span>
                  </span>
                  <Icon name="arrowRight" className="w-5 h-5 self-center text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </article>
  </>
);

export default NotFound;
