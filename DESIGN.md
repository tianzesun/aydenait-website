---
name: AydenAIT Solution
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
  nav-link-active:
    backgroundColor: "{colors.bezel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design System: AydenAIT Solution

## Overview

**Creative North Star: "Showcase"**

The site is an AI product studio's portfolio. Its job is to make a cautious buyer trust a small company. It does that by showing the products the company has built and runs, in large app windows with their real screens, results and human checkpoints. The look follows current AI-consulting landing pages: a large hero, a soft cyan-to-violet glow over a faint grid, rounded cards in a bento rhythm, pill buttons and status pills, and big result figures. It differs from that category on one point: every piece of proof on the page is real. There are no client logo walls, invented testimonials or vanity numbers. Where a template would show logos, the site lists the sectors it builds for.

Both themes are first-class. Night (near-black ground, slate cards) is the signature look. Day is the same system on cool white paper. The theme is set before first paint from the visitor's saved choice, else the OS setting, and a Day/Night switch in the navbar changes it.

**Key characteristics:**
- Products are the proof. Each one appears as an app window with its screen, its "AI computes / People decide" checkpoint, and an edge code saying whether the image is demo data or an illustration.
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

### Roles
- **Computed Magenta** (`computed`): what the AI computed. Used only for the "AI computes" label and its tinted cell.
- **Live Green** (`live`): in use, live, sent. The "In use" status pill, the "Sent" confirmation, and the pulsing dot on the hero's in-use count.
- **Advisory Amber** (`caution`): pilot, beta, "Illustration", "Demo data" and "Awaiting capture".
- **Warning Red** (`warning`): errors and required-field asterisks.

### Neutral
- **Paper** (`paper`): the page ground.
- **Surface** (`surface`): cards, panels, forms, the footer.
- **Bezel** (`bezel`): one step above surface. Used for the active nav pill, the lit Day/Night half and the footer wordmark.
- **Glass** (`glass`): inside a frame. Used for screens, inputs, inset result cells and icon tiles.
- **Ink / Body / Muted**: headings, paragraphs, labels. `muted` is the lightest readable text (about 6:1 on paper in both themes).
- **Rule** (`rule`): every card edge and divider. **Field** (`field`): input edges, and card edges on hover.

### Named rules
**The Real Proof Rule.** Every number, product and status on the page comes from `src/data/*` and has been approved. Missing evidence stays missing.

**The One Job Rule.** Magenta only marks what the AI computed, and the role colours never decorate. Cyan is the brand and may decorate. Violet only glows.

**The Printed State Rule.** A role colour always sits on a word: "In use", "Beta", "Illustration", "Sent", "AI computes".

**The Two Lightings Rule.** Every token has a Day and a Night value. Never style one theme with a raw colour or a `dark:` override that the other lacks.

## Typography

**Face:** Atkinson Hyperlegible Next (variable, self-hosted). Bold with tight tracking for headings and figures (`font-display`), regular for reading (`font-sans`).
**Label face:** B612 Mono for eyebrows, annunciator labels, status pills and codes ("SYS 05/08").

### Hierarchy
- **Hero** (700, 3rem → 3.75rem → 4.5rem, line-height 1.04): the Home h1. One phrase carries `.text-gradient`.
- **Display** (700, 2.25rem → 3rem → 3.75rem, line-height 1.05): interior h1.
- **Headline** (700, 1.875rem → 3rem, line-height 1.1): section h2 on Home and in closing offers. Product pages use 1.875rem → 2.25rem; other interior pages 1.5rem → 1.875rem in the left four columns.
- **Title** (700, 1.125–1.25rem): card titles.
- **Control** (600, 0.875rem, sentence case): key labels, nav links, in-content actions.
- **Lead** (400, 1.25rem → 1.5rem, line-height 1.375): interior hero paragraph. The Home hero lead is 1.125rem → 1.25rem at 1.625.
- **Label** (B612 Mono, 0.75rem, uppercase, 0.1em tracking): eyebrows, annunciators, pills, codes, readouts ("Toronto · 30 min · NDA available").

Figures in `font-display` are tabular, so results line up. Codes and labels wrap only at spaces.

## Layout

A 72rem container (`max-w-6xl`, 16px gutters). The navbar and footer use 80rem. The Home hero is centred, with the project showcase below it at full container width. Other sections put an eyebrow and headline on the left (7 of 12 columns) and the intro on the right (5), then a card grid (`gap-4`) or a 12-column split. Interior pages keep the "heading in the left four columns, content in the right eight" pattern for reading sections.

Rhythm: Home sections 80px → 112px vertical padding, interior sections 64px → 80px. Sections are separated by a one-pixel `rule` border.

