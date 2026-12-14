import { useId } from "react";

// The AydenAIT Solutions lock-up. The first letter is the logo's own A (the two strokes and the checkpoint dot from
// public/logo.svg, without the tile), drawn in the brand gradient at exactly the capital height (0.72em in Mona Sans)
// with its feet on the baseline, so it reads as part of the word: "AydenAIT", with "Solutions" in small mono beneath.
// The tile itself is the icon: phones show it alone in the navbar. Screen readers hear "AydenAIT Solutions".
// The gradient runs accent to glow, so it deepens on Day and brightens on Night with the theme tokens.
const LogoA = () => {
  const id = `${useId()}-a`;
  return (
    <svg
      viewBox="16 14 32 36.5"
      className="block h-[0.72em] w-auto shrink-0 mr-[0.02em] overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="16" y1="14" x2="48" y2="50">
          <stop offset="0" style={{ stopColor: "rgb(var(--c-accent))" }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--c-glow))" }} />
        </linearGradient>
      </defs>
      <path d="M19.5 47 L32 17.5 L44.5 47" fill="none" stroke={`url(#${id})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="38" r="4.6" fill={`url(#${id})`} />
    </svg>
  );
};

const Wordmark = ({ className = "", compactOnPhone = false }: { className?: string; compactOnPhone?: boolean }) => (
  <span className={`inline-grid gap-1 ${className}`}>
    {compactOnPhone && <img src="/logo.svg" width={32} height={32} alt="" className="block w-8 h-8 sm:hidden" />}
    <span
      aria-hidden="true"
      className={`items-baseline font-display font-semibold tracking-[-0.035em] leading-none text-ink ${compactOnPhone ? "hidden sm:inline-flex" : "inline-flex"}`}
    >
      <LogoA />
      <span>ydenAIT</span>
    </span>
    <span
      aria-hidden="true"
      className={`font-mono text-[10px] leading-none uppercase tracking-[0.26em] text-muted ${compactOnPhone ? "hidden sm:block" : ""}`}
    >
      Solutions
    </span>
    <span className="sr-only">AydenAIT Solutions</span>
  </span>
);

export default Wordmark;
