# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy.

## UI rules

Read this before any UI change. The visual system is **Series** (full rationale and tokens: `DESIGN.md`): the products are a collected series, like a mid-century paperback series. One strict cover grid, a colour per product, and on each cover an abstract artwork drawn from how that product works. The site is a product portfolio: the covers lead (Home opens on the shelf of every cover), and one system takes new products from data alone. Each product has its own collection ink (from its position in `src/data/projects.ts`), its own cover artwork and its own page. Products are **not numbered**: no "No. 05", no big numerals, no "05 / 07" counts. Match existing screens; reuse the primitives below before inventing new ones.

### Products are for sale, not on a status board
Never label a product with a release status ("In use", "Pilot", "Beta", "In use at …"). The data has no stage field; don't add one back. Company-level claims in prose are separate and must stay approved. Never say a product is "in use", "in daily use" or used by any institution: none has approved real-world use to cite.

### Look
Covers are printed objects: their own light stock (`stock`) in both themes, set on the page's paper (Day) or a charcoal shelf (Night). Day is the primary lighting and Night is first-class; every change must work in both. Hairline rules carry most content, with a heavy 3px ink rule closing a title block; panels (`.card`) are used sparingly. Square corners (2–4px) on keys, covers, panels and filters; no pills. No drop shadows, no glows, no gradient text, no atmospheric light, no glass: colour comes from the covers' solid ink fields. The only violet is inside the logo. Avoid template tells: no dot grids, no giant footer wordmark, no stock icons beside sector names.

