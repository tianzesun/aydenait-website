---
name: AydenAIT Solution
description: Light, editorial marketing site for AI that people can check.
colors:
  paper: "#F7F7F5"
  surface: "#FFFFFF"
  ink: "#0E1726"
  body: "#3B4657"
  muted: "#5F6B7C"
  rule: "#DDE0E4"
  field: "#828D9C"
  accent: "#1D4ED8"
  accent-strong: "#1E3A8A"
  mark: "#FBEFC4"
  mark-ink: "#6B4E00"
  footer-text: "#A9B3C2"
typography:
  display:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.56
  lead:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  card-gap: "16px"
  column-gap: "24px"
  card-padding: "24px"
  stat-gap: "32px"
  hero-bottom: "64px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
  link-secondary:
    textColor: "{colors.ink}"
  link-secondary-hover:
    textColor: "{colors.accent}"
  card-link:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  badge-stage:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.mark-ink}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  form-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "40px"
---

# Design System: AydenAIT Solution

## Overview

**Creative North Star: "The Annotated Ledger"**

The site reads like a well-kept record book. Pages are laid on warm off-white paper, divided by hairline rules, and set in a confident serif for headings with a plain sans for everything else. Every element earns its place the way an entry in a ledger does: clearly labelled, aligned to the grid, and traceable. The visual system makes the product's promise ("AI that people can check") feel true before a word is read.

Density is low and the pace is calm. Structure comes from borders and whitespace, never from boxes nested in boxes, shadows or colour fields. Colour is almost absent: ink on paper, with one blue used like an annotator's pen for links, focus and hover. A pale yellow highlighter is reserved for stage badges (Pilot, Beta), the only notes in the margin.

Confirmed rejections: shadows, gradients, glows, decorative illustrations, raw palette colours outside the tokens.

**Key Characteristics:**
- Paper background, white surfaces, hairline `rule` borders
- Serif display headings (Source Serif 4), Inter body
- One accent blue, used sparingly for interaction
- 12-column editorial grid: label in the left four columns, content in the right eight
- Flat throughout; state changes by border or text colour only

## Colors

Ink on paper with a single blue pen and a highlighter used for one job.

### Primary
- **Ledger Blue** (`accent`): links, focus outlines, hover states, small bullets and icons. Also the primary button's hover fill. Never a section background.
- **Deep Ledger Blue** (`accent-strong`): hover and pressed colour for inline links.

### Tertiary
- **Highlighter** (`mark`) with **Highlighter Ink** (`mark-ink`): stage badges only (Pilot, Beta), and text selection.

### Neutral
- **Paper** (`paper`): page and section background; also the scrollbar track.
- **Sheet White** (`surface`): cards, forms, screenshot frames; text on ink.
- **Ink** (`ink`): headings, primary button, footer background.
- **Body Slate** (`body`): paragraph text.
- **Margin Grey** (`muted`): secondary text, eyebrow labels, metadata. The lightest text allowed on paper (AA).
- **Hairline** (`rule`): every border and divider, except form fields.
- **Field Edge** (`field`): the border of inputs, textareas and the search field. Hairline is too faint to show where a field is (1.3:1); Field Edge is 3.4:1 on white and 3.1:1 on paper.
- **Footer Slate** (`footer-text`): link and paragraph text on the ink footer.

### Named Rules
**The Annotator's Pen Rule.** Ledger Blue marks interaction, not decoration. If it's blue, it can be clicked, is focused, or is a small bullet or icon.

**The Highlighter Rule.** The yellow mark appears only on stage badges. Never for emphasis, callouts or backgrounds.

**The Field Edge Rule.** Dividers stay hairline; anything you type into gets the Field Edge border. A control's outline must reach 3:1 against what surrounds it.

**The Token-Only Rule.** Page files use only the named tokens. No raw Tailwind palette colours, no hex. Existing exceptions: the green and red alert boxes in the contact form, and white text on ink.

