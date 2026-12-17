---
name: AydenAIT Solutions
description: Stage. A dark stage for a collection of AI products where people decide, with editorial calm for the reading.
colors:
  paper: "#FAFAFA"
  surface: "#FFFFFF"
  bezel: "#F1F2F4"
  glass: "#F4F5F7"
  ink: "#0A0B0D"
  body: "#3F434A"
  muted: "#60666F"
  rule: "#E2E4E8"
  field: "#868C95"
  accent: "#08687F"
  accent-strong: "#054B5C"
  glow: "#6352E6"
  computed: "#A1197F"
  live: "#11703F"
  caution: "#865500"
  warning: "#B3261E"
  on-accent: "#FFFFFF"
  night-paper: "#08090B"
  night-surface: "#0F1013"
  night-bezel: "#181A1E"
  night-glass: "#0B0C0F"
  night-ink: "#F3F4F6"
  night-body: "#AAAFB7"
  night-muted: "#838992"
  night-rule: "#222429"
  night-field: "#565C65"
  night-accent: "#4CD3EA"
  night-accent-strong: "#9BE9F6"
  night-glow: "#9682FF"
  night-computed: "#E86AD6"
  night-live: "#52D990"
  night-caution: "#F0B440"
  night-warning: "#FF6B5E"
  night-on-accent: "#04141A"
  hue-1: "#6366F1"
  hue-2: "#14B8A6"
  hue-3: "#8B5CF6"
  hue-4: "#F97316"
  hue-5: "#0EA5E9"
  hue-6: "#10B981"
  hue-7: "#F43F5E"
  hue-8: "#64748B"
  hue-9: "#84CC16"
  hue-10: "#C026D3"
typography:
  hero:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 600
    lineHeight: 1.01
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'ss01', 'ss02'"
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  grid-gap: "16px"
  section-tight: "64px"
  section-tight-md: "96px"
  section: "96px"
  section-md: "128px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-primary-compact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "10px 16px"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-ghost-hover:
    backgroundColor: "{colors.bezel}"
    textColor: "{colors.ink}"
  action-link:
    textColor: "{colors.accent}"
  action-link-hover:
    textColor: "{colors.accent-strong}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "28px"
  closing-offer:
    backgroundColor: "{colors.night-paper}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.3xl}"
    padding: "80px 48px"
  input:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  tag:
    textColor: "{colors.caution}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  annun:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  filter-chip:
    textColor: "{colors.body}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
  filter-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  product-mark:
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    size: "44px"
  navbar:
    backgroundColor: "{colors.paper}"
    height: "64px"
---

# Design System: AydenAIT Solutions

## Overview

**Creative North Star: "Stage"**

The category standard for a premium AI product company, played straight at the craft of Linear, Vercel and Anthropic. Every page opens on the night stage: a near-neutral black ground and a soft overhead light, and on Home a live canvas signal field behind a centred headline. The products stand on that stage as a collection, each with its own hue and mark (its app icon, or a drawn symbol of what it does). Below the stage the reading follows the visitor's theme and turns calm and editorial: large tight Mona Sans headings, hairline rules, rows instead of card walls, and generous air.

The system scales from one product to many. A product enters from `src/data/projects.ts` alone and arrives with a hue (its collection position), a mark, a cover, a place in the explorer, the navbar menu and the footer, and its own page. Nothing on a page is redesigned when the collection grows.

Night is the signature and Day is the same system on white paper; both are first-class. A section may pin its own lighting regardless of theme, so the stage is always night while a light band can be set into a night page. The world refuses the glowing purple-blue AI template, gradient text, the wall of equal cards, eyebrow kickers and drop shadows.

**Key Characteristics:**
- Night stage at the top and bottom of every page (hero, featured product, closing offer, footer), theme-following reading between.
- One cyan accent for links, focus, check marks and "People decide"; the primary key is an ink pill, not a cyan one.
- Each product carries a collection hue and a mark (app icon, drawn symbol, or monogram until it has one); hue never colours text.
- Mona Sans semibold and tight for display, the same face for text; Geist Mono only for data.
- Hairline rules and rows carry content; panels are used sparingly.
- Flat: depth comes from lighting (pinned schemes, light wash, hue glow), never shadows.

## Colors

A near-neutral greyscale with one cool accent, four single-job role colours, and ten product hues that live only in marks, glows and edges. Every token has a Day value and a Night value (`night-*`), defined as RGB triplets in `src/index.css` and exposed as Tailwind colours.

### Primary
- **Signal Cyan** (`accent` / `night-accent`): the brand and every inline action: `.link`, `.action`, focus outline, input caret and focus ring, check marks, "People decide", the hero signal field's lit points, text selection. Deepens to **Deep Signal** (`accent-strong`) on hover.

