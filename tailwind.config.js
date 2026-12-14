// Design tokens. Every colour is a CSS variable (src/index.css) so one class works in both themes (Night, the
// near-black stage, and Day, white paper) and inside pinned sections (.scheme-night / .scheme-day).
// Change values there, not in page files.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // public/theme-init.js always sets data-theme on <html>, so dark: utilities follow the resolved theme
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        paper: token("paper"), // page ground
        surface: token("surface"), // cards, panels, forms
        bezel: token("bezel"), // a raised step above surface: the theme toggle's thumb, hover fills
        glass: token("glass"), // inside a frame: screens, inputs, inset cells
        ink: token("ink"), // headings and primary text
        body: token("body"), // paragraph text
        muted: token("muted"), // secondary text and labels (lightest text allowed)
        rule: token("rule"), // every divider and card edge
        field: token("field"), // edges of things you type into (3:1); card edge on hover
        // Brand and role colours. Each role colour is paired with a word, never the only signal.
        accent: { DEFAULT: token("accent"), strong: token("accent-strong") }, // cyan: the brand; links, focus, "People decide"
        glow: token("glow"), // violet: inside the logo's gradient only
        // The current product's collection hue (set --hue with hueStyle in src/lib/systems.ts); falls back to accent.
        // Edges, dots and glows only, never text.
        hue: "rgb(var(--hue, var(--c-accent)) / <alpha-value>)",
        computed: token("computed"), // magenta: what the AI computed
        live: token("live"), // green: live, sent
        caution: token("caution"), // amber: illustration, demo data, screens coming soon
        warning: token("warning"), // red: errors and required marks only
        "on-accent": token("on-accent"), // text on an accent fill
      },
      fontFamily: {
        // Mona Sans: the text face and, semibold and tight, the display face
        sans: ['"Mona Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Mona Sans Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        // Geist Mono: data only (labels on data, codes, captions, figures)
        mono: ['"Geist Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        "page-in": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        // The hero stage rising into place on first load (transform only, so it never delays the first paint)
        "stage-in": { from: { transform: "translateY(40px)" }, to: { transform: "none" } },
        // Menus and previews arriving
        "pop-in": { from: { opacity: "0", transform: "translateY(-6px) scale(0.98)" }, to: { opacity: "1", transform: "none" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        // A carousel slide arriving from the side it was called from
        "slide-next": { from: { opacity: "0", transform: "translateX(32px)" }, to: { opacity: "1", transform: "none" } },
        "slide-prev": { from: { opacity: "0", transform: "translateX(-32px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        "page-in": "page-in 420ms cubic-bezier(0.16, 1, 0.3, 1)",
        "stage-in": "stage-in 1200ms cubic-bezier(0.16, 1, 0.3, 1)",
        "pop-in": "pop-in 220ms cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fade-in 360ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-next": "slide-next 560ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-prev": "slide-prev 560ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
}
