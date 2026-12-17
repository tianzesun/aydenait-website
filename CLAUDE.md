# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy, with typographic apostrophes and quotes (’ “ ”), never straight ones; `tests/site.test.tsx` fails if a straight one reaches a page.

## UI rules

Read this before any UI change. The visual system is **Stage** (full rationale and tokens: `DESIGN.md`): the category standard for a premium AI product company, at the craft level of Linear, Vercel and Anthropic. A dark stage shows the products; editorial calm carries the reading; one system takes new products from data alone. The products are a **collection**: each has its own collection hue (from its position in `src/data/projects.ts`), its own monogram mark and its own page. Products are **not numbered**: no "No. 05", no big numerals, no "05 / 07" counts. Match existing screens; reuse the primitives below before inventing new ones.

### Products are for sale, not on a status board
Never label a product with a release status ("In use", "Pilot", "Beta", "In use at …"). The data has no stage field; don't add one back. Company-level claims in prose are separate and must stay approved. Never say a product is "in use", "in daily use" or used by any institution: none has approved real-world use to cite.

### Look
Every page opens on the **night stage** (near-neutral black and a soft overhead light; Home adds the live signal field) whatever the theme; the reading below follows the theme; the closing offer and the footer return to the night stage. Night theme is the signature, Day is the same system on white paper, and both are first-class: every change must work in both. Hairline rules and rows carry most content; panels (`.card`, 16px corners) are used sparingly. Pill keys and tags. Generous whitespace. No drop shadows, no gradient text, no purple-blue glow: the only violet is inside the logo. Atmospheric light (`.light-wash`, `SignalField`, `.hue-glow`) appears only on the night stage, never behind reading text. Avoid template tells: no dot grids outside Home's live field, no giant footer wordmark, no stock icons beside sector names.

### Themes and lighting
Colours are CSS variables in `src/index.css` (Day on `:root`, Night on `[data-theme="dark"]` and `prefers-color-scheme`), exposed as Tailwind tokens in `tailwind.config.js`. A section pins its own lighting with `.scheme-night` (heroes, the featured product, the closing offer, the footer, the navbar at the top of a page) or `.scheme-day` (light whatever the theme); `.scheme-inverse` is the band set against the page, light in Night and the night stage in Day (Home's principle, a product page's "Where people decide"); everything inside reads the pinned tokens. `public/theme-init.js` sets `data-theme` before paint; `ThemeSwitch.tsx` saves the choice. Never hard-code a colour or use raw Tailwind palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.

### Colour tokens
| Token | Use |
|---|---|
| `paper` | page ground |
| `surface` | panels, forms, the selected row |
| `bezel` | a raised step: the theme toggle's thumb, hover fills, phone frames |
| `glass` | inside a frame: screens, inputs |
| `ink` / `body` / `muted` | headings and the primary key's fill / paragraphs / labels and metadata (`muted` is the lightest readable text allowed) |
| `rule` | every divider and panel edge |
| `field` | edges of inputs; panel edge on hover |
| `accent` (cyan) | the brand: links, focus, check marks, "People decide", the hero's signals |
| `glow` (violet) | inside the logo's gradient only |
| `computed` (magenta) | **what the AI computed** ("AI computes") and nothing else |
| `live` (green) | live, sent |
| `caution` (amber) | illustration, demo data, "Screens coming soon" |
| `warning` (red) | errors and required marks |
| `on-accent` | text on an `accent` fill |
| `hue` | the current product's collection hue (`--c-hue-1`…`10`, set with `hueStyle(index)` / `hueFor(project)` from `src/lib/systems.ts`): marks, glows, highlight dots, hover edges. **Never text.** |

Role colours (`computed`, `live`, `caution`, `warning`) each have one job and always sit on a word ("Illustration", "Sent", "AI computes"); colour is never the only signal.

### Type
- Mona Sans (variable) for everything readable; `font-display` is the same face set semibold and tight. Geist Mono (`font-mono`) only for codes and figures, in sentence case. No uppercase tracked labels anywhere: `.annun` and `.tag` are sentence-case Mona Sans.
- Scale classes in `src/index.css`: `.h-hero` (Home h1, centred, the second clause in `text-body`), `.h-page` (interior h1, via `PageHero`; product pages add `lg:text-7xl`), `.h-section` (big h2), `.h-sub` (h2 in the left four columns of a split section, h3), `.lead`.
- **No eyebrows or kickers above headings**, no section numbers (01/02/03) unless the sequence is information (process stages, approach steps, screen codes).

