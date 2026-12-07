module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Design tokens. Change colours here rather than in page files.
      colors: {
        paper: "#F7F7F5", // page background
        surface: "#FFFFFF", // cards, forms, screenshot frames
        ink: "#0E1726", // headings, primary buttons, footer
        body: "#3B4657", // body text
        muted: "#5F6B7C", // secondary text and labels
        rule: "#DDE0E4", // borders and dividers
        field: "#828D9C", // form field borders: 3:1 against white and paper, so a field's outline is visible (WCAG 1.4.11)
        accent: { DEFAULT: "#1D4ED8", strong: "#1E3A8A" }, // links, focus, hover (matches the logo blue)
        mark: { DEFAULT: "#FBEFC4", ink: "#6B4E00" }, // stage badges (pilot, beta)
        "footer-text": "#A9B3C2", // text and links on the ink footer
      },
      fontFamily: {
        display: ['"Source Serif 4 Variable"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
}
