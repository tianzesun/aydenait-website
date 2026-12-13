---
name: AydenAIT Solutions
description: An AI product studio's showcase, where the products themselves are the proof and people decide.
colors:
  paper: "#F6F7FA"
  surface: "#FFFFFF"
  bezel: "#EEF1F5"
  glass: "#FAFBFD"
  ink: "#0A0F18"
  body: "#374151"
  muted: "#57606E"
  rule: "#DEE3EA"
  field: "#7A8591"
  accent: "#08687F"
  accent-strong: "#054B5C"
  glow: "#6352E6"
  computed: "#A1197F"
  live: "#11703F"
  caution: "#865500"
  warning: "#B3261E"
  on-accent: "#FFFFFF"
  night-paper: "#06080D"
  night-surface: "#0D1119"
  night-bezel: "#121721"
  night-glass: "#030509"
  night-ink: "#EEF2F7"
  night-body: "#B0BBC9"
  night-muted: "#8894A3"
  night-rule: "#1E2633"
  night-field: "#5A6878"
  night-accent: "#4CD3EA"
  night-accent-strong: "#9BE9F6"
  night-glow: "#9682FF"
  night-computed: "#E86AD6"
  night-live: "#52D990"
  night-caution: "#F0B440"
  night-warning: "#FF6B5E"
  night-on-accent: "#04141A"
typography:
  hero:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  control:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "B612 Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
    letterSpacing: "0.1em"
rounded:
  pill: "9999px"
  panel: "24px"
  card: "16px"
  inset: "12px"
spacing:
  card: "24px"
  card-gap: "16px"
  section: "112px"
components:
  key:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  key-hover:
    backgroundColor: "{colors.accent-strong}"
  key-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  tag:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  input:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inset}"
    padding: "12px 16px"
  app-window:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "12px"
  carousel-slide:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  carousel-arrow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "48px"
  nav-link-active:
    textColor: "{colors.ink}"
    underline: "{colors.accent}"
---

# Design System: AydenAIT Solutions

## Overview

**Creative North Star: "Showcase"**

The site is an AI product studio's portfolio, presented as a collection: every product the company sells has its own colour and its own page (products are not numbered), like the pieces of a curated set. Its job is to make a cautious buyer trust a small company. It does that by showing the products themselves, in large app windows with their real screens, results and human checkpoints. The look follows current AI-consulting landing pages: a large hero, a soft cyan-to-violet glow over a faint grid, rounded cards in a bento rhythm, pill buttons and status pills, and big result figures. It differs from that category on one point: every piece of proof on the page is real. There are no client logo walls, invented testimonials or vanity numbers. Where a template would show logos, the site lists the sectors it builds for.

Both themes are first-class. Night (near-black ground, slate cards) is the signature look. Day is the same system on cool white paper. The theme is set before first paint from the visitor's saved choice, else the OS setting, and a sun/moon toggle in the navbar flips it.

**Key characteristics:**
- Products are the proof. Each one appears as an app window with its screen and an edge code saying whether the image is demo data or an illustration; its page shows every screen and the "People decide" checkpoint.
- A collection, not a status board. Products carry a number and a collection hue, never a release status ("In use", "Pilot", "Beta"): they are all for sale.
- A cyan brand with a violet far end, used for actions, the headline highlight and the glows.
- Four role colours, each with one job, always printed with a word.
- Rounded, layered and calm: 16px cards, pill controls, one-pixel borders, no drop shadows.
- Atkinson Hyperlegible Next for headings and text, B612 Mono capitals for labels and codes.

## Colors

All colours are CSS variables (RGB triplets in `src/index.css`) read by Tailwind, so one class works in both themes. The frontmatter lists Day values under the plain names and Night values under `night-` names. Pages use only the plain token names.

### Brand
- **Cyan** (`accent`): every action and link, focus outlines, the selected project tab, check marks, eyebrow dots, the start of the headline gradient, and the "People decide" label. Deep teal-cyan on paper, bright cyan on near-black.
- **Pressed Cyan** (`accent-strong`): the hover state of cyan controls and links.
- **Violet** (`glow`): the far end of the brand gradient (`.text-gradient`) and the hero and offer glows. Never used for text on its own, never for a state.

