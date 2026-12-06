// Renders the brand images in the site's light editorial style:
//   public/og-image.png               site-wide share image (1200x630)
//   public/og/products/<slug>.png     share image for each product page (1200x630)
//   public/apple-touch-icon.png       iOS home-screen icon (180x180), from public/logo.svg
// Run by hand after changing the logo, the home page headline, or a product's title, sector, stage or summary:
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
const fontUrl = (p) => pathToFileURL(path.join(root, "node_modules/@fontsource-variable", p)).href;
const inter = fontUrl("inter/files/inter-latin-wght-normal.woff2");
const serif = fontUrl("source-serif-4/files/source-serif-4-latin-wght-normal.woff2");
const logoSvg = await fs.readFile(path.join(root, "public", "logo.svg"), "utf8");
const logo = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Colours match the tokens in tailwind.config.js
const shareCard = ({ label, title, titleSize, summary, footLeft, footRight = "" }) => `<!doctype html><html><head><style>
@font-face { font-family: Inter; src: url(${inter}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: "Source Serif"; src: url(${serif}) format("woff2"); font-weight: 200 900; }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #F7F7F5; font-family: Inter; color: #0E1726; }
.wrap { position: absolute; inset: 0; padding: 76px 90px; box-sizing: border-box; }
.brand { display: flex; align-items: center; gap: 18px; font-size: 30px; font-weight: 700; letter-spacing: -.01em; }
.label { display: flex; align-items: center; gap: 14px; margin-top: 54px; font-size: 24px; font-weight: 500; color: #1D4ED8; }
.stage { font-size: 19px; font-weight: 600; padding: 3px 14px; border-radius: 999px; border: 1px solid rgba(107,78,0,.2); background: #FBEFC4; color: #6B4E00; }
h1 { font-family: "Source Serif"; font-size: ${titleSize}px; line-height: 1.04; font-weight: 600; letter-spacing: -.015em; margin: 14px 0 26px; max-width: 1000px; text-wrap: balance; }
p { font-size: 28px; line-height: 1.4; color: #3B4657; margin: 0; max-width: 960px; }
.rule { position: absolute; left: 90px; right: 90px; bottom: 64px; display: flex; justify-content: space-between; border-top: 1px solid #DDE0E4; padding-top: 22px; font-size: 22px; color: #5F6B7C; }
</style></head><body><div class="wrap">
<div class="brand"><img src="${logo}" width="60" height="60" alt="">AydenAIT Solution</div>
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
      label: "AI products and custom AI solutions",
      title: "AI that people can check, built to run every day",
      titleSize: 76,
      summary: "Grading, academic integrity and workload planning in higher education, plus AI for civic services and finance.",
      footLeft: "aydenait.com",
      footRight: "Toronto, Canada",
    }),
  },
  ...projects.filter((p) => p.productPage).map((p) => ({
    out: `public/og/products/${p.productPage.slug}.png`,
    size: [1200, 630],
    html: shareCard({
      label: escape(p.sector) + (p.stage ? ` <span class="stage">${escape(p.stage)}</span>` : ""),
      title: p.title,
      titleSize: p.title.length > 24 ? 64 : 88,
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
