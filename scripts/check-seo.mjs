// Validates the exported HTML, not a client-side reconstruction of page content.
import assert from "node:assert/strict";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { blogPath, blogPosts } from "../src/data/blog.ts";
import { publicPagePaths, privatePagePaths } from "../src/config/routes.ts";

const project = fileURLToPath(new URL("../", import.meta.url));
const root = join(project, "out");
const origin = "https://denizservis.az";
const indexable = process.env.SEO_EXPECT_INDEXABLE !== "false";
const expectedPublic = [...publicPagePaths];
const blogPaths = ["/blog", ...blogPosts.map(blogPath)];
const paths = [...expectedPublic, ...privatePagePaths, ...blogPaths];
const fileFor = (path) => path === "/" ? "index.html" : `${path.slice(1)}.html`;
const decode = (text) => text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)));
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]));
const pages = new Map();
for (const path of paths) {
  const html = await readFile(join(root, fileFor(path)), "utf8");
  const content = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
  pages.set(path, { html, content, ids: new Set([...content.matchAll(/\bid="([^"]+)"/g)].map((m) => decode(m[1]))) });
}

const results = [];
const graph = new Map(paths.map(path => [path, new Set()]));
const titles = new Set(), descriptions = new Set();
let linksChecked = 0, imagesChecked = 0;
for (const [path, { html, content, ids }] of pages) {
  assert.match(html, /<html\b[^>]*lang="az"/);
  assert.equal((content.match(/<h1\b/g) || []).length, 1, `${path}: one H1`);
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
  assert.ok(title && !titles.has(title), `${path}: unique title`); titles.add(title);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => attrs(m[0]));
  const description = meta.find((m) => m.name === "description")?.content;
  assert.ok(description && !descriptions.has(description), `${path}: unique description`); descriptions.add(description);
  assert.ok(meta.some((m) => m.name === "viewport" && m.content.includes("width=device-width")));
  assert.ok(meta.some((m) => m.name === "format-detection" && m.content.includes("telephone=no")), `${path}: iOS automatic phone detection disabled; explicit tel links retained`);
  const canonical = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => attrs(m[0])).filter((a) => a.rel === "canonical");
  assert.equal(canonical.length, 1, `${path}: one canonical`);
  assert.equal(new URL(canonical[0].href).href, new URL(origin + path).href, `${path}: canonical origin`);
  const shouldIndex = indexable && path !== "/mexfilik";
  const robots = meta.filter((m) => m.name === "robots").map((m) => m.content).join(",");
  assert.equal(robots.includes("noindex"), !shouldIndex, `${path}: robots`);
  assert.ok(meta.some((m) => m.property === "og:url" && new URL(m.content).href === new URL(origin + path).href));
  assert.ok(meta.some((m) => m.property === "og:title" && m.content === title));
  assert.ok(meta.some((m) => m.property === "og:locale" && m.content === "az_AZ"));
  assert.ok(meta.some((m) => m.name === "twitter:card" && m.content === "summary_large_image"));
  assert.ok(!content.includes("ServisPlus"), `${path}: branding`);
  assert.ok(content.includes("+994 70 552 20 21"), `${path}: international business phone display`);
  assert.ok(!content.includes("070 552 20 21"), `${path}: no old local phone display`);
  assert.ok(!content.includes('class="mobile-action-bar"'));
  assert.ok(content.includes('class="floating-whatsapp"'));
  assert.equal(ids.size, [...content.matchAll(/\bid="([^"]+)"/g)].length, `${path}: no duplicate IDs`);

  for (const match of content.matchAll(/<a\b[^>]*>/g)) {
    const a = attrs(match[0]);
    if (!a.href || /^(tel:|mailto:)/.test(a.href)) continue;
    const url = new URL(a.href, origin + path);
    if (url.origin !== origin) continue;
    const destination = pages.get(url.pathname);
    graph.get(path).add(url.pathname);
    assert.ok(destination, `${path}: unknown internal link ${a.href}`);
    if (url.hash) assert.ok(destination.ids.has(decodeURIComponent(url.hash.slice(1))), `${path}: broken anchor ${a.href}`);
    linksChecked++;
  }
  for (const match of content.matchAll(/<img\b[^>]*>/g)) {
    const image = attrs(match[0]);
    assert.ok(Object.hasOwn(image, "alt"), `${path}: image alt missing`);
    assert.ok(image.width && image.height || match[0].includes("position:absolute"), `${path}: image geometry missing`);
    if (image.src?.startsWith("/")) assert.ok((await stat(join(root, image.src))).size > 0, image.src);
    for (const candidate of (image.srcSet ?? "").split(",")) {
      const src = candidate.trim().split(/\s+/)[0];
      if (src?.startsWith("/")) assert.ok((await stat(join(root, src))).size > 0, `${path}: missing srcset ${src}`);
    }
    imagesChecked++;
  }
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"] || []);
  if (path !== "/mexfilik") {
    assert.ok(nodes.some((n) => n["@type"] === "Organization" && n.contactPoint?.telephone === "+994705522021"));
    assert.ok(!nodes.some((n) => ["LocalBusiness", "AggregateRating", "Review", "VideoObject"].includes(n["@type"])));
    const knownIds = new Set(nodes.map((node) => node["@id"]).filter(Boolean));
    assert.equal(knownIds.size, nodes.filter(node => node["@id"]).length, `${path}: duplicate schema entity IDs`);
    function checkReferences(value) {
      if (!value || typeof value !== "object") return;
      if (Object.keys(value).length === 1 && value["@id"]) assert.ok(knownIds.has(value["@id"]), `${path}: unresolved schema reference ${value["@id"]}`);
      for (const child of Object.values(value)) checkReferences(child);
    }
    nodes.forEach(checkReferences);
    for (const node of nodes.filter((node) => node["@type"] === "Service")) assert.ok(knownIds.has(node.provider?.["@id"]));
    const faq = nodes.find((n) => n["@type"] === "FAQPage");
    if (faq) for (const item of faq.mainEntity) { assert.ok(content.includes(item.name)); assert.ok(content.includes(item.acceptedAnswer.text)); }
  }
  const scriptFiles = [...new Set([...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map((m) => m[1]))].filter((src) => src.startsWith("/_next/"));
  for (const match of content.matchAll(/<link\b[^>]*>/g)) {
    const link = attrs(match[0]);
    if (["stylesheet", "preload"].includes(link.rel) && link.href?.startsWith("/")) assert.ok((await stat(join(root, link.href))).size > 0, `${path}: missing ${link.href}`);
  }
  for (const tag of [...content.matchAll(/<(?:a|link|img)\b[^>]*>/g)]) {
    const attr = attrs(tag[0]);
    for (const value of [attr.href, attr.src]) assert.ok(!value || !/https?:\/\/(?:localhost|127\.0\.0\.1|[^/]*\.pages\.dev)(?=[:/]|$)/.test(value), `${path}: non-production URL`);
  }
  let jsBytes = 0, gzipBytes = 0;
  for (const src of scriptFiles) { const data = await readFile(join(root, decodeURIComponent(src))); jsBytes += data.length; gzipBytes += gzipSync(data).length; }
  results.push({ path, title, canonical: canonical[0].href, indexable: shouldIndex, h1: 1, schemaTypes: nodes.map((n) => n["@type"]), jsBytes, gzipBytes });
}
const visited = new Set(["/"]), queue = ["/"];
while (queue.length) for (const target of graph.get(queue.shift())) if (!visited.has(target)) { visited.add(target); queue.push(target); }
for (const path of [...expectedPublic, ...blogPaths]) assert.ok(visited.has(path), `${path}: orphan page, no crawlable path from homepage`);
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]));
assert.deepEqual([...locations].sort(), indexable ? [...expectedPublic, ...blogPaths].map((path) => origin + path).sort() : []);
assert.equal(new Set(locations).size, locations.length, "No duplicate sitemap URLs");
assert.match(sitemap, /<urlset\s+xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
for (const location of locations) assert.equal(new URL(location).origin, origin);
const robots = await readFile(join(root, "robots.txt"), "utf8");
assert.ok(robots.includes("Allow: /"));
assert.ok(!robots.includes("Disallow: /\n"));
assert.equal(robots.includes(`Sitemap: ${origin}/sitemap.xml`), indexable);
const notFound = await readFile(join(root, "404.html"), "utf8");
assert.ok(notFound.includes("Səhifə tapılmadı"));
assert.match(notFound, /name="robots" content="[^"]*noindex/);
assert.equal(await stat(join(root, "api")).catch(() => null), null);
const headers = await readFile(join(root, "_headers"), "utf8");
assert.ok(headers.includes("X-Robots-Tag: noindex"));
assert.match(headers, /\/sitemap\.xml\n\s+Content-Type: application\/xml; charset=utf-8/);
assert.ok((await stat(join(root, "icon.svg"))).isFile());