### Collection hues
Each product has its own colour, like the spine of a volume in a set: `--c-hue-1` to `--c-hue-10` in `src/index.css`, one per position in the collection (indigo, teal, violet, orange, sky, emerald, rose, slate, lime, fuchsia). `hueStyle(index)` (`src/lib/systems.ts`) sets `--hue` on a wrapper, and inside it the `hue` Tailwind colour and `.hue-glow` follow that product. Mid-tones that read on both grounds. Decoration only: the glow behind a slide, card or product hero, the current carousel dot, highlight dots and hover edges. Never the colour of a word a visitor has to read.

### Roles
- **Computed Magenta** (`computed`): what the AI computed. Used only for the "AI computes" label and its tinted cell.
- **Live Green** (`live`): live, sent. The "Sent" confirmation and the pulsing dot on the hero's daily-use count.
- **Advisory Amber** (`caution`): "Illustration", "Demo data" and "Coming soon" on a screen still to be supplied.
- **Warning Red** (`warning`): errors and required-field asterisks.

### Neutral
- **Paper** (`paper`): the page ground.
- **Surface** (`surface`): cards, panels, forms, the footer.
- **Bezel** (`bezel`): one step above surface. Used for the theme toggle's thumb and the footer wordmark.
- **Glass** (`glass`): inside a frame. Used for screens, inputs, inset result cells and icon tiles.
- **Ink / Body / Muted**: headings, paragraphs, labels. `muted` is the lightest readable text (about 6:1 on paper in both themes).
- **Rule** (`rule`): every card edge and divider. **Field** (`field`): input edges, and card edges on hover.

### Named rules
**The Real Proof Rule.** Every number, product and claim on the page comes from `src/data/*` and has been approved. Missing evidence stays missing: a screen not yet supplied is an empty "Coming soon" slot, never an invented one.

**The One Job Rule.** Magenta only marks what the AI computed, and the role colours never decorate. Cyan is the brand and may decorate. Violet only glows.

**The Printed State Rule.** A role colour always sits on a word: "Illustration", "Demo data", "Sent", "AI computes".

**The Two Lightings Rule.** Every token has a Day and a Night value. Never style one theme with a raw colour or a `dark:` override that the other lacks.

## Typography

**Face:** Atkinson Hyperlegible Next (variable, self-hosted). Bold with tight tracking for headings and figures (`font-display`), regular for reading (`font-sans`).
**Label face:** B612 Mono for eyebrows, annunciator labels, pills and codes ("Screen 01 · Demo data").

### Hierarchy
- **Hero** (700, 3rem → 3.75rem → 4.5rem, line-height 1.04): the Home h1. One phrase carries `.text-gradient`.
- **Display** (700, 2.25rem → 3rem → 3.75rem, line-height 1.05): interior h1. A product page's h1 goes to 4.5rem on large screens.
- **Headline** (700, 1.875rem → 3rem, line-height 1.1): section h2 on Home and in closing offers. Product pages use 1.875rem → 2.25rem; other interior pages 1.5rem → 1.875rem in the left four columns.
- **Title** (700, 1.125–1.25rem): card titles.
- **Control** (600, 0.875rem, sentence case): key labels, nav links, in-content actions.
- **Lead** (400, 1.25rem → 1.5rem, line-height 1.375): interior hero paragraph. The Home hero lead is 1.125rem → 1.25rem at 1.625.
- **Label** (B612 Mono, 0.75rem, uppercase, 0.1em tracking): eyebrows, annunciators, pills, codes, readouts ("Toronto · 30 min · NDA available").

Figures in `font-display` are tabular, so results line up. Codes and labels wrap only at spaces.

## Layout

A 72rem container (`max-w-6xl`, 16px gutters). The navbar and footer use 80rem. The Home hero is centred, with the product carousel below it at full container width. Other sections put an eyebrow and headline on the left (7 of 12 columns) and the intro on the right (5), then a card grid (`gap-4`) or a 12-column split. Interior pages keep the "heading in the left four columns, content in the right eight" pattern for reading sections.

