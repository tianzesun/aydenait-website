// The AydenAIT lock-up: the logo tile stands in for the A, so it reads "[A]ydenAIT", with "Solution" in small mono
// beneath. The tile is sized to 1.15x the face's capital height (0.67em) and sits on the baseline like a letter, so
// it scales with the text size set on the wrapper. Screen readers get "AydenAIT Solution" instead of the split word.
const Wordmark = ({ className = "", compactOnPhone = false }: { className?: string; compactOnPhone?: boolean }) => (
  <span className={`inline-grid gap-1 ${className}`}>
    <span aria-hidden="true" className="inline-flex items-baseline font-display font-bold tracking-tight leading-none text-ink">
      <img
        src="/logo.svg"
        width={32}
        height={32}
        alt=""
        className={`block mr-[0.04em] ${compactOnPhone ? "w-8 h-8 sm:w-[0.77em] sm:h-[0.77em]" : "w-[0.77em] h-[0.77em]"}`}
      />
      <span className={compactOnPhone ? "hidden sm:inline" : undefined}>ydenAIT</span>
    </span>
    <span
      aria-hidden="true"
      className={`font-mono text-[10px] leading-none uppercase tracking-[0.26em] text-muted ${compactOnPhone ? "hidden sm:block" : ""}`}
    >
      Solution
    </span>
    <span className="sr-only">AydenAIT Solution</span>
  </span>
);

export default Wordmark;