## Typography

**Display Font:** Source Serif 4 Variable (with Georgia, serif)
**Body Font:** Inter Variable (with ui-sans-serif, system-ui, sans-serif)

**Character:** A bookish, authoritative serif for headings over a neutral, highly legible sans. The serif gives editorial weight; the sans keeps the information plain and checkable.

### Hierarchy
- **Display** (600, 3rem → 3.75rem from `md`, ~1.05, -0.025em tracking): page h1 only, one per page. Ink. Other serif headings use the face's default -0.012em.
- **Headline** (600, 1.875rem → 2.25rem from `md`): section h2 on marketing sections, under an eyebrow label. Serif, ink.
- **Detail headline** (600, 1.5rem): section h2 on detail and long pages (product, service, About, Careers), sitting in the left four columns in place of an eyebrow.
- **Closing headline** (600, 2.25rem → 3rem from `md`, tight tracking): the h2 of the final call-to-action section on Home only ("Start with a free consultation"). One step larger than other section h2s so the page ends on its offer.
- **Detail title** (600 serif, 1.5rem): card and sub-section titles on detail pages.
- **Title** (600 sans, 1.125rem): card titles and sub-headings on marketing pages.
- **Lead** (400, 1.25rem, 1.625): the opening paragraph under the Home hero h1. Body Slate.
- **Interior lead** (400, 1.5rem → 1.7rem from `md`, ~1.375): the one-sentence summary under the h1 on interior pages (About, Services, Products, product pages, Careers). Larger than the Home lead because it stands alone beside the hero's second column.
- **Body** (400, 1rem, 1.5): paragraph text; prose capped at `max-w-2xl` (42rem).
- **Label** (500, 0.875rem): eyebrow labels above headings; Margin Grey in sections, Ledger Blue in a page hero.
- **Figures**: large numbers use the serif with tabular numerals.

### Named Rules
**The Two-Voice Rule.** Serif for headings and large figures only; everything else is Inter. Never set paragraphs, buttons or labels in the serif.

**The Balanced Heading Rule.** h1–h3 use balanced wrapping so a heading never ends on a single orphaned word.

## Layout

A quiet editorial grid. The main container is 72rem wide (`max-w-6xl`) with 16px side gutters; the navbar and footer run wider at 80rem (`max-w-7xl`).

Sections stack on paper with an 80px vertical rhythm and a hairline rule on top. A page hero uses 80px above and 64px below.

The signature pattern is the **section header grid**: 12 columns, eyebrow label in the left four, heading and intro in the right eight. The section's content then aligns to those same right eight columns, leaving the left margin as open space. Below `lg` it collapses to a single column.

