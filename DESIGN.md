---
name: AydenAIT Solutions
description: Series. The products as a collected series of printed covers on a paper ground or a charcoal shelf, one strict cover grid and one ink per title.
colors:
  paper: "#E9E9E6"
  surface: "#F6F6F3"
  bezel: "#DEDEDA"
  glass: "#F0F0ED"
  ink: "#111111"
  body: "#383836"
  muted: "#585855"
  rule: "#CCCCC7"
  field: "#80807B"
  accent: "#08687F"
  accent-strong: "#054B5C"
  glow: "#6352E6"
  computed: "#A1197F"
  live: "#11703F"
  caution: "#805100"
  warning: "#B3261E"
  on-accent: "#FFFFFF"
  paper-night: "#161615"
  surface-night: "#1F1F1D"
  bezel-night: "#2C2C29"
  glass-night: "#121211"
  ink-night: "#F2F2EF"
  body-night: "#BCBCB7"
  muted-night: "#92928C"
  rule-night: "#343431"
  field-night: "#62625D"
  accent-night: "#4CD3EA"
  accent-strong-night: "#9BE9F6"
  glow-night: "#9682FF"
  computed-night: "#EC76DA"
  live-night: "#52D990"
  caution-night: "#F0B440"
  warning-night: "#FF7366"
  on-accent-night: "#04141A"
  stock: "#F8F8F5"
  stock-ink: "#111111"
  stock-muted: "#545450"
  ink-1-ultramarine: "#254FD6"
  ink-2-vermilion: "#DE4A2C"
  ink-3-bottle-green: "#0F7A5E"
  ink-4-ochre: "#E09F1A"
  ink-5-teal: "#0085A0"
  ink-6-rose-madder: "#C83660"
  ink-7-olive: "#70801E"
  ink-8-slate-indigo: "#3E4D8C"
  ink-9-tangerine: "#EE701E"
  ink-10-forest: "#245E3A"
typography:
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.75rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  cover-title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "8cqi"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  lead:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'ss02'"
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    fontFeature: "'tnum'"
rounded:
  print: "2px"
  panel: "3px"
  offer: "4px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  gutter-wide: "40px"
  reading-width: "72rem"
  shelf-width: "88rem"
  section: "128px"
  section-sm: "96px"
  section-tight: "96px"
  section-tight-sm: "64px"
components:
  key:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.print}"
    padding: "12px 20px"
  key-compact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.print}"
    padding: "10px 16px"
  key-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.print}"
    padding: "12px 20px"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    rounded: "{rounded.print}"
    padding: "8px 16px"
  filter-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.print}"
    padding: "8px 16px"
  tag:
    textColor: "{colors.caution}"
    typography: "{typography.label}"
    rounded: "{rounded.print}"
    padding: "4px 8px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  input:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "12px 16px"
  cover:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.stock-ink}"
    rounded: "{rounded.print}"
  cover-field:
    backgroundColor: "{colors.ink-1-ultramarine}"
    textColor: "{colors.stock}"
  jacket-flap:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.stock-ink}"
    rounded: "{rounded.print}"
    padding: "48px 64px"
  closing-offer:
    backgroundColor: "{colors.paper-night}"
    textColor: "{colors.ink-night}"
    rounded: "{rounded.offer}"
    padding: "80px 48px"
---

# Design System: AydenAIT Solutions

## Overview

**Creative North Star: "Series"**

The products are a collected series, in the manner of a mid-century paperback series: one strict cover grid, one print ink per title, and on each cover an abstract artwork drawn from how that product works. A visitor sees the whole series on a shelf at once, opens one cover into its jacket (front cover beside a printed flap), finds the real screens inside as plates, checks where a person decides, and books a consultation. The system replaces the dark AI stage with glowing screenshots and the wall of feature cards with printed objects on a plain ground.