Responsive: below 640px the project tabs become one horizontally scrolling row above the window. Below 1024px the showcase's info panel moves under the screen, and the nav collapses to a menu panel with numbered entries and the Day/Night switch. A "Book a call" key stays in the bar at every width.

## Elevation & Depth

Depth comes from layered tones (paper → surface → glass), one-pixel edges and the glows, never from drop shadows.
- **Glow:** two soft radial gradients (violet top-left, cyan top-right) behind hero headers (`Backdrop.tsx`), and corner glows in the closing offer (`.cta-glow`). Never behind reading text.
- **Grid:** a 56px one-pixel grid that fades out from the top centre, behind the same heroes.
- **Lift:** clickable cards rise 2px and brighten their edge on hover (`.card-link`). Reduced motion removes the lift.
- **Wordmark:** the footer ends with "AydenAIT" set very large in `bezel` on `surface`, cropped by the bottom edge. It's decorative and `aria-hidden`.

## Shapes

- Pills (`rounded-full`): keys, tags, project tabs, nav, Day/Night switch, the search field.
- 24px (`rounded-3xl`): the closing offer panel and the Home consultation panel.
- 16px (`rounded-2xl`): cards and app windows.
- 12px (`rounded-xl`): screens inside a window, inputs, inset cells and icon tiles.
- Borders are one pixel. Dashed `rule` marks reserved slots ("To be published").

## Components

### Buttons
- **Primary (`.key`):** cyan pill, on-cyan semibold 0.875rem label, 12px × 20px padding. The ask is almost always "Book a free consultation".
- **Secondary (`.key-ghost`):** outlined pill on translucent surface; the edge brightens on hover.
- **In-content action:** semibold cyan text with an arrow icon ("View case study →").

### Status pills (`.tag`)
A dot and a mono caps word in a pill, with the border and a light fill mixed from the role colour. Used for live ("In use", "Sent"), caution ("Pilot", "Beta", "Illustration") and warning ("Not sent", "Error 404").

### Cards
`.card`: surface, 16px corners, one-pixel rule edge, 20–32px padding. `.card-link` adds the hover lift. Icon tiles inside cards are 44px glass squares with 12px corners.

### Project showcase (signature)
On Home, pill tabs choose a product (tabs pattern: arrow keys move, Home/End jump). Below them is a card with an app window: three window dots, a "SYS 05/08 · Title" bar, a 16:10 screen and its edge code. Next to the window, a panel gives the sector, status, summary, the AI computes / People decide checkpoint, the disclaimer and the actions ("View case study", "Try it live"). Changing product wipes the screen in from the left (480ms); with reduced motion the change is instant. Reserved systems appear as a dashed "+2 to be published" pill.

`SystemFrame` is the same window without the tabs, used on Products, each case study and each service page (showing the product that proves the service).

### Case studies
Product pages read as case studies. The hero has an eyebrow ("Case study · SYS 03"), the title, summary and actions, with the window alongside. Below it come an at-a-glance facts strip, the results as large figures in cards, the challenge, the solution as numbered step cards, a cyan-tinted "People decide" panel, phone screens and "More case studies".

### Edge code and capture slot
Every image carries an edge code: "SYS 03 · SCR 01 · Demo data". "Demo data" is amber; a drawn mock-up reads "Illustration" instead and also has an "Illustration" pill on cards. A product with no image shows a capture slot: glass ground, four crop marks, "Screen capture", the title and "Awaiting capture" in amber.

### Inputs
Glass ground, one-pixel field edge, 12px corners, 12px × 16px padding, semibold labels above. On focus the edge turns cyan with a soft cyan ring. Results appear above the form in a tinted box with a status pill, and receive focus.

### Navigation
A sticky 64px bar. Once scrolled it gains a frosted ground and a bottom rule. Desktop links sit inside one outlined pill, and the current page is a raised `bezel` pill. The Day/Night switch and a primary key sit on the right.

## Do's and Don'ts

### Do:
- **Do** lead with the products: real screens or labelled illustrations, measured results, and the human checkpoint.
- **Do** use the primitives (`key`, `key-ghost`, `card`, `card-link`, `tag`, `eyebrow`, `annun`, `link`) and the shared components (`Backdrop`, `SystemFrame`, `ProductCard`, `ServiceCard`, `PageCTA`).
- **Do** check every surface in both themes, at 375px and desktop.
- **Do** print every state as a word, with its colour confirming it.

### Don't:
- **Don't** add client logos, testimonials, ratings, client names or figures that aren't approved and in `src/data/*`.
- **Don't** show a mock screen without its "Illustration" labels, or present one as a capture.
- **Don't** use drop shadows, or put glows or grids behind reading text.
- **Don't** use magenta for anything but what the AI computed, or role colours as decoration.
- **Don't** use raw Tailwind palette colours or hex values in page files.
