// Writes a static HTML file per route after `vite build` (client) and `vite build --ssr` (server).
// Routes come from public/sitemap.xml, plus 404.html, which Vercel serves for unknown URLs.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

let template = await fs.readFile(path.join(dist, "index.html"), "utf8");

// Inline the stylesheet (about 7 KB gzipped) so the first paint doesn't wait for a separate CSS request.
// CSP allows it (style-src 'unsafe-inline'). Font URLs in the CSS are absolute, so they still resolve.
const STYLESHEET = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/;
const cssHref = template.match(STYLESHEET)?.[1];
if (!cssHref) throw new Error("dist/index.html has no stylesheet link to inline");
const css = await fs.readFile(path.join(dist, cssHref), "utf8");
template = template.replace(STYLESHEET, () => `<style>${css}</style>`);

// Preload the Latin subsets of the faces every page uses (Atkinson Hyperlegible Next for text, B612 bold for headings, B612 Mono for
// labels); otherwise the browser finds them only after parsing the CSS. The heading face matters most: every page
// opens with a large h1, and a late swap from the fallback face rewraps it and pushes the page down.
const assets = await fs.readdir(path.join(dist, "assets"));
const preloadFonts = [/^atkinson-hyperlegible-next-latin-wght-normal-.*\.woff2$/, /^b612-latin-700-normal-.*\.woff2$/, /^b612-mono-latin-400-normal-.*\.woff2$/].map((pattern) => {
  const file = assets.find((f) => pattern.test(f));
  if (!file) throw new Error(`Font matching ${pattern} not found in dist/assets`);
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`;
});
template = template.replace("</head>", `${preloadFonts.join("\n")}\n</head>`);
const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const sitemap = await fs.readFile(path.join(root, "public", "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/aydenait\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
if (routes.length === 0) throw new Error("No routes found in public/sitemap.xml");

// "/" -> index.html, "/services" -> services.html (vercel.json cleanUrls serves /services from services.html)
const pages = routes.map((route) => [route, route === "/" ? "index.html" : `${route.slice(1)}.html`]);
pages.push(["/404", "404.html"]);

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*<!-- seo:end -->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error("dist/index.html is missing the seo:start/seo:end markers or the empty root div");
}

for (const [route, file] of pages) {
  const { html, headTags } = render(route);
  const page = template.replace(SEO_BLOCK, headTags).replace(ROOT_DIV, `<div id="root">${html}</div>`);
  await fs.mkdir(path.dirname(path.join(dist, file)), { recursive: true });
  await fs.writeFile(path.join(dist, file), page);
  console.log(`prerendered ${route} -> dist/${file}`);
}

await fs.rm(ssrDir, { recursive: true, force: true });
