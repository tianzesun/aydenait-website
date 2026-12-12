---
name: AydenAIT Solution
description: A flight deck for AI systems, where every colour has one instrument job and people decide.
colors:
  paper: "#F0F2F4"
  surface: "#FFFFFF"
  bezel: "#E2E6EA"
  glass: "#FAFBFC"
  ink: "#0A1017"
  body: "#33404D"
  muted: "#56626F"
  rule: "#C9D0D7"
  field: "#7A8591"
  accent: "#08687F"
  accent-strong: "#054B5C"
  computed: "#A1197F"
  live: "#11703F"
  caution: "#865500"
  warning: "#B3261E"
  on-accent: "#FFFFFF"
  night-paper: "#070B10"
  night-surface: "#0E141C"
  night-bezel: "#151D27"
  night-glass: "#03060A"
  night-ink: "#E9EEF3"
  night-body: "#B3BFCB"
  night-muted: "#8794A2"
  night-rule: "#222D3A"
  night-field: "#5A6878"
  night-accent: "#4CD3EA"
  night-accent-strong: "#9BE9F6"
  night-computed: "#E86AD6"
  night-live: "#52D990"
  night-caution: "#F0B440"
  night-warning: "#FF6B5E"
  night-on-accent: "#04141A"
typography:
  display:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
    fontFeature: "\"tnum\""
  title:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.75
    fontFeature: "\"tnum\""
  control:
    fontFamily: "B612, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.05em"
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
  sm: "2px"
spacing:
  bezel: "12px"
  key-gap: "6px"
  card: "16px"
  column-gap: "24px"
  block-gap: "40px"
  section: "80px"
components:
  key:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  key-hover:
    backgroundColor: "{colors.accent-strong}"
  key-ghost:
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  key-ghost-hover:
    textColor: "{colors.accent}"
  softkey:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
    height: "56px"
  softkey-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  tag:
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  input:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  display-frame:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.sm}"
    padding: "{spacing.bezel}"
  display-screen:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "{spacing.card}"
  nav-link:
    textColor: "{colors.body}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.accent}"
---

# Design System: AydenAIT Solution

## Overview

**Creative North Star: "Flight Deck"**

The site is an instrument panel for AI systems. Each colour is an instrument with exactly one job: cyan for controls and for what people decide, magenta for what the AI computed, green for what is live or in use, amber for what is advisory (pilot, beta, demonstration data, awaiting capture), red for errors and required marks. Everything else is neutral: ink, paper, bezel grey and one-pixel rules. Colour on this site always means something, so it is scarce.

Both themes are first-class and share one vocabulary. Day is an approach chart: cool paper, black ink, the four role colours deepened to print strength. Night is display glass: near-black screens set into bezel-grey panels, the same roles lit at screen strength, with no glow or bloom. The theme is set before first paint from the visitor's saved choice, else the OS setting, and a Day/Night selector in the navbar switches it.

Structure comes from frames, rules and tick scales, never from shadow. Type is the cockpit's own: B612 (designed with Airbus for flight displays) for headings, controls and figures; Atkinson Hyperlegible Next for reading; B612 Mono capitals for annunciator labels and codes. Corners are square at 2px throughout. States are always printed as words, so no meaning rests on colour alone.

**Key Characteristics:**
- One job per colour; neutrals carry everything else.
- Day (chart paper) and Night (display glass) are equal, token-for-token mirrors.
- Bezel-framed displays with a title strip, a screen and an edge code.
- Softkey buttons in B612 capitals; the lit key is filled cyan.
- Annunciator labels and status tags in B612 Mono capitals.
- Flat: one-pixel rules and tick scales, 2px corners, no shadows, gradients or glow.

## Colors

A neutral instrument panel in two lightings, with five role colours that each say one thing.

All colours are CSS variables (RGB triplets in `src/index.css`) read by Tailwind, so one class works in both themes. The frontmatter lists Day values under the plain names and Night values under `night-` names; pages use only the plain token names.