The ground is neutral paper in Day lighting and a charcoal shelf in Night; both are first-class, Day is primary. Covers are printed objects and keep their own light cover stock in both themes, so a cover never inverts. Everything around them is quiet: hairline rules carry lists, a heavy three-pixel ink rule closes a title page, panels are few, corners are nearly square, and there are no shadows, no glows and no pills. Type is one family, Mona Sans, used across its width axis: expanded and heavy for titles (the covers' title voice, repeated in every page heading), normal width for reading. Geist Mono appears only for codes and figures.

Density is generous for reading and full for the shelf: the shelf and the jacket run wide (88rem), the reading column stays at 72rem. Motion is a single gesture: covers rise onto the shelf in sequence once on load, and a hovered or focused cover lifts off the shelf; reading content reveals once as it scrolls in. Nothing else moves on its own.

**Key Characteristics:**
- Every product gets a cover from its data alone: series band, ink field with artwork, title band.
- Cover stock is the same in both themes; the page ground changes, the printed object does not.
- Mona Sans at 118% width, bold to extra-bold, for every heading and cover title; normal width for text.
- Near-square corners (2px for printed things, 3px for panels and frames, 4px for the closing offer).
- Flat: depth comes from stock against ground, hairlines and the lift of a cover, never from shadow.
- Night is a charcoal shelf, not a black stage; the closing offer and the footer sit on it in both themes.

## Colors

A near-neutral, very slightly warm grey system for paper and ink, one cyan brand accent, four role colours with one job each, and ten saturated print inks that belong to the covers.

### Primary
- **Signal Cyan** (`accent`, Night `accent-night`): the brand. Links, the focus outline, check marks, the "People decide" step, the active stage dot, the readout dots. The deeper `accent-strong` is the link hover.

### Secondary
- **Collection Inks** (`ink-1-ultramarine` through `ink-10-forest`): one per product, assigned by its position in the collection (`--c-hue-1`…`10`, exposed as `hue` through `hueStyle` / `hueFor`). They fill a cover's artwork field and a product mark's swatch, and nothing else. The same in both themes, because they are printed on stock.

### Tertiary
- **Logo Violet** (`glow`): inside the logo's accent-to-violet gradient only.
- **Role colours**, each with one job, always on a word: **Computed Magenta** (`computed`) for what the AI computed ("AI computes"); **Sent Green** (`live`) for live and sent; **Proof Amber** (`caution`) for illustration, demo data and "Screens coming soon"; **Error Red** (`warning`) for errors and required marks.

### Neutral
- **Paper** (`paper`, Night `paper-night`, the charcoal shelf): the page ground.
- **Surface** (`surface`): panels, forms, the light band, the selected row.
- **Bezel** (`bezel`): a raised step: the theme switch's thumb, menu hover fills, phone frames.
- **Glass** (`glass`): inside a frame: inputs, screens, the menu's side cell.
- **Ink / Body / Muted** (`ink`, `body`, `muted`): headings and the primary key's fill / paragraphs and the second clause of the headline / labels and metadata. Muted on paper is the lightest text allowed.
- **Rule** (`rule`): every hairline divider and panel edge. **Field** (`field`): input edges, a panel's edge on hover, breadcrumb slashes, schematic connectors.
- **Cover Stock** (`stock`, `stock-ink`, `stock-muted`): the cover's paper, its printed ink and its secondary print. Also the jacket flap's paper.

### Named Rules
**The Printed Object Rule.** A cover and a jacket flap are printed on `stock` in both themes; never swap them to the page's tokens or let them invert in Night.

**The Ink Is Not Text Rule.** A collection ink fills a field or a swatch; it is never the colour of a word a visitor has to read. Artwork on the field is drawn only in stock and stock-ink.

**The One Job Rule.** Each role colour has one meaning and always sits on a word ("Illustration", "Sent", "AI computes"); colour is never the only signal. Violet lives only inside the logo.

## Typography

**Display Font:** Mona Sans Variable at `font-stretch: 118%` (with ui-sans-serif, system-ui)
**Body Font:** Mona Sans Variable at normal width, stylistic sets ss01 and ss02
**Label/Mono Font:** Geist Mono Variable (with ui-monospace), tabular figures

**Character:** One self-hosted family carries the whole system through its width axis: expanded and heavy it is the series' cover lettering, plain it is calm reading text. The mono is a typesetter's note for codes and figures, never a voice.

### Hierarchy
- **Display** (700, 2.5rem on phones, 3.75rem from 640px, 4.75rem from 1024px; line-height 1 to 0.98; -0.035em): Home's kept headline only, its second clause in body colour.
- **Page** (700, 2.5rem, 3.75rem, 4.5rem; line-height 1.02; -0.035em): interior h1 in the title page; a product's name on its jacket flap at 3.75rem.
- **Headline** (700, 1.875rem/1.06, 3rem/1.02 from 768px; -0.03em): section h2.
- **Title** (700, 1.5rem/1.12, 1.75rem from 768px; -0.02em): h2 in a split section's left columns, h3, a panel's heading.
- **Cover title** (800, 8% of the cover's width, 9.5% on a small cover; line-height 1; -0.03em): the product name in a cover's title band. Cover type sizes from its own width (container query units), so one cover works on the shelf, in the grid and as the jacket.
- **Lead** (400, 1.125rem, 1.25rem from 768px; 1.625): the paragraph under a heading; title-page leads run larger (1.25 to 1.5rem, snug).
- **Body** (400, 1rem, 1.625): paragraphs, max about 42rem.
- **Label** (600, 0.75rem, sentence case): small labels on data ("AI computes", a sector) and tags.
- **Mono** (400, 0.75rem, sentence case): screen codes (`Screen 03 · Phone · Demo data`), measurement methods, filter counts.

### Named Rules
**The Cover Voice Rule.** Every heading on the site speaks in the cover's voice: Mona Sans expanded to 118%, bold or extra-bold, set tight. Reading text never uses the expanded width.

**The Sentence Case Rule.** No uppercase tracked labels, no eyebrows or kickers above headings, no section numbers unless the sequence is information (project stages, screen codes). The wordmark's mono "SOLUTIONS" is part of the logo lock-up, not a label style.

## Layout

Two widths. The reading column is 72rem with 16px gutters (24px from 640px). The shelf, the product jacket, the navbar and the footer run 88rem with 16 / 24 / 40px gutters. Sections breathe at 96px (128px from 768px); tighter sections at 64 / 96px.

Split sections use a 12-column grid: heading in the left four or five columns, content in the remaining columns; columns that hold scrolling rows get `min-w-0`. Home's opening sets the headline across seven columns with the lead and keys in the other five, and the shelf below it filling the rest of the first screen; on phones the shelf follows the headline and the lead and keys come after it.

The shelf is one row of covers at full height (each cover 14 to 21rem wide, sized from the viewport height on desktop; 68vw on phones, 38vw on tablets), snap-scrolling sideways with arrow keys and back/on keys, closed by a hairline and a one-line count of the series. The Products page sets the same covers in a strict grid: two columns on phones, three from 768px, with sector filters above. A product page opens on the jacket: cover (34rem) and flap side by side from 1024px, the cover first and smaller on phones.

Lists are rows: a top rule on the list, a bottom rule on each item. Vary the rhythm down a page (shelf, reading section, the light band, rows, one panel, the charcoal close) rather than stacking identical sections.

## Elevation & Depth

Flat. There are no box shadows and no glows anywhere. Depth comes from three things: light cover stock set against the paper or charcoal ground (with a 10% stock-ink inset hairline so a cover holds its edge on light paper), hairline rules against the ground, and movement: a hovered or focused cover lifts 12px off the shelf and its artwork scales to 104%. A pinned lighting section (`.scheme-night` for the closing offer and the footer, `.scheme-day` for the light band) is the only change of plane.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow and nothing glows. If something needs to separate from the ground, give it stock, a rule or a pinned lighting, never a shadow.

**The Heavy Rule Rule.** A title page and a facts list are closed or opened by a 3px ink rule; everywhere else rules are 1px hairlines.

## Shapes

Printed objects are nearly square. Keys, filters, tags, covers, the jacket flap, product mark swatches, the theme switch and menu rows take 2px corners. Panels, frames, inputs, the navbar's product menu and image frames take 3px (Tailwind's `lg` and `xl` are remapped to 3px). The closing-offer panel takes 4px (`2xl` and `3xl`). Phone frames inside captures keep their own device radius. Round shapes are kept to small dots: the stage dots on the process and principle timelines, readout separators and window dots. Tag dots are square.

Covers are 3:4 portrait; a cover used as a plate beside a heading is 4:3 with no title band. Product covers (screens) are 16:10 frames.

## Components

### Buttons
Printed labels: solid or outlined blocks with square corners, never pills.
- **Shape:** near-square (2px).
- **Key (primary):** ink fill, paper text, semibold 0.875rem, 12px 20px; compact 10px 16px in the navbar. Ends in an arrow icon when it leads somewhere.
- **Hover / Focus:** fill drops to 85% ink over 200ms; presses down 1px; the global 2px cyan focus outline at 3px offset.
- **Key ghost (secondary):** 1px ink border at 70%, ink text; hover adds a 6% ink wash and a full-ink border. Icon-only ghosts (shelf arrows) use 10px 12px.
- **Action:** an in-content bold ink link with a 30% underline that darkens on hover, ending in an arrow icon. **Link:** inline cyan text with a 40% underline.

### Chips
- **Filter:** sentence-case semibold text with a mono count, 1px rule border, 2px corners; hover moves to the field edge and ink text. Selected: ink fill, paper text, the count at 70%.
- **Tag:** 0.75rem semibold label with a 6px square dot, a 1px border at 40% of its colour and an 8% wash; only in role colours or muted. Never a product status.

### Cards / Containers
- **Corner Style:** 3px.
- **Background:** surface.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px rule; a linked panel's edge moves to field on hover.
- **Internal Padding:** 28 to 36px. Used sparingly: one wide panel (the consulting offer) per section at most; rules carry the rest.

### Inputs / Fields
- **Style:** glass fill, 1px field border, 3px corners, 12px 16px; labels are semibold 0.875rem ink above.
- **Focus:** border turns cyan with a 4px cyan ring at 20%; hover darkens the border to muted.
- **Error:** warning red, always with words.

### Navigation
A slim sticky top line, 64px tall, 88rem wide: the wordmark at left, semibold 0.875rem links (body colour, ink on hover, active ink with a 2px underline at 6px offset), the theme switch and a compact key at right. The Products menu is a 3px panel with an 80% ink edge: products by sector with their marks, and a glass side cell. Phones keep the wordmark, a compact key and a menu button.

### Cover (signature component)
The unit of the collection, built from a product's data alone. Three bands on cover stock: the **series band** (the expanded "AydenAIT" and the sector in stock-muted), the **ink field** (51% of the height, the product's collection ink, carrying its abstract artwork drawn in stock and stock-ink, or its monogram set large and cropped when it has no artwork yet), and the **title band** (the name in the cover voice and the summary printed at the foot, clamped to three lines). Below 220px wide the sector and summary drop and the field flexes so the title is never cut. On the shelf, hover or focus pulls the cover up 12px and shows "View product" with an arrow beneath it (always shown on touch).

