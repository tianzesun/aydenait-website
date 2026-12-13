// Design tokens. Every colour is a CSS variable (src/index.css) so one class works in both themes:
// Night (near-black ground, slate panels) and Day (cool white paper). Change values there, not in page files.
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
        bezel: token("bezel"), // a raised step above surface: lit Day/Night half, footer wordmark ground
        glass: token("glass"), // inside a frame: screens, inputs, inset cells
        ink: token("ink"), // headings and primary text
        body: token("body"), // paragraph text
        muted: token("muted"), // secondary text and labels (lightest text allowed)
        rule: token("rule"), // every divider and card edge
        field: token("field"), // edges of things you type into (3:1); card edge on hover
        // Brand and role colours. Each role colour is paired with a word, never the only signal.
        accent: { DEFAULT: token("accent"), strong: token("accent-strong") }, // cyan: actions, links, focus, "People decide"
        glow: token("glow"), // violet: the far end of the brand gradient and glows only
        // The current product's collection hue (set --hue with hueStyle in src/lib/systems.ts); falls back to accent.
        // Edges, dots and glows only, never text.
        hue: "rgb(var(--hue, var(--c-accent)) / <alpha-value>)",
        computed: token("computed"), // magenta: what the AI computed
        live: token("live"), // green: in use, live, sent
        caution: token("caution"), // amber: pilot, beta, illustration, demo data
        warning: token("warning"), // red: errors and required marks only
        "on-accent": token("on-accent"), // text on an accent fill
      },
      fontFamily: {
        // Atkinson Hyperlegible Next: the text face and, set heavy and tight, the display face
        sans: ['"Atkinson Hyperlegible Next Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Atkinson Hyperlegible Next Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        // B612 Mono: labels, codes, status
        mono: ['"B612 Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        scan: { from: { clipPath: "inset(0 100% 0 0)" }, to: { clipPath: "inset(0 0 0 0)" } },
        "page-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        // A carousel slide arriving from the side it was called from
        "slide-next": { from: { opacity: "0", transform: "translateX(32px)" }, to: { opacity: "1", transform: "none" } },
        "slide-prev": { from: { opacity: "0", transform: "translateX(-32px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        scan: "scan 480ms cubic-bezier(0.16, 1, 0.3, 1)",
        "page-in": "page-in 200ms ease-out",
        "slide-next": "slide-next 560ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-prev": "slide-prev 560ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
}