### Secondary
- **Logo Violet** (`glow` / `night-glow`): the far stop of the Wordmark's letter-A gradient and nothing else.

### Tertiary (role colours, one job each)
- **Computation Magenta** (`computed`): what the AI computed ("AI computes") and nothing else.
- **Sent Green** (`live`): live, sent.
- **Illustration Amber** (`caution`): illustration, demo data, "Screens coming soon".
- **Error Red** (`warning`): errors and required marks.

### Collection hues
- **hue-1 to hue-10**: one per product, assigned by position in `projects` (`hueStyle(index)` / `hueFor(project)` set `--hue`; the `hue` Tailwind colour and `.hue-glow` read it, falling back to accent). Mid-tones chosen to read on both grounds. Used for product marks, the product's glow, highlight dots, the spotlight tint and hover edges (`hover:border-hue/50`).

### Neutral
- **Stage Black / Paper White** (`paper`): page ground; the pinned night stage is `night-paper`.
- **Panel** (`surface`): panels, forms, the selected explorer row, the light band.
- **Raised Step** (`bezel`): theme-toggle thumb, hover fills, phone frames.
- **Inset** (`glass`): screens, inputs, the menu's side column.
- **Ink** (`ink`): headings and the primary key's fill.
- **Body** (`body`): paragraphs; also the quieter second clause of a two-tone heading.
- **Muted** (`muted`): labels and metadata; the lightest readable text allowed.
- **Hairline** (`rule`): every divider and panel edge.
- **Field Edge** (`field`): input edges (3:1) and panel edge on hover; schematic connector lines.
- **On Accent** (`on-accent`): text on an accent fill.

### Named Rules
**The One Job Rule.** Magenta means what the AI computed; green, amber and red each have one job. Role colours never decorate.

**The Printed State Rule.** A role colour always sits on a word ("AI computes", "Illustration", "Sent"); colour is never the only signal.

**The Logo Violet Rule.** The `glow` token appears only inside the Wordmark's gradient. No purple-blue glows, no gradient text. Collection hues are product identity, not brand violet, and are exempt.

**The Hue Is Not Text Rule.** A collection hue tints marks, glows, dots and edges; a word a visitor must read is never set in it.

**The Two Lightings Rule.** Every colour token has a Day and a Night value, and every change must work in both themes. Never hard-code a colour or use raw palette colours in page files.

**The Pinned Lighting Rule.** A section that must look the same in both themes pins it: `.scheme-night` (heroes via `PageHero`, the featured product, the closing offer, the footer, the navbar at the top of a page and its products menu) or `.scheme-day` (a light section whatever the theme). `.scheme-inverse` is the band set against the page: a light band in Night, the night stage in Day (Home's working principle, a product page's "Where people decide"). Everything inside reads the pinned tokens and inherits its text colour.

## Typography

**Display Font:** Mona Sans Variable (with ui-sans-serif, system-ui)
**Body Font:** Mona Sans Variable, stylistic sets ss01 and ss02
**Label/Mono Font:** Geist Mono Variable (with ui-monospace)

**Character:** One grotesque, set semibold with tight negative tracking for display and plain for reading, so headings feel engineered and the text stays quiet. Geist Mono is the voice of data, not a costume.

### Hierarchy
- **Hero** (600, 2.6rem rising to 5.25rem at lg, line-height 1.04 to 1.01, -0.035em): Home h1 only, centred; the second clause drops to `body`.
- **Display** (600, 2.25rem to 3.75rem, 1.06, -0.03em): interior h1 via `PageHero`; product pages step to 4.5rem at lg.
- **Headline** (600, 1.875rem to 3rem, 1.1 to 1.05, -0.03em): section h2 (`SectionHead`, the closing offer, big statements).
- **Title** (600, 1.5rem to 1.875rem, 1.15, -0.025em): h2 in the left four columns of a split section, and h3.
- **Lead** (400, 1.125rem to 1.25rem, 1.625, `body`): the paragraph under a heading; `PageHero` sets its lead larger (1.25rem to 1.5rem, snug).
- **Body** (400, 1rem, 1.5): reading text, about 65ch; `text-wrap: pretty` on paragraphs, `balance` on headings.
- **Label** (Mona Sans 12px semibold, sentence case, `muted`): `.annun` labels ("AI computes", a sector) and `.tag` pills. No uppercase tracked labels. Geist Mono stays for codes and edge codes (`Screen 03 · Phone · Demo data`), sentence case. Figures in display and mono are tabular.