Rhythm: Home sections 80px → 112px vertical padding, interior sections 64px → 80px. Sections are separated by a one-pixel `rule` border.

Responsive: below 1024px the carousel's text moves under the cover screen and its arrows move under it, under the product names; on touch screens a sideways swipe also moves between products. Below 1024px the nav collapses to a menu panel with the links and the theme toggle. A "Book a call" key stays in the bar at every width.

## Elevation & Depth

Depth comes from layered tones (paper → surface → glass), one-pixel edges and the glows, never from drop shadows.
- **Glow:** two soft radial gradients (violet top-left, cyan top-right) behind hero headers (`Backdrop.tsx`), and corner glows in the closing offer (`.cta-glow`). A product's own glow (`.hue-glow`, in its collection hue) sits behind its carousel slide, its card, its page hero and its neighbour links, away from the reading column. Never behind long reading text.
- **Grid:** a 56px one-pixel grid that fades out from the top centre, behind the same heroes.
- **Lift:** clickable cards rise 2px and brighten their edge on hover (`.card-link`). Reduced motion removes the lift.
- **Wordmark:** the footer ends with "AydenAIT" set very large in `bezel` on `surface`, cropped by the bottom edge. It's decorative and `aria-hidden`.

## Shapes

- Pills (`rounded-full`): keys, tags, carousel arrows, the theme toggle, the search field.
- 24px (`rounded-3xl`): carousel slides, the closing offer panel and the Home consultation panel.
- 16px (`rounded-2xl`): cards and app windows.
- 12px (`rounded-xl`): screens inside a window, inputs, inset cells and icon tiles.
- Borders are one pixel. Dashed `rule` marks slots still to be filled: a collection number not yet published ("Next in the collection") and a screen still to be supplied.

## Components

### Buttons
- **Primary (`.key`):** cyan pill, on-cyan semibold 0.875rem label, 12px × 20px padding. The ask is almost always "Book a free consultation".
- **Secondary (`.key-ghost`):** outlined pill on translucent surface; the edge brightens on hover.
- **In-content action:** semibold cyan text with an arrow icon ("View product →").

### Pills (`.tag`)
A dot and a mono caps word in a pill, with the border and a light fill mixed from the role colour. Used for live ("Sent"), caution ("Illustration") and warning ("Not sent", "Error 404"). Never for a product's release status.

### Cards
`.card`: surface, 16px corners, one-pixel rule edge, 20–32px padding. `.card-link` adds the hover lift. Icon tiles inside cards are 44px glass squares with 12px corners.

### Product carousel (signature, `ProductCarousel.tsx`)
On Home (its own section under the checkpoint band, opening on the first product) and at the top of Products. One product at a time in a 24px-corner slide lit by its own hue: the cover screen in an app window on the right (a link to the product page; it lifts and offers "View product" on hover), and on the left the sector, the title, summary, up to three highlights with hue dots, any disclaimer, and the actions ("View product", "Try it live"). Round previous/next arrow buttons sit either side of the slide from 640px (on phones, under the names). Under the slide, the whole collection by name: one pill per product with a hue dot, the current one lit (its hue on the edge and dot, `bezel` fill). From 1024px the names wrap, centred; below that they scroll sideways and the current one is kept in view. Arrow keys work while focus is on the arrows or the names; a sideways swipe works on touch screens; there is no autoplay. All slides are in the prerendered page, stacked in one grid cell so the height never jumps; hidden ones are `invisible`. A new slide slides in from the side it was called from (560ms); reduced motion makes it instant. Covers load only once their slide or a neighbour is shown.

### Home hero proof

Home's hero is split: the headline, lead, keys and readout on the left; on the right the one real capture marked `proof: true` in `src/data/projects.ts` (Hey Markham's answer with its five official sources), cropped to its top in a phone frame. Beside it, overlapping the frame by 16px, two inset cells carry that product's own checkpoint: "AI computes" (magenta edge) by the answer and "People decide" (cyan edge) by the sources; below 1024px they follow the phone. The caption names the product, carries the edge code and the product's disclaimer. Straight after the hero, the checkpoint band (on `surface`) sets "AI computes → Evidence shown → People decide" as three large display words joined by a line: the page's centrepiece.