Gaps follow Tailwind's default scale: 16px between cards, 24px between columns, 32px between stats. Don't add arbitrary values; the few existing ones (like the hero's 1.05 line height) are deliberate.

### Named Rules
**The Left Margin Rule.** On desktop, the left four columns belong to the label. Content does not creep into them.

## Elevation & Depth

Completely flat. There are no shadows anywhere. Depth is suggested only by the step from Paper to Sheet White and by hairline borders. The sticky navbar gains a translucent paper background, a backdrop blur and a bottom rule once the page scrolls. That is the one layered surface, and it uses tone, not shadow.

### Named Rules
**The Flat Ledger Rule.** Nothing lifts. Hover and focus change a border or text colour, never add a shadow, scale or glow.

## Shapes

Soft but disciplined corners, each radius tied to a job:
- **Pill** (9999px): buttons, badges, dots.
- **Card corner** (12px): cards and screenshot frames.
- **Panel corner** (16px): the large form panel on Home and Contact only.
- **Field corner** (8px): inputs, alerts, small menus.

Borders are always 1px Hairline. Screenshots sit in a browser-window frame: a 36px top bar with three small Hairline dots and a muted hostname.

## Components

Refined and restrained: hairline edges, colour shifts on hover, nothing lifts or glows.

### Buttons
- **Shape:** pill (9999px).
- **Primary:** Ink fill, white text, semibold, 12px × 24px padding. One per view where possible.
- **Hover / Focus:** fill shifts to Ledger Blue (colour transition). Focus uses the global 2px Ledger Blue outline with a 2px offset.
- **Secondary:** a bare semibold text link in Ink that turns Ledger Blue on hover. No outlined or ghost button.
- **Arrows:** `→` and `↗` follow the label, hidden from screen readers.

### Chips (stage badges)
- **Style:** Highlighter fill, Highlighter Ink text, 1px border in Highlighter Ink at 20% opacity, pill, 12px semibold, 2px × 8px padding.
- **State:** static; shows release stage (Pilot, Beta) only.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Sheet White on Paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px Hairline; whole-card links turn the border Ledger Blue on hover.
- **Internal Padding:** 24px. Card links are full-height columns ending in a "Learn more →" line pinned to the bottom.

### Inputs / Fields
- **Style:** Sheet White, 1px Field Edge border, 8px corners, 10px × 12px padding, Ink text, Margin Grey placeholder at full strength (5.4:1). Labels are semibold Body Slate above the field; optional fields say "(optional)" in muted text.
- **Hover:** border darkens to Margin Grey.
- **Focus:** border turns Ledger Blue with a 2px Ledger Blue ring at 30% opacity.
- **Error / Success:** pale red or green alert boxes with 8px corners (the only colour exceptions).

### Navigation
- **Style:** logo and bold wordmark left, semibold Ink links centre, primary pill "Get in touch" right.
- **States:** hover turns a link Ledger Blue and draws a 2px blue underline from the left; the active page stays blue and underlined.
- **Scroll:** transparent at the top; once scrolled, translucent Paper with a blur and a bottom rule.
- **Mobile:** below 768px a compact "Book a call" pill (Ink, 14px semibold, opens the booking link) sits beside the menu button. Below 640px the wordmark is hidden so the logo, pill and menu fit; it stays available to screen readers. The menu opens a stacked list on Paper with a top rule; Escape closes it and returns focus.

### Footer
The one dark surface: Ink background, white headings, Footer Slate links that turn white on hover, and white focus outlines.

### Inline Links
Ledger Blue text with an underline at 40% opacity, 4px offset; on hover the underline goes solid and the text deepens to Deep Ledger Blue.

## Do's and Don'ts

### Do:
- **Do** use only the colour tokens (`paper`, `surface`, `ink`, `body`, `muted`, `rule`, `accent`, `accent-strong`, `mark`, `mark-ink`).
- **Do** build sections as `py-20 bg-paper border-t border-rule` with the 12-column header grid (label in four columns, content in eight).
- **Do** set headings in the serif at 600 weight in Ink, and everything else in Inter.
- **Do** show interaction with a colour change: border to Ledger Blue on cards, fill to Ledger Blue on the primary button, text to Ledger Blue on links.
- **Do** keep prose at 42rem or narrower and Margin Grey as the lightest text on Paper.
- **Do** use icons only from `src/components/Icon.tsx` (Heroicons v2 outline), 20px, Ledger Blue.
- **Do** give images real alt text, width and height, and keep the global focus outline.

### Don't:
- **Don't** use shadows, gradients, glows or decorative illustrations.
- **Don't** nest boxes inside boxes; use rules and whitespace for structure.
- **Don't** use raw Tailwind palette colours (`gray-*`, `blue-*`, `white` surfaces) or hex in page files.
- **Don't** use the yellow mark for anything except stage badges.
- **Don't** add arbitrary spacing values or new radius sizes.
- **Don't** create new button or card variants; copy the pattern from Home, ProductPage or LegalPage.
- **Don't** remove focus outlines without a ring replacement, or add motion that ignores reduced-motion.