### Primary
- **Control Cyan** (`accent`; Night `night-accent`): every control and every human decision. Primary keys, the selected softkey and Day/Night half, inline links, the active nav item, focus outlines, the text caret, the "People decide" label. Deep teal-cyan on paper, bright cyan on glass.
- **Pressed Cyan** (`accent-strong`; Night `night-accent-strong`): hover state of cyan controls and links only.
- **On-Cyan** (`on-accent`; Night `night-on-accent`): text on a cyan fill (white by day, near-black by night).

### Secondary
- **Computed Magenta** (`computed`; Night `night-computed`): what the AI computed. Used for the "AI computes" label in a system's trace and nothing else.

### Tertiary
- **Live Green** (`live`; Night `night-live`): in use, live, sent. The "In use" status tag and the "Sent" confirmation.
- **Advisory Amber** (`caution`; Night `night-caution`): pilot, beta, "Demo data" on edge codes, "Awaiting capture" in capture slots.
- **Warning Red** (`warning`; Night `night-warning`): errors ("Not sent", "Error 404", "Page error") and required-field asterisks. Nothing decorative.

### Neutral
- **Chart Paper / Night Ground** (`paper`): page and section ground.
- **Panel White / Panel Slate** (`surface`): cards, the closing offer panel, the readout band, unlit softkeys.
- **Bezel Grey** (`bezel`): the frame around a display, and the footer panel.
- **Display Glass** (`glass`): inside a display: screens, capture slots, form fields.
- **Ink** (`ink`): headings, primary text, ghost-key labels.
- **Body** (`body`): paragraph text.
- **Muted** (`muted`): annunciator labels, codes, metadata. The lightest text allowed (5.5:1 on Day paper, 6.4:1 on Night paper).
- **Rule** (`rule`): every divider, panel edge and minor tick.
- **Field Edge** (`field`): edges of things you type into or press (inputs, ghost keys, crop marks) and major ticks; 3:1 against paper in both themes.

### Named Rules
**The One Job Rule.** Each role colour has exactly one meaning. Cyan never marks AI output; magenta never marks a control; amber never decorates. If a colour has no job on a surface, it does not appear.

**The Printed State Rule.** No state is carried by colour alone. Every role colour sits on a word: "In use", "Pilot", "Demo data", "Sent", "Not sent", "AI computes", "People decide".

**The Two Lightings Rule.** Every token has a Day and a Night value, and every surface is checked in both. Never style one theme with a raw colour or a `dark:` override that the other lacks; change the variable instead.

## Typography

**Display Font:** B612 (with ui-sans-serif, system-ui)
**Body Font:** Atkinson Hyperlegible Next Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** B612 Mono (with ui-monospace)

**Character:** B612 is a cockpit-display face, square-shouldered and plain; it sets headings, controls and figures in bold. Atkinson Hyperlegible Next is built for legibility and carries all reading text. B612 Mono in spaced capitals is the annunciator voice for labels, codes and status.

### Hierarchy
- **Display** (B612 700, 2.25rem rising to 3rem from 640px, line-height 1.08, tight tracking): the one page h1.
- **Headline** (B612 700, 1.875rem rising to 2.25rem from 768px, line-height 1.25, tight tracking): section h2 in the left four columns; system titles on the Products page. The closing offer uses a step down (1.5rem to 1.875rem).
- **Title** (B612 700, 1.125rem): card and list-row titles; capture-slot titles.
- **Control** (B612 700, 0.875rem, uppercase, 0.05em tracking): key labels, the display title strip, nav items (0.75rem, 0.1em tracking), "System page →" action links.
- **Lead** (Atkinson 400, 1.25rem rising to 1.5rem, line-height 1.375): interior page hero paragraph. The Home hero lead is body-sized, rising to 1.125rem, at line-height 1.625; section intros are 1.125rem at 1.625.
- **Body** (Atkinson 400, 1rem, line-height 1.625): paragraphs, max width 42rem; long-form legal and FAQ text up to 68ch.
- **Label** (B612 Mono 400, 0.75rem, uppercase, 0.1em tracking): annunciator labels, edge codes, SYS codes, readout lines ("Toronto · 30 min · NDA available"), form labels, status tags.

