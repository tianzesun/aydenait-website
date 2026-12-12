# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy.

## UI rules

Read this before any UI change. The visual system is **Showcase** (full rationale and tokens: `DESIGN.md`): a modern AI-studio look whose job is to show the products we've built as proof and earn a cautious client's trust. Match existing screens; reuse the primitives below before inventing new ones.

### Look
Night is the signature: near-black ground, slate cards, a soft cyan-to-violet glow and a faint grid behind heroes. Day is the same system on cool white paper. Both are first-class: every change must work in both. Rounded cards (16px), pill buttons and tags, one-pixel borders, generous whitespace. Glow and grid appear only behind heroes and the closing offer (`Backdrop.tsx`, `.cta-glow`), never behind reading text. No drop shadows.

### Themes
Colours are CSS variables in `src/index.css` (light on `:root`, dark on `[data-theme="dark"]` and `prefers-color-scheme`), exposed as Tailwind tokens in `tailwind.config.js`. `public/theme-init.js` sets `data-theme` before paint; `ThemeSwitch.tsx` (Day/Night) saves the choice. Never hard-code a colour or use raw Tailwind palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.

### Colour tokens
| Token | Use |
|---|---|
| `paper` | page ground |
| `surface` | cards, panels, forms |
| `bezel` | a raised step above surface: active nav pill, lit Day/Night half, footer wordmark |
| `glass` | inside a frame: screens, inputs, inset cells, icon tiles |
| `ink` / `body` / `muted` | headings / paragraphs / labels and metadata (`muted` is the lightest readable text allowed) |
| `rule` | every divider and card edge |
| `field` | edges of inputs; card edge on hover |
| `accent` (cyan) | the brand and every action: keys, links, focus, check marks, eyebrow dots, "People decide" |
| `glow` (violet) | far end of the brand gradient (`.text-gradient`) and the glows only; never text on its own |
| `computed` (magenta) | **what the AI computed** ("AI computes") and nothing else |
| `live` (green) | in use, live, sent |
| `caution` (amber) | pilot, beta, illustration, demo data, awaiting capture |
| `warning` (red) | errors and required marks |
| `on-accent` | text on an `accent` fill |

Role colours (`computed`, `live`, `caution`, `warning`) each have one job and always sit on a word ("In use", "Beta", "AI computes"); colour is never the only signal.

### Type
- Atkinson Hyperlegible Next for everything readable; `font-display` is the same face set bold and tight for headings and figures. `font-mono` (B612 Mono): codes, labels, status.
- Home h1: `text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.04]`, with `.text-gradient` on the key phrase only.
- Interior h1: `text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05]`
- Section h2: `text-3xl md:text-5xl` via `SectionHead.tsx` (Home), `text-3xl md:text-4xl` on product pages, `text-2xl md:text-3xl` in the left 4 columns of other interior pages.
- Lead: `text-xl md:text-2xl leading-snug text-body` (Home hero: `text-lg md:text-xl`).
- Eyebrows are allowed above page and section headings: `<p className="eyebrow">Our work</p>` (one or two words).

### Primitives (`@layer components` in `src/index.css`) and shared components
- `.key`: primary action (filled cyan pill). `.key-ghost`: secondary action (outlined pill). Don't create other button styles; `px-4 py-2.5` is the compact size.
- `.card` (rounded-2xl surface with a rule edge) and `.card-link` (hover lift) for every panel and clickable card.
- `.eyebrow`: section label with a cyan dot. `.annun`: mono caps label for data. `.tag text-live|text-caution|text-warning`: status pill with a dot.
- `.link`: inline text link. In-content action: `inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong` ending in `<Icon name="arrowRight" className="w-4 h-4" />`.
- Heroes: `Backdrop.tsx` first inside a `relative overflow-hidden` header.
- Projects: `SystemsDisplay.tsx` (Home showcase with tabs), `SystemParts.tsx` (`SystemFrame` app window, `Checkpoint`, `CaptureSlot`, `StatusTag`, `EdgeCode`, `WindowDots`), `ProductCard.tsx`, `ServiceCard.tsx`. Until a real capture arrives, a product shows a labelled illustration (`illustration: true`, SVGs in `public/projects/mock/`) or `CaptureSlot`; never an unlabelled mock-up. Captures carry an `EdgeCode` (`DEMO DATA` / `ILLUSTRATION`).
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline). `w-5 h-5`; inside an icon tile `inline-flex w-11 h-11 items-center justify-center rounded-xl border border-rule bg-glass`.
- Forms: reuse `inputClass` / `labelClass` from `ContactForm.tsx`. Long-form pages: `LegalPage.tsx`. Every interior page ends with `PageCTA.tsx`.

### Trust content
The site sells on proof, so never fake it: no client logos, testimonials, client names, figures or certifications that aren't approved and in `src/data/*` (see PRODUCT.md "Evidence on Hand"). Where a template would show a logo wall, show the sectors we build for.

### Layout
- Container `max-w-6xl mx-auto px-4` (nav and footer `max-w-7xl`). Sections `py-20 md:py-28 border-t border-rule` on Home, `py-16 md:py-20` on interior pages.
- Card grids `gap-4`. 12-column grid for split sections; grid columns that hold scrolling rows get `min-w-0`.
- Corners: `rounded-full` for keys, tags and tabs; `rounded-3xl` for the closing offer panel; `rounded-2xl` for cards; `rounded-xl` for frames, inputs and inset cells inside a card.

### Screens to match
- **Marketing**: `src/pages/Home.tsx` · **Portfolio**: `src/pages/Products.tsx` · **Case study**: `src/pages/ProductPage.tsx` · **Long-form**: `src/components/LegalPage.tsx`

### Accessibility (non-negotiable)
Global `:focus-visible` outline in `src/index.css`; don't remove outlines without a replacement. Respect `prefers-reduced-motion` (global; it also stops card lifts). Images need real `alt`, `width` and `height`. AA contrast in **both** themes; `muted` on `paper` is the lightest text allowed. Decorative layers (glow, grid, footer wordmark) are `aria-hidden`.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, in **both** Day and Night, against the matching screen above, and look at the whole page.