### Jacket (signature component)
A product page opens with its cover beside its flap, sharing edges at a fold (a 15% stock-ink line). The flap is printed on cover stock with Day lighting pinned, so the spread reads as one object in both themes: the product name, the description, the keys, any disclaimer, and the facts list opened by a 3px ink rule. The main screen follows as a large plate with its screen code and caption.

### Product Mark
The product's own app icon when it has one; otherwise its drawn glyph (or two-letter monogram) in stock on a 2px swatch of its collection ink: a cover in miniature. Decorative; its name is always beside it.

### Closing Offer and Footer
Every interior page ends on the charcoal shelf whatever the theme: a 4px panel with a rule edge, the offer heading centred, the consultation key and a message ghost key, and a readout of short facts. The footer is also pinned to Night.

## Do's and Don'ts

### Do:
- **Do** give every new product its cover from data alone: series band, its collection ink field with artwork (or its cropped monogram), title band.
- **Do** keep covers and the jacket flap on cover stock (`stock`) in both themes.
- **Do** set every heading in Mona Sans at 118% width, bold (700) or extra-bold (800 for cover titles), with negative tracking.
- **Do** use 2px corners for keys, filters, tags and covers, 3px for panels, inputs and frames, 4px only for the closing offer.
- **Do** carry lists on hairline rows and close a title page with the 3px ink rule.
- **Do** check every change in Day and Night, at phone width and desktop.
- **Do** label every illustration or demo capture with a word in Proof Amber and its screen code in mono.

### Don't:
- **Don't** use drop shadows, glows, gradient text or atmospheric light; the only gradient is inside the logo.
- **Don't** use pills or fully rounded keys, tags or filters.
- **Don't** set a collection ink as the colour of text.
- **Don't** put uppercase tracked labels, eyebrows or kickers above headings, or number products ("No. 05", "05 / 07").
- **Don't** label a product with a release status, on its cover or anywhere else.
- **Don't** use the expanded width for paragraphs, or Geist Mono for anything but codes and figures.
- **Don't** let anything move on its own beyond the covers' one-time rise onto the shelf; respect reduced motion.
- **Don't** put the logo tile beside the full word "AydenAIT"; the wordmark's first letter is the logo's own A.