### Named Rules
**The Heading Carries Itself Rule.** No kicker or eyebrow label above a heading. An annunciator label names a field, a readout or a block of data; it never introduces a heading.

**The Readout Figures Rule.** B612 figures are tabular everywhere (`tnum` on every display-face element), so numbers line up like instrument readouts.

**The Codes Don't Break Rule.** Labels and codes ("SYS 05/08") wrap only at spaces, never inside a code.

## Layout

A 12-column grid inside a 72rem container (`max-w-6xl`, 16px side gutters); the navbar and footer use 80rem. Section headers put the heading in the left four columns and the intro in the right eight, where the section's content continues. Hero and system rows split five columns of text to seven of display.

Rhythm: sections at 80px vertical padding (96px from 768px), interior heroes 48 to 80px. Gaps: 6px between softkeys, 12px between keys, 16px between cards, 24px between columns, 40px between a text column and its display. A section break is a one-pixel `rule` border, not a background change; the one exception is the readout band and system index, which sit on `surface` between top and bottom rules.

Responsive: below 640px the Home display moves its softkeys to the top bezel as one horizontally scrolling row, so the screen and the keys share the first viewport, and the computed/decides trace drops below the keys. Below 1024px the nav collapses to a menu panel with numbered entries and the Day/Night selector. A "Book a call" key stays in the bar at every width.

## Elevation & Depth

Flat. There are no shadows, gradients or glows in either theme. Depth is conveyed the way an instrument panel does it: a `bezel` frame around a `glass` screen, each edged in a one-pixel `rule`, and tick scales on readouts and the footer's top edge. Tonal steps between paper, surface, bezel and glass do the layering.

### Named Rules
**The Frame Not Float Rule.** Things are set into the panel, never lifted off it. To separate a region, frame it (bezel around glass) or rule it; never shadow it.

**The No Bloom Rule.** Night is lit glass without glow. Bright role colours are text and fills, never light sources: no text-shadow, box-shadow halos or blurred colour fields.

## Shapes

One corner radius: 2px (`rounded-sm`) on keys, softkeys, tags, inputs, cards, frames and panels. Nothing is pill-shaped or circular. Borders are one pixel: `rule` for panels and dividers, `field` for things you type into or press, dashed `rule` for reserved slots ("To be published"). Recurring geometry: the tick scale (minor ticks every 8px, major every 40px), corner crop marks on capture slots, and a 16:10 screen aspect for every capture. Menu glyph strokes are square-capped.

## Components

### Buttons
Softkeys: square, bold, capitalised, and lit only when they are the action.
- **Shape:** 2px corners.
- **Primary (key):** cyan fill, on-cyan B612 Bold capitals at 0.875rem, 12px by 20px padding. One per view region, almost always "Book a free consultation".
- **Hover / Focus:** fill shifts to pressed cyan; focus is the global 2px cyan outline at 2px offset.
- **Secondary (key-ghost):** unlit softkey: transparent with a `field` edge and ink label; hover turns edge and label cyan.
- **Tertiary:** inline action links in B612 Bold capitals at 0.75rem, cyan, with a hidden-from-readers arrow ("System page →", "Try it live ↗").

### Chips (status tags)
- **Style:** a boxed word: one-pixel `currentColor` border, B612 Mono capitals at 0.75rem, 2px by 6px padding, 2px corners, text in its role colour.
- **State:** live ("In use", "Sent"), caution ("Pilot", "Beta"), warning ("Not sent", "Error 404"). The word is the state; the colour confirms it.

### Cards / Containers
- **Corner Style:** 2px.
- **Background:** `surface`, with a `glass` screen area on system cards.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** one-pixel `rule`; on a card link it turns cyan on hover.
- **Internal Padding:** 16px on system cards; 24 to 40px on the closing offer panel.

