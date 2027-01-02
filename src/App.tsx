import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import PageMotion from "./components/PageMotion";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import About from "./pages/About";
import Municipalities from "./pages/Municipalities";
import Careers from "./pages/Careers";
import CareerRole from "./pages/CareerRole";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import Accessibility from "./pages/Accessibility";
import NotFound from "./pages/NotFound";

const AnimatedRoutes = () => {
  const location = useLocation();
  // Show the prerendered page as-is on first load; fade in later route changes (CSS, see index.css)
  const isFirstPage = useRef(true);
  useEffect(() => {
    isFirstPage.current = false;
  }, []);

  return (
    <div key={location.pathname} className={isFirstPage.current ? undefined : "animate-page-in"}>
      {/* Inside the keyed div, so it remounts (and clears any error) on every page change */}
      <ErrorBoundary>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/municipalities" element={<Municipalities />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<CareerRole />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/security" element={<Security />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </ErrorBoundary>
    </div>
  );
};

// The router is supplied by main.tsx (BrowserRouter) or entry-server.tsx (StaticRouter)
function App() {
  return (
    <>
      <ScrollToTop />
      <PageMotion />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-on-accent focus:font-semibold"
      >
        Skip to main content
      </a>
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 relative z-10 focus:outline-none">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </>
  );
}
export default App;
