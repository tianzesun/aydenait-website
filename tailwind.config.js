// Design tokens. Every colour is a CSS variable (src/index.css) so one class works in both themes:
// light (approach-chart paper) and dark (display glass). Change values there, not in page files.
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
        surface: token("surface"), // panels, cards, forms
        bezel: token("bezel"), // the frame around a display; nav and footer panels
        glass: token("glass"), // inside a display (screens, capture slots)
        ink: token("ink"), // headings and primary text
        body: token("body"), // paragraph text
        muted: token("muted"), // secondary text and labels (lightest text allowed)
        rule: token("rule"), // every divider and panel edge
        field: token("field"), // edges of things you type into (3:1)
        // Role colours. Each has one job, and is never the only signal (pair it with a word).
        accent: { DEFAULT: token("accent"), strong: token("accent-strong") }, // cyan: people, controls, links, focus
        computed: token("computed"), // magenta: what the AI computed
        live: token("live"), // green: in use, live
        caution: token("caution"), // amber: pilot, beta, advisory
        warning: token("warning"), // red: errors and required marks only
        "on-accent": token("on-accent"), // text on an accent fill
      },
      fontFamily: {
        // Atkinson Hyperlegible Next: the text face, chosen for legibility (Braille Institute)
        sans: ['"Atkinson Hyperlegible Next Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        // B612: the typeface designed with Airbus for cockpit displays. Headings, controls, figures.
        display: ['"B612"', "ui-sans-serif", "system-ui", "sans-serif"],
        // B612 Mono: annunciator labels, codes, status
        mono: ['"B612 Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        scan: { from: { clipPath: "inset(0 100% 0 0)" }, to: { clipPath: "inset(0 0 0 0)" } },
        "page-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        scan: "scan 360ms cubic-bezier(0.16, 1, 0.3, 1)",
        "page-in": "page-in 200ms ease-out",
      },
    },
  },
  plugins: [],
}
