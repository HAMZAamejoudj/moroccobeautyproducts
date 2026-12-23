import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { locales, href, type Locale } from "./i18n";

export type Kind = "products" | "essential-oils" | "benefits" | "articles" | "pages";
export interface Entry { slug: string; name: string; title: string; h1: string; desc: string; summary: string; body: string }

/** Files hold several entries: "@@ slug", then n/t/h/d/s lines, "---", then Markdown. */
export function parseEntries(text: string): Entry[] {
  return text.split(/^@@ /m).slice(1).map((block) => {
    const [head, ...rest] = block.split(/^---\s*$/m);
    const lines = head.trim().split("\n");
    const f = Object.fromEntries(lines.slice(1).map((l) => [l[0], l.slice(3).trim()]));
    return { slug: lines[0].trim(), name: f.n, title: f.t, h1: f.h, desc: f.d, summary: f.s, body: rest.join("---").trim() };
  });
}

const cache = new Map<string, Map<string, Entry>>();
function load(l: Locale, kind: "catalog" | "benefits" | "articles" | "pages") {
  const key = `${l}/${kind}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const dir = join(process.cwd(), "content", l);
  const prefix = kind === "catalog" ? /^(products|essential-oils)/ : new RegExp(`^${kind}`);
  const map = new Map<string, Entry>();
  for (const file of readdirSync(dir).filter((x) => x.endsWith(".md") && prefix.test(x)).sort())
    for (const e of parseEntries(readFileSync(join(dir, file), "utf8"))) map.set(e.slug, e);
  cache.set(key, map);
  return map;
}
function get(l: Locale, kind: Parameters<typeof load>[1], slug: string): Entry {
  const e = load(l, kind).get(slug);
  if (!e) throw new Error(`Missing ${kind} "${slug}" in ${l} (${locales.join(", ")})`);
  return e;
}
export const product = (l: Locale, s: string) => get(l, "catalog", s);
export const benefit = (l: Locale, s: string) => get(l, "benefits", s);
export const article = (l: Locale, s: string) => get(l, "articles", s);
export const page = (l: Locale, s: string) => get(l, "pages", s);

export interface Section { id: string; title: string }
export interface Rendered { parts: { type: "html" | "gallery" | "photo" | "eo-list"; value: string }[]; faq: { q: string; a: string }[]; toc: Section[] }

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
const plain = (s: string) => s.replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function render(l: Locale, md: string): Rendered {
  const toc: Section[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }) {
        const id = slugify(plain(text));
        if (depth === 2) toc.push({ id, title: plain(text) });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>`;
      },
      link({ href: h, tokens }) {
        const inner = this.parser.parseInline(tokens);
        if (h.startsWith("/")) return `<a href="${href(l, h)}">${inner}</a>`;
        return `<a href="${h}" rel="noopener">${inner}</a>`;
      },
      table(t) {
        const cell = (c: (typeof t.header)[number], tag: string) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        const empty = t.header.every((c) => !c.text);
        const head = empty ? "" : `<thead><tr>${t.header.map((c) => cell(c, "th")).join("")}</tr></thead>`;
        return `<div class="data-table"><table>${head}<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? cell(c, "th") : cell(c, "td"))).join("")}</tr>`).join("")}</tbody></table></div>`;
      },
    },
  });
  // The FAQ marker is the same in every language; it is always the last section when present as "## FAQ".
  const [main, faqText] = md.split(/^## FAQ\s*$/m);
  const faq = (faqText ?? "").split(/^### /m).slice(1).map((x) => {
    const i = x.indexOf("\n");
    return { q: x.slice(0, i).trim(), a: marked.parse(x.slice(i).trim()) as string };
  });
  const parts: Rendered["parts"] = main.split(/^(::[a-z-]+(?: [\w-]+)?)\s*$/m).filter((x) => x.trim()).map((chunk) => {
    if (chunk.startsWith("::")) {
      const [type, value = ""] = chunk.slice(2).split(" ");
      return { type: type as "gallery" | "photo" | "eo-list", value };
    }
    return { type: "html", value: marked.parse(chunk) as string };
  });
  return { parts, faq, toc };
}
