---
name: AydenAIT Solutions
description: Stage. A dark stage for Hey Markham, the AI city assistant where people decide, with editorial calm for the reading.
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
  product-mark:
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    size: "44px"
  navbar:
    backgroundColor: "{colors.paper}"
    height: "64px"
---

# Design System: AydenAIT Solutions

<!-- impeccable:design-map -->
Name: AydenAIT Solutions
Colors: primary: accent #08687F; secondary: glow #6352E6; tertiary: computed #A1197F; neutral: paper #FAFAFA; collection: hue-1 #6366F1; primary: accent-strong #054B5C; primary: night-accent #4CD3EA (+37 more in the sidecar)
Fonts: Mona Sans Variable (hero, display, headline, title, lead, body, label)
Spacing: gutter 16px, gutter-sm 24px, grid-gap 16px, section-tight 64px, section-tight-md 96px, section 96px, section-md 128px, container 1152px
Radius: lg 8px, xl 12px, 2xl 16px, 3xl 24px, full 9999px
North Star: "Stage"
Rules:
- The One Job Rule. Magenta means what the AI computed; green, amber and red each have one job.
- The Printed State Rule. A role colour always sits on a word ("AI computes", "Illustration", "Sent"); colour is never the only signal.
- The Logo Violet Rule. The `glow` token appears only inside the Wordmark's gradient.
- The Hue Is Not Text Rule. A collection hue tints marks, glows, dots and edges; a word a visitor must read is never set in it.
- The Two Lightings Rule. Every colour token has a Day and a Night value, and every change must work in both themes.
- The Pinned Lighting Rule. A section that must look the same in both themes pins it: `.scheme-night` (heroes via `PageHero`, the closing offer, the footer, the navbar at the top of a page) or `.scheme-day` (a light section whatever the theme).
- (+7 more)
Don't:
- Don't add eyebrows or kickers above headings, or decorative section numbers.
- Don't use gradient text, purple-blue glows or the `glow` token outside the logo.
- Don't add drop shadows.
- Don't set Geist Mono on headings, navigation or prose.
- Don't number products ("No. 05", big numerals, "05 / 07") or give them a release status ("In use", "Pilot", "Beta").
- Don't colour readable text with a collection hue.
- Don't hard-code colours or use raw palette colours (`gray-*`, `blue-*`, `white`, `black`) in page files.
- Don't show client logos, testimonials, figures or screens that are not approved and in the data; show the sectors instead of a logo wall.
- Don't build a wall of equal cards or stack identical-looking sections.
- Don't create new button styles or use unicode arrows as icons.
Map: src/data/projects.ts
Map: src/index.css
Full: .impeccable/design-full.md (read a section when you need its detail)
