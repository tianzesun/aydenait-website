# AydenAIT website

Vite + React 19 + React Router 7 + Tailwind 3, prerendered to static HTML (`scripts/prerender.mjs`), deployed on Vercel.

- `npm run dev` · `npm run build` · `npm run lint` · `npm test`
- Content lives in `src/data/*.ts` (projects, solutions, FAQs, team). Pages read from it; don't hard-code product facts in page files.
- Canadian English in all copy.

## UI rules

Read this before any UI change. Match existing screens; don't invent new styles. If a change needs something not covered here, say so instead of improvising.

### Look
Light, editorial, quiet. Paper background, hairline rules, serif headings, almost no colour. No shadows, gradients, glows or decorative illustrations. Structure comes from borders and whitespace, not boxes inside boxes.

### Colour tokens (`tailwind.config.js`)
Use only these. Never raw Tailwind palette colours (`gray-*`, `blue-*`, `white` for surfaces) or hex in page files.

| Token | Use |
|---|---|
| `paper` | page and section background |
| `surface` | cards, forms, screenshot frames |
| `ink` | headings, primary button, footer |
| `body` | paragraph text |
| `muted` | secondary text, eyebrow labels, metadata |
| `rule` | every border and divider |
| `field` | form field borders only (inputs, textareas, search) |
| `accent` / `accent-strong` | links, focus, hover, small bullets and icons |
| `mark` / `mark-ink` | stage badges (pilot, beta) only |
| `footer-text` | text and links on the `ink` footer |

Exceptions already in use: green/red alert boxes in `ContactForm.tsx`, `text-white` on `ink` backgrounds.

### Type
- Headings: `font-display font-semibold text-ink` (Source Serif 4). Body: Inter (default).
- Page h1: `text-5xl md:text-6xl tracking-tight`
- Section h2: `text-3xl md:text-4xl` (marketing sections with an eyebrow). Detail and long pages (product, service, About, Careers) put the h2 itself in the left 4 columns at `text-2xl font-display`, with no eyebrow
- Sub-heading / card title: `text-lg font-semibold` (sans) or `text-2xl font-display` on detail pages
- Lead paragraph: `text-xl text-body leading-relaxed` (Home hero); interior page heroes (About, Services, Products, product pages, Careers) use the larger `text-2xl md:text-[1.7rem] leading-snug text-body`, a deliberate existing value; body: `text-body`; small: `text-sm`
- Eyebrow label above a heading: `text-sm font-medium text-muted` (or `text-accent` in a page hero)
- Large numbers: `font-display tabular-nums`

### Spacing and layout
- Container: `max-w-6xl mx-auto px-4` (navbar and footer use `max-w-7xl`).
- Sections: `py-20 bg-paper border-t border-rule`; page hero `pt-20 pb-16`.
- Section header pattern: 12-column grid, eyebrow in `lg:col-span-4`, heading + intro in `lg:col-span-8`. Content then sits in the right 8 columns (`lg:col-start-5 lg:col-span-8`).
- Gaps: `gap-6` between columns, `gap-4` between cards, `gap-8` for stat rows. Stick to Tailwind's default scale; don't add new arbitrary values (the few existing ones, like the hero's `leading-[1.05]`, are deliberate).
- Prose width: `max-w-2xl`.

### Radius
- `rounded-full`: buttons, badges, dots
- `rounded-xl`: cards, screenshot frames
- `rounded-2xl`: the large form panel (Home, Contact)
- `rounded-lg`: inputs, alerts, small menus

### Components and patterns
No component library. Plain Tailwind classes in JSX; copy the pattern from an existing screen rather than creating a new variant.
- Primary button: `px-6 py-3 rounded-full bg-ink text-white font-semibold hover:bg-accent transition-colors`
- Secondary action: bare text link, `font-semibold text-ink hover:text-accent`
- Inline link: `underline decoration-accent/40 underline-offset-4 hover:decoration-current text-accent hover:text-accent-strong`
- Card link: `group flex flex-col h-full rounded-xl p-6 bg-surface border border-rule hover:border-accent transition-colors`, ending in a "Learn more →" line pinned with `mt-auto`
- Arrows (`→`, `↗`) are wrapped in `<span aria-hidden="true">`
- Icons: only `src/components/Icon.tsx` (Heroicons v2 outline), `w-5 h-5 text-accent`. Add new paths there.
- Form fields: reuse `inputClass` / `labelClass` from `ContactForm.tsx`.
- Long-form pages (policies): use `LegalPage.tsx`.

### Screens to match
- **Marketing sections**: `src/pages/Home.tsx` (hero, section header grid, card grid, stats row)
- **Detail page**: `src/pages/ProductPage.tsx`
- **Long-form text**: `src/components/LegalPage.tsx` (used by Privacy, Terms, Security, Accessibility)

### Accessibility (non-negotiable)
Global `:focus-visible` outline is set in `src/index.css`; don't remove outlines without a ring replacement. Respect `prefers-reduced-motion` (already global). Images need real `alt`, `width` and `height`. Keep AA contrast: `muted` on `paper` is the lightest text allowed.

### Before calling a UI change done
Check it at phone width (~375px) and desktop, compare it against the matching screen above, and look at the whole page, not just the changed block.
