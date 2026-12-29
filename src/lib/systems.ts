import type { CSSProperties } from "react";
import { projects, type Project } from "../data/projects";

// Two-digit codes for screens and steps: 0 -> "01". Never for products, which are not numbered.
export const sysCode = (index: number) => String(index + 1).padStart(2, "0");

// Each product in the collection has its own colour: --c-hue-1 to --c-hue-10 in src/index.css, in collection order.
// Set on a wrapper, it drives the `hue` Tailwind colour and the .hue-glow class inside it. Decoration only: never the
// colour of a word a visitor has to read.
export const hueStyle = (index: number) => ({ "--hue": `var(--c-hue-${(index % 10) + 1})` }) as CSSProperties;
export const hueFor = (project: Project) => hueStyle(projects.indexOf(project));

// A product's two-letter monogram: its `mark`, else the initials of its words ("Hey Markham" -> "HM"), else the
// capitals of a one-word CamelCase name ("CodeProvenance" -> "CP"), else its first two letters.
export const productMark = (project: Project) => {
  if (project.mark) return project.mark;
  const words = project.title.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !/^(and|of|the|for)$/i.test(w));
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  const caps = project.title.match(/[A-Z]/g) ?? [];
  if (caps.length >= 2) return caps[0] + caps[1];
  return project.title.slice(0, 2).toUpperCase();
};

// The product lives on its own site, so a product link always leaves this one
export const productHref = (project: Project) => project.liveUrl ?? "/";

// The sectors the collection serves, in the order their first product appears
export const sectors = [...new Set(projects.map((p) => p.sector))];

// The product behind Home's hero: the one with the capture marked `proof` (a result with its evidence). The featured
// product (`featured`) gets its own showcase on Home and Products.
export const proofProject = projects.find((p) => p.screenshots?.some((s) => s.proof));
export const featuredProject = projects.find((p) => p.featured) ?? proofProject;

export const phonesOf = (project?: Project) => (project?.screenshots ?? []).filter((s) => s.device === "phone");

// A stage's three phone screens: the product's proof capture in the middle, the screens either side of it beside it
export const stageShotsOf = (project?: Project) => {
  const phones = phonesOf(project);
  const i = phones.findIndex((s) => s.proof);
  if (i < 0) return null;
  return { left: phones[i - 1], centre: phones[i], right: phones[i + 1] };
};
// Whether a product opens its own page on the stage (it has the capture marked `proof`)
export const hasStage = (project: Project) => stageShotsOf(project) !== null;
