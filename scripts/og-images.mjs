// Renders the brand images in the site's Flight Deck style (the dark display theme):
//   public/og-image.png               site-wide share image (1200x630)
//   public/og/products/<slug>.png     share image for each product page (1200x630)
//   public/apple-touch-icon.png       iOS home-screen icon (180x180), from public/logo.svg
// Run by hand after changing the logo, the home page headline, or a product's title, sector or summary:
//   node scripts/og-images.mjs
// Needs Node 22.18+ (to import the .ts data) and Chrome; set CHROME=/path/to/chrome if it isn't google-chrome.
// Not part of the build, because the build environment has no browser. Commit the generated images.
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { projects } from "../src/data/projects.ts";

const root = path.resolve(import.meta.dirname, "..");
const chrome = process.env.CHROME ?? "google-chrome";
const fontUrl = (p) => pathToFileURL(path.join(root, "node_modules", p)).href;
const text = fontUrl("@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2");
const b612 = fontUrl("@fontsource/b612/files/b612-latin-700-normal.woff2");
const b612Mono = fontUrl("@fontsource/b612-mono/files/b612-mono-latin-400-normal.woff2");
const logoSvg = await fs.readFile(path.join(root, "public", "logo.svg"), "utf8");
const logo = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;
// The wordmark's first letter: the logo's A without its tile, at the capital height (as in src/components/Wordmark.tsx)
const logoA = `<svg viewBox="16 14 32 36.5" aria-hidden="true"><defs><linearGradient id="a" gradientUnits="userSpaceOnUse" x1="16" y1="14" x2="48" y2="50"><stop offset="0" stop-color="#4CD3EA"/><stop offset="1" stop-color="#9682FF"/></linearGradient></defs><path d="M19.5 47 L32 17.5 L44.5 47" fill="none" stroke="url(#a)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="38" r="4.6" fill="url(#a)"/></svg>`;

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Colours match the dark theme tokens in src/index.css
const shareCard = ({ label, title, titleSize, summary, footLeft, footRight = "" }) => `<!doctype html><html><head><style>
@font-face { font-family: Atkinson; src: url(${text}) format("woff2"); font-weight: 200 800; }
@font-face { font-family: B612; src: url(${b612}) format("woff2"); font-weight: 700; }
@font-face { font-family: "B612 Mono"; src: url(${b612Mono}) format("woff2"); font-weight: 400; }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #070B10; font-family: Atkinson; color: #E9EEF3; }
.wrap { position: absolute; inset: 24px; border: 1px solid #222D3A; border-radius: 3px; padding: 52px 66px; box-sizing: border-box; background: #0E141C; }
.brand { display: flex; align-items: baseline; font-family: Atkinson; font-size: 40px; font-weight: 700; letter-spacing: -.02em; line-height: 1; }
.brand svg { height: .67em; width: auto; margin-right: .03em; overflow: visible; }
.brand small { margin-left: 18px; font-family: "B612 Mono"; font-size: 17px; font-weight: 400; letter-spacing: .26em; text-transform: uppercase; color: #8794A2; }
.label { display: flex; align-items: center; gap: 16px; margin-top: 50px; font-family: "B612 Mono"; font-size: 21px; letter-spacing: .14em; text-transform: uppercase; color: #4CD3EA; }
h1 { font-family: B612; font-size: ${titleSize}px; line-height: 1.06; font-weight: 700; letter-spacing: -.02em; margin: 16px 0 26px; max-width: 1000px; text-wrap: balance; }
p { font-size: 27px; line-height: 1.4; color: #B3BFCB; margin: 0; max-width: 960px; }
.rule { position: absolute; left: 66px; right: 66px; bottom: 44px; display: flex; justify-content: space-between; border-top: 1px solid #222D3A; padding-top: 20px; font-family: "B612 Mono"; font-size: 19px; letter-spacing: .12em; text-transform: uppercase; color: #8794A2; }
</style></head><body><div class="wrap">
<div class="brand">${logoA}ydenAIT<small>Solutions</small></div>
<div class="label">${label}</div>
<h1>${escape(title)}</h1>
<p>${escape(summary)}</p>
<div class="rule"><span>${escape(footLeft)}</span><span>${escape(footRight)}</span></div>
</div></body></html>`;

// Full-bleed tile: iOS rounds the corners itself
const touchIcon = () => `<!doctype html><html><head><style>
body { margin: 0; width: 180px; height: 180px; overflow: hidden; background: #1D4ED8; }
img { display: block; width: 180px; height: 180px; }
</style></head><body><img src="data:image/svg+xml;base64,${Buffer.from(logoSvg.replace(/ rx="\d+"/, "")).toString("base64")}" alt=""></body></html>`;

const images = [
  {
    out: "public/og-image.png",
    size: [1200, 630],
    html: shareCard({
      label: "AI consulting, products and custom solutions",
      title: "AI that people can check, built to run every day",
      titleSize: 66,
      summary: "Grading, academic integrity and workload planning in higher education, plus AI for civic services and finance.",
      footLeft: "aydenait.com",
      footRight: "Toronto, Canada",
    }),
  },
  ...projects.filter((p) => p.productPage).map((p) => ({
    out: `public/og/products/${p.productPage.slug}.png`,
    size: [1200, 630],
    html: shareCard({
      label: escape(p.sector),
      title: p.title,
      titleSize: p.title.length > 24 ? 56 : 80,
      summary: p.summary,
      footLeft: `aydenait.com/products/${p.productPage.slug}`,
    }),
  })),
  { out: "public/apple-touch-icon.png", size: [180, 180], html: touchIcon() },
];

const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "og-"));
try {
  for (const [i, image] of images.entries()) {
    const html = path.join(tmp, `${i}.html`);
    const out = path.join(root, image.out);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(html, image.html);
    const result = spawnSync(chrome, [
      "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
      `--window-size=${image.size.join(",")}`, `--screenshot=${out}`, pathToFileURL(html).href,
    ], { stdio: "ignore" });
    if (result.status !== 0) throw new Error(`Chrome failed for ${image.out} (set CHROME=/path/to/chrome)`);
    console.log(`wrote ${image.out}`);
  }
} finally {
  await fs.rm(tmp, { recursive: true, force: true });
}
