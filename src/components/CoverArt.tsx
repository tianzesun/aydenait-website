import type { ReactNode } from "react";
import type { Project } from "../data/projects";
import { productMark } from "../lib/systems";
import type { GlyphName } from "./ProductGlyph";

// The artwork on each product's cover: an abstract composition of what the product does, drawn in the cover's stock
// colour and black ink over the product's own colour field (the field itself is the .cover-art box behind it).
// One composition per glyph in src/components/ProductGlyph.tsx; a product without one gets its monogram, set large
// and cropped, so a new product has a cover from its data alone. Decorative: the cover names the product.
const S = "rgb(var(--c-stock))";
const K = "rgb(var(--c-stock-ink))";

// Rows of code: [x, y, length] for each line of a block
const codeLines = (x: number, lengths: number[]) => lengths.map((len, i) => [x, 52 + i * 22, len] as const);

const art: Record<GlyphName, ReactNode> = {
  // Workload against the department norm: bars of teaching load, the part past the norm in ink
  workload: (
    <>
      {[148, 226, 182, 290, 118, 252, 204, 312, 164].map((len, i) => {
        const y = 34 + i * 26;
        const norm = 236;
        return (
          <g key={y}>
            <rect x="0" y={y} width={Math.min(len, norm)} height="16" fill={S} />
            {len > norm && <rect x={norm} y={y} width={len - norm} height="16" fill={K} />}
          </g>
        );
      })}
      <path d="M236 14v272" stroke={S} strokeWidth="2" strokeDasharray="3 7" />
    </>
  ),
  // Two submissions side by side, the matching lines joined across the gap
  provenance: (
    <>
      {[...codeLines(36, [104, 72, 128, 88, 56, 116, 96, 64, 120, 80]), ...codeLines(246, [92, 120, 68, 108, 84, 124, 60, 100, 76, 112])].map(([x, y, len]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={len} height="9" fill={S} opacity="0.9" />
      ))}
      {[
        [140, 56.5, 246, 100.5],
        [164, 122.5, 246, 166.5],
        [152, 210.5, 246, 232.5],
      ].map(([x1, y1, x2, y2]) => (
        <path key={y1} d={`M${x1} ${y1}C${x1 + 50} ${y1} ${x2 - 50} ${y2} ${x2} ${y2}`} fill="none" stroke={K} strokeWidth="2.5" />
      ))}
      <circle cx="200" cy="150" r="15" fill={K} />
    </>
  ),
  // A rubric: criteria by levels, the awarded level of each filled, one criterion being checked
  rubric: (
    <>
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => {
          const awarded = [3, 4, 2, 5, 1][row];
          const filled = col < awarded;
          return (
            <rect
              key={`${row}-${col}`}
              x={34 + col * 56}
              y={28 + row * 50}
              width="46"
              height="40"
              fill={filled ? S : "none"}
              stroke={S}
              strokeWidth="2"
              opacity={filled ? 1 : 0.55}
            />
          );
        }),
      )}
      <path d="m238 182 16 16 30-34" fill="none" stroke={K} strokeWidth="7" strokeLinecap="square" />
    </>
  ),
  // An exam hall: rows of seats with an aisle, the front of the room, one student's seat
  seating: (
    <>
      <rect x="120" y="22" width="160" height="10" fill={S} />
      {[0, 1, 2, 3, 4, 5].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => {
          const cx = 38 + col * 34 + (col > 4 ? 16 : 0);
          const cy = 70 + row * 38;
          const seated = (row * 7 + col * 3) % 5 !== 0;
          const theirs = row === 3 && col === 6;
          return theirs ? (
            <circle key={`${row}-${col}`} cx={cx} cy={cy} r="12" fill={K} />
          ) : (
            <circle key={`${row}-${col}`} cx={cx} cy={cy} r="9" fill={seated ? S : "none"} stroke={S} strokeWidth="2" />
          );
        }),
      )}
    </>
  ),
  // An option's payoff: flat, then rising past break-even, over a faint grid
  payoff: (
    <>
      {[60, 120, 180, 240, 300, 360].map((x) => (
        <path key={x} d={`M${x} 0v300`} stroke={S} strokeWidth="1" opacity="0.3" />
      ))}
      {[50, 100, 150, 200, 250].map((y) => (
        <path key={y} d={`M0 ${y}h400`} stroke={S} strokeWidth="1" opacity="0.3" />
      ))}
      <path d="M0 214C120 214 170 206 214 176S300 92 400 40" fill="none" stroke={S} strokeWidth="2.5" strokeDasharray="6 8" opacity="0.8" />
      <path d="M0 232h196L400 34" fill="none" stroke={S} strokeWidth="12" strokeLinejoin="miter" />
      <circle cx="214" cy="214" r="14" fill={K} />
      <circle cx="214" cy="214" r="26" fill="none" stroke={K} strokeWidth="2.5" />
    </>
  ),
  // A path through onboarding, station by station, to the first tutorial
  path: (
    <>
      <path d="M-10 262C90 262 70 176 160 176S228 92 300 92 352 34 410 34" fill="none" stroke={S} strokeWidth="14" />
      {[
        [40, 258],
        [118, 196],
        [196, 160],
        [262, 98],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="13" fill={S} stroke={K} strokeWidth="4" />
      ))}
      <circle cx="350" cy="50" r="22" fill={K} />
    </>
  ),
  // A row of doors, one open and lit: the welcome
  welcome: (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 26 + i * 74;
        const open = i === 2;
        return (
          <g key={x}>
            <path d={`M${x} 280V90a28 28 0 0 1 56 0v190`} fill={open ? S : "none"} stroke={S} strokeWidth="3" />
            {open && <circle cx={x + 44} cy="190" r="5" fill={K} />}
          </g>
        );
      })}
      <path d="M148 280h56l70 20H78z" fill={S} opacity="0.45" />
      <path d="M0 280h400" stroke={S} strokeWidth="3" />
    </>
  ),
  // A term calendar: taken slots hatched, the slot that suits everyone in ink
  slot: (
    <>
      <defs>
        <pattern id="cover-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v8" stroke={S} strokeWidth="3" />
        </pattern>
      </defs>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4, 5, 6].map((col) => {
          const x = 24 + col * 51;
          const y = 40 + row * 60;
          const taken = (row * 5 + col * 2) % 3 === 0;
          const chosen = row === 2 && col === 4;
          return (
            <rect
              key={`${row}-${col}`}
              x={x}
              y={y}
              width="43"
              height="50"
              fill={chosen ? K : taken ? "url(#cover-hatch)" : "none"}
              stroke={chosen ? K : S}
              strokeWidth="2"
            />
          );
        }),
      )}
      <rect x="24" y="14" width="349" height="12" fill={S} />
    </>
  ),
  // An answer whose every line cites the official page it came from: each citation joined to its source
  answer: (
    <>
      <path d="M26 34h216v150H104l-38 32v-32H26z" fill={S} />
      {[62, 98, 134].map((y, i) => (
        <g key={y}>
          <rect x="48" y={y} width={[150, 128, 104][i]} height="12" fill="rgb(var(--hue))" />
          <rect x={[206, 184, 160][i]} y={y - 2} width="16" height="16" fill={K} />
        </g>
      ))}
      {[0, 1, 2].map((i) => {
        const y = 52 + i * 66;
        return (
          <g key={i}>
            <path d={`M${[222, 200, 176][i]} ${[68, 104, 140][i]}C270 ${[68, 104, 140][i]} 262 ${y + 24} 290 ${y + 24}`} fill="none" stroke={K} strokeWidth="2.5" />
            <rect x="290" y={y} width="84" height="48" fill="none" stroke={S} strokeWidth="3" />
            <rect x="302" y={y + 12} width="46" height="7" fill={S} />
            <rect x="302" y={y + 27} width="60" height="5" fill={S} opacity="0.6" />
          </g>
        );
      })}
    </>
  ),
};

const CoverArt = ({ project, className = "" }: { project: Project; className?: string }) => (
  <svg
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    {project.glyph ? (
      art[project.glyph]
    ) : (
      <text x="-12" y="292" fill={S} fontSize="300" fontWeight="800" letterSpacing="-18" style={{ fontStretch: "125%" }} className="font-display">
        {productMark(project)}
      </text>
    )}
  </svg>
);

export default CoverArt;