### Named Rules
**The Mono Is Data Rule.** Geist Mono appears only on codes, captions, figures and labels on data (screen codes, readouts, "AI computes", counts). Never on headings, navigation or prose.

**The No Kicker Rule.** No eyebrows or kickers above headings, and no section numbers unless the sequence is information (process stages, approach steps, screen codes).

**The Two-Tone Heading.** A long heading may carry a quieter second clause in `body` or `muted`, never in a colour or a gradient.

## Layout

One container (`.container-x`: 1152px max, 16px gutter, 24px from 640px) shared by the navbar, content and footer. Sections breathe: `.section` is 96px, 128px from 768px; `.section-tight` is 64px, 96px from 768px. Split sections use a 12-column grid with the heading in the left four (or seven, with an intro in the remaining five, bottom-aligned, in `SectionHead`) and content in the right eight; columns holding scrolling rows take `min-w-0`. Card grids use a 16px gap.

Vary the rhythm down a page: night stage, a reading section, an inverse band (`.scheme-inverse` on `surface` with rules top and bottom: light in Night, night in Day), rows, one wide panel, then the closing offer and footer back on the night stage. Never stack two sections that look identical.

Responsive: the explorer becomes a sideways snap-scrolling row of cards below 1024px; the hero's three-phone stage collapses to the centre phone below 640px with the callouts stacked beneath; the product schematic shows two steps when narrower than 560px and up to four from 900px (container queries). Long strings wrap (`overflow-wrap: anywhere` on body) so nothing pushes the page sideways at 375px.

## Elevation & Depth

Flat. There are no box shadows anywhere. Depth is lighting: the pinned night stage against the theme's reading ground, a soft overhead `.light-wash` (ink and a trace of accent, strength `--light-a`: 0.1 Day, 0.16 Night), a product's `.hue-glow`, a fading `.edge-light` hairline along the top or bottom of a lit panel, and a pointer-following `.spotlight` tint on a few panels. Panels separate from the ground by a one-pixel `rule` edge and a tonal step (`paper` to `surface` to `bezel`). The lightbox backdrop is a 90% near-black with an 8px blur, in both themes.

