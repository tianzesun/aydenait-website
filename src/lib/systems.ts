import type { Project } from "../data/projects";

// Release status as a boxed word: amber for a stage (Pilot, Beta), green for platforms in use.
// AlphOpt has no public status, so it shows none (PRODUCT.md).
export const statusOf = (p: Project): { label: string; tone: "caution" | "live" } | null =>
  p.stage ? { label: p.stage, tone: "caution" } : p.sector === "Higher education" ? { label: "In use", tone: "live" } : null;

// Two-digit codes for systems, steps and list items: 0 -> "01"
export const sysCode = (index: number) => String(index + 1).padStart(2, "0");