### Themes and lighting
Colours are CSS variables in `src/index.css` (Day on `:root`, Night on `[data-theme="dark"]` and `prefers-color-scheme`), exposed as Tailwind tokens in `tailwind.config.js`. `.scheme-night` pins the charcoal of the back of the series (the closing offer, Home's lead capture, the footer); `.scheme-day` pins Day. `public/theme-init.js` sets `data-theme` before paint; `ThemeSwitch.tsx` saves the choice. Never hard-code a colour or use raw Tailwind palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.

### Colour tokens
| Token | Use |
|---|---|
| `paper` | page ground |
| `surface` | panels, forms |
| `bezel` | a raised step: the theme toggle's thumb, hover fills, phone frames |
| `glass` | inside a frame: screens, inputs |
| `ink` / `body` / `muted` | headings and the primary key's fill / paragraphs / labels and metadata (`muted` is the lightest readable text allowed) |
| `rule` | every divider and panel edge |
| `field` | edges of inputs; panel edge on hover |
| `stock` / `stock-ink` / `stock-muted` | a cover's own paper and the ink printed on it, the same in both themes |
| `accent` (cyan) | links, focus, check marks, "People decide" |
| `glow` (violet) | inside the logo's gradient only |
| `computed` (magenta) | **what the AI computed** ("AI computes") and nothing else |
| `live` (green) | live, sent |
| `caution` (amber) | illustration, demo data, "Screens coming soon" |
| `warning` (red) | errors and required marks |
| `on-accent` | text on an `accent` fill |
| `hue` | the current product's collection ink (`--c-hue-1`…`10`, set with `hueStyle(index)` / `hueFor(project)` from `src/lib/systems.ts`): cover fields, mark swatches, highlight squares. **Never text.** |

Role colours (`computed`, `live`, `caution`, `warning`) each have one job and always sit on a word ("Illustration", "Sent", "AI computes"); colour is never the only signal.

### Type
- Mona Sans (variable weight and width, `wdth.css`) for everything readable. `font-display` is the same face at expanded width (118%), bold to extra-bold and tight: the covers' title voice, used for every heading. Geist Mono (`font-mono`) only for codes and figures, in sentence case. No uppercase tracked labels anywhere: `.annun` and `.tag` are sentence-case Mona Sans.
- Scale classes in `src/index.css`: `.h-hero` (Home h1, the second clause in `text-body`), `.h-page` (interior h1, via `PageHero`, and the product page's h1), `.h-section`, `.h-sub`, `.lead`. Cover type (`.cover-series`, `.cover-title`, `.cover-summary`) sizes itself from the cover's width.
- **No eyebrows or kickers above headings**, no section numbers (01/02/03) unless the sequence is information (process stages, approach steps, screen codes).

### Primitives (`@layer components` in `src/index.css`) and shared components
- `.key`: primary action (solid ink block, square corners). `.key-ghost`: secondary (outlined block). Don't create other button styles; `px-4 py-2.5` is the compact size. `.action`: in-content underlined link ending in `<Icon name="arrowRight" className="w-4 h-4" />`. `.link`: inline text link. Arrows are always `Icon`s, never unicode glyphs.
- `.card` (+ `.card-link`) for the few panels; rows (`border-t border-rule` list, `border-b` items) for lists. `.annun`: small sentence-case label ("AI computes", a sector). `.tag text-live|text-caution|text-warning`: label with a square dot ("Illustration", "Sent"), never a product status.
- Layout helpers: `.container-x` (max-w-6xl, the reading column), `.container-wide` (88rem: the shelf, the product jacket and plate, nav and footer), `.section` (py-24 md:py-32), `.section-tight` (py-16 md:py-24).
- Motion: covers rise onto the shelf once on first load (`.shelve`, `--shelve-delay`); hovering or focusing a cover lifts it and shows "View product". `data-reveal` on blocks below the fold (scroll reveal, `--reveal-delay` to stagger; `PageMotion.tsx`); `.trace` lines draw in with their revealed parent; `animate-fade-in`, `animate-pop-in`. Nothing else moves on its own. Content is visible by default; reduced motion and automated browsers skip it.
- Products: `Cover.tsx` (the cover: series band, the product's ink field with its artwork, title band; `decorative` where the page already names the product), `CoverArt.tsx` (one abstract composition per `glyph`, drawn in stock and ink over the field; a product without a glyph gets its monogram set large), `Shelf.tsx` (`Shelf`: Home's row of every cover, featured first; `SeriesGrid`: the Products page grid with sector filters), `ProductMark.tsx` (the product's app icon from `logo`, else its `glyph` in stock on a swatch of its ink, else its monogram), `ProductCover.tsx` (the 16:10 screen in a window frame: capture, labelled illustration, or until screens arrive a labelled diagram of how the product works), `ProductStage.tsx` (`HeroStage` phone stage from the capture marked `proof`, `FeaturedProduct`, `Phone`), `ScreenGallery.tsx`, `SystemParts.tsx`. Until a real capture arrives, a product shows a labelled illustration or the labelled diagram; never an unlabelled or invented screen. Captures carry an `EdgeCode` and a short `caption`.
- Heroes: Home opens on the headline beside the lead, then the shelf (on phones the shelf comes before the lead). Interior pages use `PageHero.tsx` (a title page closed by a heavy rule). Product pages open on the jacket in `ProductPage.tsx`: the cover beside the flap (name, summary, keys, facts), then the main screen as a plate. Every interior page ends with `PageCTA.tsx`.
- New product: add it to the end of `projects` (its ink, cover, navbar menu, footer, shelf and grid pick it up); give it a `glyph` and add its composition to `CoverArt.tsx` and its symbol to `ProductGlyph.tsx` when it has one; add `/products/<slug>` to `public/sitemap.xml`, and run `node scripts/og-images.mjs` for its share image. Product-page sections (`challenge`, `approach`, `humanReview`, `checkpoint`, `results`, `quote`) are optional and hidden when absent: leave them out rather than write unapproved copy. One product at a time carries `featured: true` (first on the shelf); one capture carries `proof: true`.
- Brand: the company is **AydenAIT Solutions** (plural). `Wordmark.tsx` is the lock-up: its first letter is the logo's own A (the two strokes and the checkpoint dot, no tile) in the accent-to-glow gradient, at the capital height on the baseline, then "ydenAIT", with "Solutions" in mono beneath. The tile (`public/logo.svg`) is the icon: favicon, touch icon, phones' navbar. Never put the tile beside the full word "AydenAIT". Share images use the same lock-up (`scripts/og-images.mjs`).
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline), `w-5 h-5` (or `w-4 h-4` in keys and links).
- Forms: reuse `inputClass` / `labelClass` from `ContactForm.tsx`. Long-form pages: `LegalPage.tsx`.

### Trust content
The site sells on proof, so never fake it: no client logos, testimonials, client names, figures or certifications that aren't approved and in `src/data/*` (see PRODUCT.md "Evidence on Hand"). Where a template would show a logo wall, show the sectors we build for.

### Layout
- Split sections: 12-column grid, heading in the left four columns, content in the right eight; grid columns that hold scrolling rows get `min-w-0`.
- Corners: 2px for keys, filters, tags and covers; 3px for panels, frames and inputs; 4px for the closing offer. Phone frames keep their device radius.
- Vary the rhythm: shelf, reading section, light band, rows, one charcoal close. Don't stack sections that look identical.

### Screens to match
- **Marketing**: `src/pages/Home.tsx` · **Collection**: `src/pages/Products.tsx` · **Product page**: `src/pages/ProductPage.tsx` · **Interior**: `src/pages/Services.tsx`, `src/pages/About.tsx` · **Long-form**: `src/components/LegalPage.tsx`

### Accessibility (non-negotiable)
Global `:focus-visible` outline in `src/index.css`; don't remove outlines without a replacement. Respect `prefers-reduced-motion` (global; it also stops reveals, lifts, the stage tilt and the hero field). No autoplay. Images need real `alt`, `width` and `height`. AA contrast in **both** themes; `muted` on `paper` is the lightest text allowed. Decorative layers (cover artwork, a product page's jacket cover, product marks) are `aria-hidden`.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, in **both** Day and Night, against the matching screen above, and look at the whole page.