### Inputs / Fields
- **Style:** `glass` ground, one-pixel `field` edge, 2px corners, 10px by 12px padding; labels above in B612 Mono capitals.
- **Focus:** edge turns cyan with a 2px cyan ring at 30% opacity; the caret is cyan.
- **Error / Required:** required marks are red asterisks. Results appear above the form as a ruled box tinted 10% in its role colour with a status tag ("Sent" in green, "Not sent" in red), and receive focus.

### Navigation
- **Style:** a sticky 64px bar on paper; it gains a bottom rule once scrolled. Desktop items are B612 Bold capitals at 0.75rem with wide tracking, in body colour; hover and active turn cyan, and the active page gets a 2px cyan bar on the bar's bottom edge, like a selected display page.
- **Controls:** the Day/Night selector (a two-half segmented switch; the lit half is filled cyan) and a primary key sit at the right.
- **Mobile:** below 1024px, a "Book a call" key and a menu button; the menu panel lists items with mono index numbers (01 to 05) and the Day/Night selector under a "Display" label.

### Multi-function Display (signature)
The system display on Home, and the system frames on Products and product pages. A `bezel` frame (8 to 12px) holds a `glass` screen with a title strip (mono SYS code, B612 capitals title, status tag), a 16:10 screen, and a two-cell trace: "AI computes" in magenta beside "People decide" in cyan. On Home, eight softkeys in a 4 by 2 bank select the system (tabs pattern, arrow keys move); the selected key is filled cyan, reserved slots are dashed and read "To be published". Changing system wipes the screen in left to right (`clip-path` scan, 360ms, `cubic-bezier(0.16, 1, 0.3, 1)`), instant under reduced motion.

### Edge Code and Capture Slot
Every capture carries an edge code beneath it in B612 Mono capitals: "SYS 03 · SCR 01 · Demo data", with "Demo data" in amber. Until a real capture is supplied, a system may show a drawn **illustration** (`illustration: true` in `src/data/projects.ts`, SVGs in `public/projects/mock/`): its edge code reads "Illustration" in amber instead of "Demo data", Home tiles carry an "Illustration" tag, the image itself carries an "Illustrative mock-up · Sample data" mark, and its alt text says it is not a real screen. A system with neither shows a capture slot: `glass` ground, four `field` crop marks, "Screen capture", the system title and "Awaiting capture" in amber.

### Tick Scale
A one-pixel rule with minor ticks every 8px and major ticks every 40px. It sits above each figure in a readout row and along the top of the footer.

## Do's and Don'ts

### Do:
- **Do** give every role colour exactly one job: cyan for controls and people, magenta for AI-computed, green for live, amber for advisory, red for errors and required marks.
- **Do** print every state as a word, with the colour confirming it.
- **Do** use only the token names (`paper`, `surface`, `bezel`, `glass`, `ink`, `body`, `muted`, `rule`, `field`, `accent`, `computed`, `live`, `caution`, `warning`, `on-accent`) so one class works in Day and Night.
- **Do** check every surface in both themes, at 375px and desktop.
- **Do** put a labelled illustration or a capture slot where a system has no screen capture yet, and an edge code under every image.
- **Do** use the `key` and `key-ghost` softkeys for actions, `tag` for status, `annun` for labels, `link` for inline links and `ticks` for scales, without adding variants.
- **Do** keep every corner at 2px and every border at one pixel.
- **Do** keep `muted` as the lightest text colour.

### Don't:
- **Don't** put a kicker or eyebrow label above a heading.
- **Don't** use colour as the only signal of a state.
- **Don't** add shadows, gradients, glows, bloom or blurred colour fields, in either theme.
- **Don't** use raw Tailwind palette colours or hex values in page files.
- **Don't** use magenta for anything but what the AI computed, or cyan for AI output.
- **Don't** round corners beyond 2px or make pill or circular controls.
- **Don't** show a mock product screen without its "Illustration" labels; never present one as a capture.
- **Don't** set headings, controls or figures in anything but B612, or labels in anything but B612 Mono.