### Collection cards (`ProductCard.tsx`)
The Products catalogue: the sector over the cover screen, then title, summary, the first measured result, any disclaimer and "View product". The hue glows at the top and edges the card on hover. A place held for a product not yet published is a dashed card, "Next in the collection".

### Product pages
Each product's page, set in its hue. The hero has the eyebrow "Product", the title (up to 4.5rem), summary, actions and any disclaimer. Below it, the cover screen full width (it opens the lightbox), then a label of facts like the card beside a piece in a gallery (sector, human checkpoint, demo). Then: Overview (the description and numbered highlight cards), Screens (the gallery; left out until there are screens beyond the cover), results as large figures, Why we built it, How it works with the cyan "People decide" panel, an approved quote, and "More from the collection" (the previous and next products, each with its glow). Sections without approved content are left out.

`SystemFrame` is the cover in an app window with the checkpoint, used on each service page (showing the product that proves the service).

### Screen gallery and lightbox (`ScreenGallery.tsx`)
Every capture of a product: desktop screens at 16:10 in framed tiles (the first full width when they don't pair up), then phone screens in rounded device frames, centred; more than three phone screens sit small in one row (six across from 1024px, three on tablets, two on phones), and a lone desktop cover is not repeated above them. Each tile is a button that opens the lightbox, with an enlarge badge on hover and focus, and a caption: the edge code and a short description. The gallery appears only when there are screens beyond the cover (which the hero already shows), and never pads itself with empty slots. The lightbox is a modal `<dialog>` on a dark blurred surround in both themes: count, title, previous/next and close buttons, the screen as large as the window allows, and its caption. Escape closes it, the arrow keys step through, and the page behind stops scrolling.

### Edge code and capture slot
Every image carries an edge code: "Screen 01 · Demo data". "Demo data" is amber; a drawn mock-up reads "Illustration" instead and also has an "Illustration" pill on cards and slides. A screen not yet supplied shows a capture slot: glass ground, four crop marks, "Screen capture", the title and "Coming soon" in amber.

### Inputs
Glass ground, one-pixel field edge, 12px corners, 12px × 16px padding, semibold labels above. On focus the edge turns cyan with a soft cyan ring. Results appear above the form in a tinted box with a status pill, and receive focus.

### Navigation
A sticky 64px bar. Once scrolled it fades in a frosted ground and a bottom rule. Desktop links are plain text with no frame; a 2px cyan underline sits under the current page and glides (300ms) to whichever link the pointer or keyboard focus is on, then back. Below 1024px the menu slides open and shut, and the current page is marked with a cyan dot. The theme toggle (a sun and a moon in one pill; the thumb sits under the theme in use) and a primary key sit on the right.

## Do's and Don'ts

### Do:
- **Do** lead with the products: real screens or labelled illustrations, measured results, and the human checkpoint.
- **Do** use the primitives (`key`, `key-ghost`, `card`, `card-link`, `tag`, `eyebrow`, `annun`, `link`, `hue-glow`) and the shared components (`Backdrop`, `ProductCarousel`, `ProductCard`, `ScreenGallery`, `SystemFrame`, `ServiceCard`, `PageCTA`).
- **Do** check every surface in both themes, at 375px and desktop.
- **Do** print every state as a word, with its colour confirming it.

### Don't:
- **Don't** add client logos, testimonials, ratings, client names or figures that aren't approved and in `src/data/*`.
- **Don't** show a mock screen without its "Illustration" labels, or present one as a capture.
- **Don't** label a product with a release status ("In use", "Pilot", "Beta"), or use a collection hue for text.
- **Don't** use drop shadows, or put glows or grids behind reading text.
- **Don't** use magenta for anything but what the AI computed, or role colours as decoration.
- **Don't** use raw Tailwind palette colours or hex values in page files.
