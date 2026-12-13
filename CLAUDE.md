# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy.

## UI rules

Read this before any UI change. The visual system is **Showcase** (full rationale and tokens: `DESIGN.md`): a modern AI-studio look whose job is to show the products we've built as proof and earn a cautious client's trust. The products are presented as a **collection**: each has its own collection hue (from its position in `src/data/projects.ts`) and its own page. Products are **not numbered**: no "No. 05", no big numerals, no "05 / 07" counts. Match existing screens; reuse the primitives below before inventing new ones.

### Products are for sale, not on a status board
Never label a product with a release status ("In use", "Pilot", "Beta", "In use at …"). The data has no stage field; don't add one back. Company-level claims in prose are separate and must stay approved. Never say a product is "in use", "in daily use" or used by any institution: none has approved real-world use to cite.

### Look
Night is the signature: near-black ground, slate cards, a soft cyan-to-violet glow and a faint grid behind heroes. Day is the same system on cool white paper. Both are first-class: every change must work in both. Rounded cards (16px), pill buttons and tags, one-pixel borders, generous whitespace. Glow and grid appear only behind heroes and the closing offer (`Backdrop.tsx`, `.cta-glow`), never behind reading text. No drop shadows.

### Themes
Colours are CSS variables in `src/index.css` (light on `:root`, dark on `[data-theme="dark"]` and `prefers-color-scheme`), exposed as Tailwind tokens in `tailwind.config.js`. `public/theme-init.js` sets `data-theme` before paint; `ThemeSwitch.tsx` (a sun/moon toggle) saves the choice. Never hard-code a colour or use raw Tailwind palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.

### Colour tokens
| Token | Use |
|---|---|
| `paper` | page ground |
| `surface` | cards, panels, forms |
| `bezel` | a raised step above surface: the theme toggle's thumb, footer wordmark |
| `glass` | inside a frame: screens, inputs, inset cells, icon tiles |
| `ink` / `body` / `muted` | headings / paragraphs / labels and metadata (`muted` is the lightest readable text allowed) |
| `rule` | every divider and card edge |
| `field` | edges of inputs; card edge on hover |
| `accent` (cyan) | the brand and every action: keys, links, focus, check marks, eyebrow dots, "People decide" |
| `glow` (violet) | far end of the brand gradient (`.text-gradient`) and the glows only; never text on its own |
| `computed` (magenta) | **what the AI computed** ("AI computes") and nothing else |
| `live` (green) | live, sent |
| `caution` (amber) | illustration, demo data, a screen "coming soon" |
| `warning` (red) | errors and required marks |
| `on-accent` | text on an `accent` fill |
| `hue` | the current product's collection hue (`--c-hue-1`…`10`, set with `hueStyle(index)` from `src/lib/systems.ts`): glows, the current carousel dot, highlight dots, hover edges. **Never text.** |

Role colours (`computed`, `live`, `caution`, `warning`) each have one job and always sit on a word ("Illustration", "Sent", "AI computes"); colour is never the only signal.

### Type
- Atkinson Hyperlegible Next for everything readable; `font-display` is the same face set bold and tight for headings and figures. `font-mono` (B612 Mono): codes, labels, status.
- Home h1: `text-5xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-[1.04]`, with `.text-gradient` on the key phrase only.
- Interior h1: `text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05]` (product pages go to `lg:text-7xl`).
- Section h2: `text-3xl md:text-5xl` via `SectionHead.tsx` (Home), `text-3xl md:text-4xl` on product pages, `text-2xl md:text-3xl` in the left 4 columns of other interior pages.
- Lead: `text-xl md:text-2xl leading-snug text-body` (Home hero: `text-lg md:text-xl`).
- Eyebrows are allowed above page and section headings: `<p className="eyebrow">Our work</p>` (one or two words).

