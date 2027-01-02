import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render } from "../src/entry-server";
import { projects } from "../src/data/projects";
import { roles } from "../src/data/careers";

// Every route is prerendered from the sitemap, so the sitemap is the list of pages that must work
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/www\.aydenait\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");

const titleOf = (headTags: string) => headTags.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";

describe("pages", () => {
  it.each(routes)("%s renders with its own title and canonical URL", (route) => {
    const { html, headTags } = render(route);
    expect(titleOf(headTags)).not.toMatch(/404/);
    expect(html).toContain("<h1");
    const canonical = route === "/" ? "https://www.aydenait.com" : `https://www.aydenait.com${route}`;
    expect(headTags).toMatch(new RegExp(`<link rel="canonical" href="${canonical}/?"`));
  });

  // Longer ones are cut off in search results (about 60 characters for a title, 160 for a description)
  it.each(routes)("%s has a title and description that fit a search result", (route) => {
    const { headTags } = render(route);
    const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
    const title = decode(titleOf(headTags));
    const description = decode(headTags.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
    expect(title.length, `${route}: ${title}`).toBeLessThanOrEqual(60);
    expect(description.length, `${route}: ${description}`).toBeGreaterThan(50);
    expect(description.length, `${route}: ${description}`).toBeLessThanOrEqual(160);
  });

  it("gives every page a different title", () => {
    const titles = routes.map((route) => titleOf(render(route).headTags));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("points every page's share image at a file that exists", () => {
    for (const route of routes) {
      const image = render(route).headTags.match(/property="og:image" content="https:\/\/www\.aydenait\.com([^"]+)"/)?.[1];
      expect(image, route).toBeDefined();
      expect(existsSync(new URL(`../public${image}`, import.meta.url)), `${route} -> ${image}`).toBe(true);
    }
  });

  // Copy uses typographic apostrophes and quotes (’ “ ”); a straight one in visible text means one slipped in
  it.each(routes)("%s has no straight quotes in its visible text or title", (route) => {
    const { html, headTags } = render(route);
    const text = html
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, " ")
      .replace(/<[^>]+>/g, " ");
    const title = titleOf(headTags);
    const description = headTags.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    for (const part of [text, title, description]) {
      const straight = part.match(/.{0,30}(?:'|&#x27;|&#39;|"|&quot;).{0,30}/);
      expect(straight?.[0], route).toBeUndefined();
    }
  });

  it.each(["/nope", "/careers/nope", "/products", "/services", "/contact", "/faq"])("%s shows the 404 page", (route) => {
    expect(titleOf(render(route).headTags)).toMatch(/404/);
  });
});

describe("content data", () => {
  it("has no duplicate sitemap entries", () => {
    expect(new Set(routes).size).toBe(routes.length);
  });

  // Each role page is prerendered from the sitemap, so a role missing from it would 404 on Vercel
  it("lists every open role in the sitemap, and links to it from Careers", () => {
    const { html } = render("/careers");
    for (const role of roles) {
      expect(routes, role.slug).toContain(`/careers/${role.slug}`);
      expect(html).toContain(`href="/careers/${role.slug}"`);
    }
    expect(routes.filter((r) => r.startsWith("/careers/"))).toHaveLength(roles.length);
  });

  it("shows one product, and sends its links to the product’s own site", () => {
    expect(projects).toHaveLength(1);
    const { html } = render("/");
    expect(html).toContain('href="https://heymarkham.aydenait.com"');
    expect(html).toContain('href="/municipalities"');
  });

  // The company is a software product company: no consulting or services language on any page
  it.each(routes)("%s never describes the company as a consultancy or agency", (route) => {
    const { html, headTags } = render(route);
    expect(html + headTags).not.toMatch(/consult|outsourc|\bagency\b|\bclients?\b|bespoke|statement of work|professional services|services (company|firm)|custom AI solutions|engagement/i);
  });
});

describe("error fallback", () => {
  it("shows a generic message with a reference ID instead of a blank page", async () => {
    const { renderToString } = await import("react-dom/server");
    const { default: ErrorBoundary } = await import("../src/components/ErrorBoundary");
    const Broken = () => {
      throw new Error("internal detail");
    };
    // renderToString doesn't run error boundaries, so check the fallback state directly
    const boundary = new ErrorBoundary({ children: <Broken /> });
    boundary.state = ErrorBoundary.getDerivedStateFromError();
    const html = renderToString(<>{boundary.render()}</>);
    expect(html).toContain("Something went wrong");
    expect(html).toMatch(/Reference: <!-- -->[0-9a-z-]+/);
    expect(html).not.toContain("internal detail");
  });
});

describe("policy pages", () => {
  it("lists every section in the policy pages' contents", () => {
    for (const route of ["/privacy", "/terms", "/security", "/accessibility"]) {
      const { html } = render(route);
      const sections = [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
      expect(sections.length, route).toBeGreaterThan(3);
      for (const id of sections) expect(html, `${route}#${id}`).toContain(`href="#${id}"`);
    }
  });

  it("links only to sections that exist on the target page", () => {
    const pages = routes.map((route) => ({ route, html: render(route).html }));
    for (const { route, html } of pages) {
      for (const [, path, id] of html.matchAll(/href="(\/[a-z/-]*)#([a-z0-9-]+)"/g)) {
        const target = pages.find((p) => p.route === path);
        expect(target, `${route} -> ${path}#${id}`).toBeDefined();
        expect(target!.html, `${route} -> ${path}#${id}`).toContain(`id="${id}"`);
      }
    }
  });

  it("keeps security.txt current", () => {
    const txt = readFileSync(new URL("../public/.well-known/security.txt", import.meta.url), "utf8");
    expect(txt).toMatch(/^Contact: mailto:/m);
    const expires = txt.match(/^Expires: (.+)$/m)?.[1];
    expect(expires).toBeDefined();
    // Renew at least 30 days ahead, so a deploy never publishes an expired file
    expect(new Date(expires!).getTime() - Date.now()).toBeGreaterThan(30 * 24 * 3600 * 1000);
  });
});
