import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Page-wide motion, set up once in App and again after each route change:
// - Scroll reveal: elements marked data-reveal that are still below the fold when the page starts running are held
//   (.reveal-pending in src/index.css) and released as they scroll in. Anything already on screen, the prerendered
//   page without JavaScript, reduced motion and automated browsers all show content straight away.
// - Spotlight: panels with the .spotlight class get a soft light that follows a mouse pointer (--mx, --my).
const PageMotion = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Automated browsers (crawlers, screenshot and test tools) get the whole page at once
    if (navigator.webdriver) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("reveal-pending");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    // Wait a frame so the new page has laid out before deciding what is below the fold
    const frame = requestAnimationFrame(() => {
      const fold = window.innerHeight * 0.92;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top > fold) {
          el.classList.add("reveal-pending");
          io.observe(el);
        }
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      // Never leave content hidden if the page changes mid-reveal
      document.querySelectorAll(".reveal-pending").forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
};

export default PageMotion;
