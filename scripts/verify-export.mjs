// Checks the exported HTML: titles, H1, descriptions, canonicals, hreflang, links, images, leftovers of the old shop, redirects.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { gone, productIds, simple } from "./redirects.data.mjs";
import { resolveFile, resolveRedirect } from "./serve-out.mjs";
const SITE = "https://www.moroccobeautyproducts.com";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const html = walk("out").filter((f) => f.endsWith(".html") && !/(^|\/)(404|_not-found)/.test(relative("out", f)));
const errors = [], pages = new Map();
const one = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
for (const f of html) {
  const s = readFileSync(f, "utf8");
  let path = "/" + relative("out", f).replace(/\\/g, "/").replace(/\.html$/, "");
  if (path === "/index") path = "/";
  const text = dec(s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " "));
  pages.set(path, {
    s, title: dec(one(s, /<title>([^<]*)<\/title>/g)[0] ?? ""), titles: one(s, /<title>([^<]*)<\/title>/g).length, h1: one(s, /<h1[^>]*>([\s\S]*?)<\/h1>/g).map((x) => dec(x.replace(/<[^>]+>/g, ""))),
    desc: dec(one(s, /<meta name="description" content="([^"]*)"/g)[0] ?? ""), canon: one(s, /<link rel="canonical" href="([^"]*)"/g)[0], lang: one(s, /<html lang="([^"]*)"/g)[0], dir: one(s, /<html[^>]* dir="([^"]*)"/g)[0],
    alts: Object.fromEntries([...s.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/gi)].map((m) => [m[1], m[2]])), ids: new Set(one(s, / id="([^"]*)"/g)),
    links: [...new Set(one(s, /<a [^>]*?href="([^"]*)"/g).map(dec))], imgs: [...new Set(one(s, /<img [^>]*?src="([^"]*)"/g))], noAlt: (s.match(/<img (?![^>]*\balt=)[^>]*>/g) ?? []).length, words: text.split(/\s+/).length,
  });
}
const strip = (u) => u.replace(SITE, "") || "/";
const seenT = new Map(), seenD = new Map();
for (const [p, d] of pages) {
  const e = (m) => errors.push(`${p}: ${m}`);
  if (d.titles !== 1 || !d.title) e("title missing or repeated");
  if (d.h1.length !== 1 || !d.h1[0].trim()) e(`${d.h1.length} h1`);
  if (!d.desc) e("no description");
  const lang = p.startsWith("/fr") && !p.startsWith("/free") ? "fr" : /^\/ar(\/|$)/.test(p) ? "ar" : "en";
  if (d.lang !== lang || d.dir !== (lang === "ar" ? "rtl" : "ltr")) e("lang or dir");
  if (!d.canon || !pages.has(strip(d.canon))) e(`canonical ${d.canon}`);
  const self = strip(d.canon ?? "") === p;
  if (self) {
    if (seenT.has(d.title)) e(`same title as ${seenT.get(d.title)}`); seenT.set(d.title, p);
    if (seenD.has(d.desc)) e(`same description as ${seenD.get(d.desc)}`); seenD.set(d.desc, p);
  }
  for (const l of ["en", "fr", "ar", "x-default"]) {
    const t = d.alts[l]; if (!t || !pages.has(strip(t))) { e(`hreflang ${l}`); continue; }
    if (self && l !== "x-default") { const back = pages.get(strip(t)).alts[lang]; if (!back || strip(back) !== p) e(`hreflang ${l} does not return`); }
  }
  if (d.noAlt) e(`${d.noAlt} images without alt attribute`);
  for (const i of d.imgs) if (!existsSync(join("out", i))) e(`image ${i}`);
  for (const h of d.links) {
    if (/^(https?:|mailto:|tel:)/.test(h)) continue;
    const u = new URL(h, "http://x" + p);
    if (resolveRedirect(u)) e(`link to a redirect ${h}`);
    const t = u.pathname.replace(/(.)\/$/, "$1");
    if (!pages.has(decodeURIComponent(t))) { e(`broken link ${h}`); continue; }
    if (u.hash && !pages.get(decodeURIComponent(t)).ids.has(decodeURIComponent(u.hash.slice(1)))) e(`missing anchor ${h}`);
  }
  if (/add to cart|buy now|lorem ipsum|�|â€|Ø§/i.test(d.s)) e("leftover text or broken encoding");
  if (/::[a-z-]+/.test(d.s.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/class="[^"]*"/g, ""))) e("unrendered block marker");
}
// Redirects: every legacy address must land on a page in one step
const checks = [];
const follow = (from, want) => {
  const r = resolveRedirect(new URL(from, "http://x"));
  const to = r?.to, u = to && new URL(to, "http://x");
  const chain = u && resolveRedirect(u);
  const ok = r?.status === 301 && !chain && resolveFile(u.pathname) && (!want || to === want);
  checks.push([from, to ?? "", ok ? "ok" : "FAIL"]);
  if (!ok) errors.push(`redirect ${from} → ${to ?? "none"}${chain ? " (chain)" : ""}`);
};
for (const [id, to] of Object.entries(productIds)) for (const p of ["/product_details.php", "/product_details", "/ar/product_details", "/en/product_details"]) follow(`${p}?id=${id}`, p.startsWith("/ar") ? `/ar${to}` : to);
follow("/product_details.php?id=999", "/wholesale-of-moroccan-skincare");
for (const [f, t] of simple) { follow(`/${f}`, t); follow(`/${f}.php`, t); }
for (const n of [1, 2]) follow(`/shop.php?page=${n}`, "/wholesale-of-moroccan-skincare");
for (const n of [2, 3, 4]) follow(`/blog?page=${n}`, `/blog/page/${n}`);
follow("/blog?page=1", "/blog"); follow("/blog.php?page=2", "/blog/page/2"); follow("/contact.php", "/contact");
follow("/blog-details.php?slug=argan-oil-for-hair", "/blog-details/argan-oil-for-hair"); follow("/getquote.php?organica=sidr-powder", "/sidr-powder"); follow("/en/contact", "/contact"); follow("/organica/faq", "/faq"); follow("/organica/blog.php", "/blog");
for (const g of gone) { const u = new URL(`/${g}`, "http://x"); const ok = !resolveRedirect(u) && !resolveFile(u.pathname); checks.push([`/${g}`, "404", ok ? "ok" : "FAIL"]); if (!ok) errors.push(`/${g} should be 404`); }
// Legacy pages that answered 200, from the audit
const legacy = existsSync("docs/data/legacy-live-pages.json") ? JSON.parse(readFileSync("docs/data/legacy-live-pages.json", "utf8")) : [];
for (const l of legacy) { const u = new URL(l, "http://x"); const r = resolveRedirect(u); const ok = gone.includes(l.slice(1)) || resolveFile(r ? new URL(r.to, "http://x").pathname : u.pathname); if (!ok) errors.push(`legacy page not covered: ${l}`); }
const map = readFileSync("out/sitemap.xml", "utf8"); const locs = one(map, /<loc>([^<]*)<\/loc>/g);
for (const l of locs) { const d = pages.get(strip(l)); if (!d || strip(d.canon) !== strip(l)) errors.push(`sitemap: ${l}`); }
for (const [p, d] of pages) if (strip(d.canon ?? "") === p && !locs.some((l) => strip(l) === p)) errors.push(`not in sitemap: ${p}`);
mkdirSync("docs/reports", { recursive: true });
const w = [...pages].filter(([p]) => !/^\/(fr|ar)(\/|$)/.test(p));
writeFileSync("docs/reports/export-check.json", JSON.stringify({ pages: pages.size, sitemapUrls: locs.length, redirectsChecked: checks.length, legacyPagesChecked: legacy.length, errors }, null, 1) + "\n");
writeFileSync("docs/reports/pages.json", JSON.stringify(Object.fromEntries([...pages].map(([p, d]) => [p, { title: d.title, h1: d.h1[0], desc: d.desc, canonical: d.canon, words: d.words }])), null, 1) + "\n");
if (errors.length) { console.error(errors.slice(0, 50).join("\n") + `\n${errors.length} errors`); process.exit(1); }
console.log(`export: ${pages.size} pages (${w.length} English), ${locs.length} sitemap URLs, ${checks.length} redirects, ${legacy.length} legacy pages, 0 errors`);