### Named Rules
**The No Shadow Rule.** No drop shadows. A panel earns depth from its edge and its tone; a hover brightens the edge (`field` or the product's hue) and may lift the panel 2px.

**The Stage Only Rule.** Atmospheric light (light wash, signal field, hue glow) appears only on the night stage and on product covers and marks, never behind reading text. Every decorative layer is `aria-hidden` and `pointer-events: none`, and none of them print.

## Shapes

Pills for anything you press or that labels a state (keys, tags, filters, the theme switch: 9999px). Panels are gently rounded (16px); the closing offer panel is softer (24px); frames, inputs, covers, callouts and menu rows inside a panel step down to 12px. Product marks scale their corners with their size (8px, 12px, 16px, 28px). Every edge is a single hairline. Covers are 16:10. The hero's product stage fades out at the bottom through a mask rather than ending on a hard edge.

## Components

### Named Rules
**The Real Proof Rule.** Every product fact, figure, capture and claim comes from `src/data/*` and is approved. A screen without a real capture shows a labelled illustration or "Screens coming soon", never an invented one; a logo wall becomes the sectors.

**The Data Alone Rule.** A new product is one entry at the end of `projects`. Its hue, mark, cover, explorer row, menu and footer links and page all derive from that entry; optional page sections stay hidden when absent.

**The Collection Not Countdown Rule.** Products are never numbered and never carry a release status.

### Buttons
- **Shape:** full pill (9999px), semibold 14px, icon gap 8px.
- **Primary key:** ink fill with paper text (black on Day, white on Night), 12px by 20px; hover softens to 85% ink, press scales to 0.98. One per group; the default label is "Book a free consultation".
- **Ghost key:** hairline `rule` edge on 40% paper, ink text; hover brightens the edge to `field` and fills with 60% bezel.
- **Compact:** 10px by 16px (navbar).
- **Action link:** accent semibold 14px ending in a 16px arrow icon; hover to accent-strong. **Inline link:** accent with a 40% accent underline offset 4px.
- No other button styles exist.

### Chips
- **Tag:** 12px semibold sentence-case pill, 1px border at 35% of its own colour over an 8% tint, with a 6px dot. Role colour only, always on a word ("Illustration", "Sent"); never a product status.
- **Sector filter:** pill with a hairline edge and a mono count; selected fills with ink and paper text (`aria-pressed`).
- **Readout:** a row of mono facts under a call to action ("30 min", "No commitment", "NDA available").

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** `surface` with a `rule` edge.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Hover:** a linked panel brightens its edge to `field` (or the product's hue) and lifts 2px; a few carry the pointer spotlight.
- **Internal Padding:** 24px to 36px.
- Used sparingly. Lists are rows: a `rule` top edge on the list, a `rule` bottom edge on each item, check-mark icons in accent.

### Inputs / Fields
- **Style:** `glass` fill, `field` edge (hover `muted`), 12px corners, 12px by 16px, ink text, accent caret.
- **Focus:** edge turns accent with a 4px accent ring at 20%.
- **Error / required:** `warning` asterisk on the label, with words. Labels are semibold 14px ink above the field.

### Navigation
- 64px sticky bar on the container width. At the top of a page it is transparent and pinned to night lighting over the stage; once scrolled it takes the theme on an 80% paper ground with a backdrop blur and a `rule` bottom edge.
- Products open a night-pinned mega menu: products grouped by sector under mono labels, each row with its mark, name and summary, and a `glass` side column with "Explore all products".
- Right side: theme switch (sun/moon pill) and a compact primary key. On phones the logo tile stands in for the wordmark.

### Product Mark (signature)
In order of preference: the product's own app icon (`logo`, e.g. Hey Markham's); a drawn symbol of what it does (`glyph`, `ProductGlyph.tsx`: 24px grid, 1.6px rounded ink strokes, one detail in the product's hue) on a tile tinted in its hue (10% fill, 35% edge); or, for a new product with neither yet, a two-letter monogram on that tile (derived from the title unless `mark` overrides it). Sizes 32/44/64/96px. Decorative: the product name is always beside it.

### Product Cover (signature)
The product's 16:10 face: the real capture, a labelled illustration, or a labelled diagram built from the product's own steps (its first approach steps, then AI computes and People decide), with the amber "Illustration" tag, "Screens coming soon" and a hue glow. Captures carry an edge code (`Screen 01 · Demo data`) and a short caption. Never an unlabelled or invented screen.

### Product Explorer (signature interaction)
The collection explored. From 1024px, products listed by sector as tabs on the left (hover, click or arrow keys select) with a large live preview in the selected product's hue on the right; below 1024px, snap-scrolling cards. `filterable` adds sector filter chips. Works from the data alone.

### Product Stage
The hero's three phones (the `proof` capture in the centre, its neighbours tilted 5 degrees either side), rising in on load and flattening from a 16-degree tilt as it scrolls into view, with "AI computes" (magenta) and "People decide" (cyan) callouts joined by hairlines. `FeaturedProduct` sets the product marked `featured` on the night stage with its mark, summary, check rows and one result.

### Page Hero and Closing Offer
`PageHero` opens every interior page on the night stage under the navbar (optional breadcrumb, display h1, lead, actions, an aside from 1024px, a fading bottom hairline). `PageCTA` closes every interior page in a 24px night panel: headline, lead, primary and ghost keys, readout, optional procurement links.

### Motion
Content is visible by default and in the prerendered page. Blocks below the fold reveal (18px rise, 6px blur, 900ms expo-out, staggered by `--reveal-delay`); trace lines draw in with their parent; menus pop in (220ms); the hero stage rises (1200ms). Reduced motion removes all of it, the lifts, the tilt and the signal field. No autoplay anywhere.

## Do's and Don'ts

### Do:
- **Do** open every page on the night stage and close it there (`PageHero` or a `.scheme-night` header; `PageCTA`; the footer).
- **Do** take every product fact from `src/data/*`; a new product is one entry at the end of `projects`, which gives it a hue, a mark, a cover, an explorer row, menu and footer links, and a page.
- **Do** use `.key` (ink pill) for the one primary action and `.key-ghost` for the second; use `.action` with an arrow icon for in-content actions.
- **Do** carry lists as hairline rows and save `.card` for the few panels that need a frame.
- **Do** put role colours on a word, and keep `muted` on `paper` as the lightest text.
- **Do** check every change at 375px and desktop, in Day and Night.

### Don't:
- **Don't** add eyebrows or kickers above headings, or decorative section numbers.
- **Don't** use gradient text, purple-blue glows or the `glow` token outside the logo.
- **Don't** add drop shadows.
- **Don't** set Geist Mono on headings, navigation or prose.
- **Don't** number products ("No. 05", big numerals, "05 / 07") or give them a release status ("In use", "Pilot", "Beta").
- **Don't** colour readable text with a collection hue.
- **Don't** hard-code colours or use raw palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.
- **Don't** show client logos, testimonials, figures or screens that are not approved and in the data; show the sectors instead of a logo wall.
- **Don't** build a wall of equal cards or stack identical-looking sections.
- **Don't** create new button styles or use unicode arrows as icons.
