import { Component, type ReactNode } from "react";

// Shows a fallback instead of a blank screen if a page throws while rendering.
// App.tsx renders it inside the per-page wrapper, so moving to another page clears the error.
type State = { refId: string | null };

const newRefId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Date.now().toString(36);

class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { refId: null };

  static getDerivedStateFromError(): State {
    return { refId: newRefId() };
  }

  componentDidCatch(error: unknown) {
    console.error(`[${this.state.refId}] Page failed to render:`, error);
  }

  render() {
    if (!this.state.refId) return this.props.children;
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink mb-3">Something went wrong</h1>
          <p className="mb-5"><span className="tag text-warning">Page error</span></p>
          <p className="text-body mb-8">
            This page couldn't be displayed. Please reload it, or email{" "}
            <a className="link" href="mailto:contact@aydenait.com">contact@aydenait.com</a> if the
            problem continues.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="key"
            >
              Reload the page
            </button>
            {/* Plain link, not <Link>: a full page load starts the app fresh */}
            <a href="/" className="key-ghost">
              Go to Home
            </a>
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">Reference: {this.state.refId}</p>
        </div>
      </section>
    );
  }
}

export default ErrorBoundary;