const httpResults = [];
if (process.env.SEO_TEST_BASE_URL) {
  const base = new URL(process.env.SEO_TEST_BASE_URL);
  assert.ok(["localhost", "127.0.0.1"].includes(base.hostname), "HTTP validation is local-only; no production probing");
  for (const path of [...paths, "/sitemap.xml", "/robots.txt", "/seo-test-missing-page"]) {
    const response = await fetch(new URL(path, base), { redirect: "manual" });
    assert.equal(response.status, path === "/seo-test-missing-page" ? 404 : 200, path);
    httpResults.push({ path, status: response.status });
  }
}
const report = { generatedAt: new Date().toISOString(), environment: indexable ? "production-export-local-test" : "preview-export-local-test", linksChecked, imagesChecked, pages: results, httpResults, lighthouse: "not measured", fieldCoreWebVitals: "not available", externalSchemaValidators: "pending public staging/manual validation" };
await mkdir(join(project, "qa"), { recursive: true });
await writeFile(join(project, indexable ? "qa/seo-validation.json" : "qa/seo-validation-preview.json"), JSON.stringify(report, null, 2));
console.log(`SEO QA passed: ${pages.size} pages, ${linksChecked} internal links, ${imagesChecked} image elements, metadata, HTML, schema, sitemap, robots, 404 and preview headers.`);
console.log(JSON.stringify(results.map(({ path, jsBytes, gzipBytes }) => ({ path, jsBytes, gzipBytes })), null, 2));