### Primitives (`@layer components` in `src/index.css`) and shared components
- `.key`: primary action (filled cyan pill). `.key-ghost`: secondary action (outlined pill). Don't create other button styles; `px-4 py-2.5` is the compact size.
- `.card` (rounded-2xl surface with a rule edge) and `.card-link` (hover lift) for every panel and clickable card.
- `.eyebrow`: section label with a cyan dot. `.annun`: mono caps label for data. `.tag text-live|text-caution|text-warning`: pill with a dot ("Illustration", "Sent"), never a product status.
- `.hue-glow`: the product's own glow behind a slide, card or product hero (inside a `hueStyle` wrapper).
- `.link`: inline text link. In-content action: `inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong` ending in `<Icon name="arrowRight" className="w-4 h-4" />`.
- Heroes: `Backdrop.tsx` first inside a `relative overflow-hidden` header.
- Products: `ProductCarousel.tsx` (the collection one product at a time: arrows beside the slide (under it on phones), the collection by name under it, swipe, no autoplay; Home and Products), `ProductCard.tsx` (collection card, Products catalogue), `ScreenGallery.tsx` (`ScreenGallery` and the `<dialog>` `Lightbox`, product pages), `SystemParts.tsx` (`SystemFrame` app window for service pages, `Checkpoint`, `CaptureSlot`, `EdgeCode`, `WindowDots`), `ServiceCard.tsx`. Until a real capture arrives, a product shows a labelled illustration (`illustration: true`, SVGs in `public/projects/mock/`) or `CaptureSlot` ("Coming soon"); never an unlabelled or invented screen. Captures carry an `EdgeCode` (`SCREEN 01 · DEMO DATA` / `ILLUSTRATION`) and a short `caption`.
- New product: add it to the end of `projects` (its hue), add `/products/<slug>` to `public/sitemap.xml`, and run `scripts/og-images.mjs` for its share image. Product-page sections (`challenge`, `approach`, `humanReview`, `checkpoint`, `results`, `quote`) are optional and hidden when absent: leave them out rather than write unapproved copy.
- Brand: the company is **AydenAIT Solutions** (plural). `Wordmark.tsx` is the lock-up: its first letter is the logo's own A (the two strokes and the checkpoint dot, no tile) in the accent-to-glow gradient, at the capital height on the baseline, then "ydenAIT", with "Solutions" in mono beneath. The tile (`public/logo.svg`) is the icon: favicon, touch icon, phones' navbar. Never put the tile beside the full word "AydenAIT". Share images use the same lock-up (`scripts/og-images.mjs`).
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline). `w-5 h-5`; inside an icon tile `inline-flex w-11 h-11 items-center justify-center rounded-xl border border-rule bg-glass`.
- Forms: reuse `inputClass` / `labelClass` from `ContactForm.tsx`. Long-form pages: `LegalPage.tsx`. Every interior page ends with `PageCTA.tsx`.

### Trust content
The site sells on proof, so never fake it: no client logos, testimonials, client names, figures or certifications that aren't approved and in `src/data/*` (see PRODUCT.md "Evidence on Hand"). Where a template would show a logo wall, show the sectors we build for.

### Layout
- Container `max-w-6xl mx-auto px-4` (nav and footer `max-w-7xl`). Sections `py-20 md:py-28 border-t border-rule` on Home, `py-16 md:py-20` on interior pages.
- Card grids `gap-4`. 12-column grid for split sections; grid columns that hold scrolling rows get `min-w-0`.
- Corners: `rounded-full` for keys, tags and tabs; `rounded-3xl` for the closing offer panel; `rounded-2xl` for cards; `rounded-xl` for frames, inputs and inset cells inside a card.

### Screens to match
- **Marketing**: `src/pages/Home.tsx` · **Collection**: `src/pages/Products.tsx` · **Product page**: `src/pages/ProductPage.tsx` · **Long-form**: `src/components/LegalPage.tsx`

### Accessibility (non-negotiable)
Global `:focus-visible` outline in `src/index.css`; don't remove outlines without a replacement. Respect `prefers-reduced-motion` (global; it also stops card lifts and slide motion). No autoplay on the carousel. Images need real `alt`, `width` and `height`. AA contrast in **both** themes; `muted` on `paper` is the lightest text allowed. Decorative layers (glow, grid, footer wordmark) are `aria-hidden`.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, in **both** Day and Night, against the matching screen above, and look at the whole page.
