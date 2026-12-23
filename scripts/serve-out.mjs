// Local preview of the static export with the redirect rules of vercel.json. Usage: npm run preview [port]
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const { redirects } = JSON.parse(readFileSync("vercel.json", "utf8"));
/** Small subset of path-to-regexp: literals, :name, :name*, :name(re) and (re)? groups. */
function compile(source) {
  const keys = []; let re = "";
  for (let i = 0; i < source.length; ) {
    const m = source.slice(i).match(/^:(\w+)/);
    if (m) {
      i += m[0].length; keys.push(m[1]);
      if (source[i] === "(") { let d = 0, j = i; do { if (source[j] === "(") d++; if (source[j] === ")") d--; j++; } while (d); re += `(${source.slice(i + 1, j - 1).replace(/\((?!\?)/g, "(?:")})`; i = j; }
      else if (source[i] === "*") { re = re.replace(/\/$/, ""); re += "(?:/(.*))?"; i++; }
      else re += "([^/]+)";
    } else if (source[i] === "(") { let d = 0, j = i; do { if (source[j] === "(") d++; if (source[j] === ")") d--; j++; } while (d); keys.push(String(keys.length)); re += source.slice(i, j); i = j; if (source[i] === "?") { re += "?"; i++; } }
    else { re += source[i] === "\\" ? source.slice(i, i + 2) : source[i].replace(/[.+^$|]/g, "\\$&"); i += source[i] === "\\" ? 2 : 1; }
  }
  return { re: new RegExp(`^${re}$`, "i"), keys };
}
const rules = redirects.map((r) => ({ ...r, ...compile(r.source) }));
export function resolveRedirect(url) {
  for (const r of rules) {
    const m = r.re.exec(url.pathname); if (!m) continue;
    const vars = Object.fromEntries(r.keys.map((k, i) => [k, m[i + 1] ?? ""]));
    const ok = (r.has ?? []).every((h) => { const v = url.searchParams.get(h.key); const hm = v !== null && new RegExp(`^${h.value}$`).exec(v); if (hm) Object.assign(vars, hm.groups); return hm; });
    if (!ok) continue;
    const to = r.destination.replace(/:(\w+)\*?/g, (_, k) => vars[k] ?? "");
    return { status: r.statusCode, to: to || "/" };
  }
}
export function resolveFile(pathname) {
  const p = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  for (const f of [p, `${p.replace(/\/$/, "")}.html`, join(p, "index.html")]) { const x = join("out", f); if (existsSync(x) && statSync(x).isFile()) return x; }
}
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
export const start = (port) => new Promise((done) => {
  const s = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const r = resolveRedirect(url);
    if (r) { res.writeHead(r.status, { Location: r.to }); return res.end(); }
    const f = resolveFile(url.pathname);
    res.writeHead(f ? 200 : 404, { "Content-Type": types[extname(f ?? ".html")] ?? "application/octet-stream" });
    res.end(readFileSync(f ?? "out/404.html"));
  }).listen(port, () => done(s));
});
if (process.argv[1]?.endsWith("serve-out.mjs")) { const port = Number(process.argv[2] ?? 4173); await start(port); console.log(`http://localhost:${port}`); }
