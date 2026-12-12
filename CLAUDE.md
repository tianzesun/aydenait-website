# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy.

## UI rules

Read this before any UI change. The visual system is **Flight Deck** (full rationale and tokens: `DESIGN.md`). Match existing screens; don't invent new styles. If a change needs something not covered here, say so instead of improvising.

### Look
A flight deck for AI systems. Dark theme: display glass and bezel panels. Light theme: approach-chart paper and ink. Both are first-class: every change must work in both. One-pixel rules, 2px corners, flat surfaces: no shadows, gradients, glows or decorative illustrations. Structure comes from rules, panels and whitespace.

### Themes
Colours are CSS variables in `src/index.css` (light on `:root`, dark on `[data-theme="dark"]` and `prefers-color-scheme`), exposed as Tailwind tokens in `tailwind.config.js`. `public/theme-init.js` sets `data-theme` before paint; `ThemeSwitch.tsx` (Day/Night) saves the choice. Never hard-code a colour or use raw Tailwind palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.

### Colour tokens
| Token | Use |
|---|---|
| `paper` | page ground |
| `surface` | panels, cards, forms |
| `bezel` | the frame around a display; footer |
| `glass` | inside a display: screens, capture slots, inputs |
| `ink` / `body` / `muted` | headings / paragraphs / labels and metadata (`muted` is the lightest text allowed) |
| `rule` | every divider and panel edge |
| `field` | edges of things you type into |
| `accent` (cyan) | **controls and people only**: keys, links, focus, the selected softkey, "People decide" |
| `computed` (magenta) | **what the AI computed** ("AI computes") |
| `live` (green) | in use, live, sent |
| `caution` (amber) | pilot, beta, demo data, awaiting capture |
| `warning` (red) | errors and required marks |
| `on-accent` | text on an `accent` fill |

Each role colour has one job. Never use cyan as decoration (labels, numerals, icons stay `ink`/`body`/`muted`), and never let colour be the only signal: pair it with a word or a fill.

### Type
- `font-display` (B612, bold): headings, keys, figures. `font-mono` (B612 Mono): codes, labels, status. Body: Atkinson Hyperlegible Next (default).
- Page h1: `text-4xl sm:text-5xl font-display font-bold tracking-tight leading-[1.08]`
- Section h2: `text-3xl md:text-4xl` via `SectionHead.tsx` (marketing) or `text-2xl font-display font-bold tracking-tight` in the left 4 columns (detail pages)
- Lead: `text-xl md:text-2xl leading-snug text-body` (Home hero: `md:text-lg`)
- No eyebrow or kicker labels above headings. Labels that carry data (`SYS 05 · CIVIC SERVICES`, "Last updated…") sit beside or below.

### Primitives (`@layer components` in `src/index.css`)
- `.key`: primary action (a lit softkey). `.key-ghost`: secondary action. Don't create other button styles.
- `.annun`: mono caps label. `.tag text-live|text-caution|text-warning`: boxed status word.
- `.link`: inline text link. `.ticks`: one-pixel tick scale above a readout.
- In-content action: `font-display font-bold text-xs uppercase tracking-widest text-accent hover:text-accent-strong`
- Systems: `SystemsDisplay.tsx` (Home display), `SystemParts.tsx` (`SystemFrame`, `CaptureSlot`, `StatusTag`, `EdgeCode`). Until a real capture arrives, a system shows a labelled illustration (`illustration: true`, SVGs in `public/projects/mock/`) or `CaptureSlot`; never an unlabelled mock-up. Captures carry an `EdgeCode` (`DEMO DATA`).
- Row links end in `<Icon name="arrowRight" />`; arrows inside a label (`→`, `↗`) are wrapped in `<span aria-hidden="true">`.
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline), `w-5 h-5 text-body` (`w-7 h-7` only for the About values, where each icon leads its own column).
- Forms: reuse `inputClass` / `labelClass` from `ContactForm.tsx`. Long-form pages: `LegalPage.tsx`. Every interior page ends with `PageCTA.tsx`.

### Layout
- Container `max-w-6xl mx-auto px-4` (nav and footer `max-w-7xl`). Sections `py-20 md:py-24 border-t border-rule`.
- 12-column grid: heading in the left 4 columns, content in the right 8. Grid columns that hold scrolling rows get `min-w-0`.
- Corners: `rounded-sm` (2px) everywhere. Tailwind's default spacing scale; no new arbitrary values.

### Screens to match
- **Marketing**: `src/pages/Home.tsx` · **Portfolio**: `src/pages/Products.tsx` · **Detail**: `src/pages/ProductPage.tsx` · **Long-form**: `src/components/LegalPage.tsx`

### Accessibility (non-negotiable)
Global `:focus-visible` outline in `src/index.css`; don't remove outlines without a replacement. Respect `prefers-reduced-motion` (global). Images need real `alt`, `width` and `height`. AA contrast in **both** themes; `muted` on `paper` is the lightest text allowed.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, in **both** Day and Night, against the matching screen above, and look at the whole page.