### Primitives (`@layer components` in `src/index.css`) and shared components
- `.key`: primary action (solid ink pill). `.key-ghost`: secondary (outlined pill). Don't create other button styles; `px-4 py-2.5` is the compact size. `.action`: in-content accent link ending in `<Icon name="arrowRight" className="w-4 h-4" />`. `.link`: inline text link. Arrows are always `Icon`s, never unicode glyphs.
- `.card` (+ `.card-link`, `.spotlight` for a pointer-following light) for the few panels; rows (`border-t border-rule` list, `border-b` items) for lists. `.annun`: small sentence-case label ("AI computes", a sector). `.tag text-live|text-caution|text-warning`: pill with a dot ("Illustration", "Sent"), never a product status.
- Layout helpers: `.container-x` (max-w-6xl, px-4 sm:px-6; nav and footer use the same width), `.section` (py-24 md:py-32), `.section-tight` (py-16 md:py-24).
- Motion: `data-reveal` on blocks below the fold (scroll reveal, `--reveal-delay` to stagger; `PageMotion.tsx`); `.trace` lines draw in with their revealed parent; `.stage-tilt` flattens a stage as it scrolls in; `animate-stage-in`, `animate-fade-in`, `animate-pop-in`. Content is visible by default; reduced motion and automated browsers skip it.
- Heroes: Home builds its own (`SignalField` + `HeroStage`); every interior page uses `PageHero.tsx` (night stage, under the navbar); product pages build theirs in `ProductPage.tsx`. Every interior page ends with `PageCTA.tsx`.
- Products: `ProductMark.tsx` (the product's own app icon from `logo`, else a drawn symbol from `glyph` in `ProductGlyph.tsx` on a tile in its hue, else a two-letter monogram until it gets one), `ProductCover.tsx` (the 16:10 cover: capture, labelled illustration, or until screens arrive a labelled diagram of how the product works, drawn from its `approach` and `checkpoint`), `ProductExplorer.tsx` (the collection: list by sector with live preview from 1024px, snap-scrolling cards below; `filterable` adds sector filters), `ProductStage.tsx` (`HeroStage` from the capture marked `proof`, `FeaturedProduct` for the product marked `featured`, `Phone`), `ScreenGallery.tsx` (`ScreenGallery` and the `<dialog>` `Lightbox`), `SystemParts.tsx` (`Checkpoint`, `EdgeCode`, `WindowDots`). Until a real capture arrives, a product shows a labelled illustration (`illustration: true`, SVGs in `public/projects/mock/`) or the labelled diagram ("Illustration", "Screens coming soon"); never an unlabelled or invented screen. Captures carry an `EdgeCode` (`SCREEN 01 · DEMO DATA` / `ILLUSTRATION`) and a short `caption`.
- New product: add it to the end of `projects` (its hue; the navbar menu, footer, explorer and Products page pick it up) with a short `descriptor` for its search title unless the name says what it is, add `/products/<slug>` to `public/sitemap.xml`, and run `node scripts/og-images.mjs` for its share image. Product-page sections (`challenge`, `approach`, `humanReview`, `checkpoint`, `results`, `quote`) are optional and hidden when absent: leave them out rather than write unapproved copy. One product at a time carries `featured: true`; one capture carries `proof: true`.
- Brand: the company is **AydenAIT Solutions** (plural). `Wordmark.tsx` is the lock-up: its first letter is the logo's own A (the two strokes and the checkpoint dot, no tile) in the accent-to-glow gradient, at the capital height on the baseline, then "ydenAIT", with "Solutions" in mono beneath. The tile (`public/logo.svg`) is the icon: favicon, touch icon, phones' navbar. Never put the tile beside the full word "AydenAIT". Share images use the same lock-up (`scripts/og-images.mjs`).
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline), `w-5 h-5` (or `w-4 h-4` in keys and links).
- Forms: reuse `inputClass` / `labelClass` from `components/formStyles.ts` (`ContactForm.tsx`, `ApplicationForm.tsx`). Long-form pages: `LegalPage.tsx`.

### Trust content
The site sells on proof, so never fake it: no client logos, testimonials, client names, figures or certifications that aren't approved and in `src/data/*` (see PRODUCT.md "Evidence on Hand"). Where a template would show a logo wall, show the sectors we build for.

### Layout
- Split sections: 12-column grid, heading in the left four columns, content in the right eight; grid columns that hold scrolling rows get `min-w-0`.
- Corners: `rounded-full` for keys, tags and filters; `rounded-3xl` for the closing offer panel; `rounded-2xl` for panels; `rounded-xl` for frames, inputs and covers inside a panel.
- Vary the rhythm: night stage, reading section, light band, rows, one wide panel. Don't stack sections that look identical.

### Screens to match
- **Marketing**: `src/pages/Home.tsx` · **Collection**: `src/pages/Products.tsx` · **Product page**: `src/pages/ProductPage.tsx` · **Interior**: `src/pages/Services.tsx`, `src/pages/About.tsx` · **Long-form**: `src/components/LegalPage.tsx`

### Accessibility (non-negotiable)
Global `:focus-visible` outline in `src/index.css`; don't remove outlines without a replacement. Respect `prefers-reduced-motion` (global; it also stops reveals, lifts, the stage tilt and the hero field). No autoplay. Images need real `alt`, `width` and `height`. AA contrast in **both** themes; `muted` on `paper` is the lightest text allowed. Decorative layers (canvas field, light, product marks) are `aria-hidden`.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, in **both** Day and Night, against the matching screen above, and look at the whole page.
