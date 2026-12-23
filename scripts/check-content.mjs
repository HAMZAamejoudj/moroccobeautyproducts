// Stops the build when a language misses an entry, a field, a table row or a link that English has.
import { readdirSync, readFileSync } from "node:fs";
const read = (l) => Object.fromEntries(readdirSync(`content/${l}`).filter((f) => f.endsWith(".md")).flatMap((f) => readFileSync(`content/${l}/${f}`, "utf8").split(/^@@ /m).slice(1).map((b) => {
  const [head, ...rest] = b.split(/^---\s*$/m); const lines = head.trim().split("\n");
  const kind = f.replace(/-[ab]\.md|\.md/, "");
  return [`${kind}/${lines[0].trim()}`, { ...Object.fromEntries(lines.slice(1).map((x) => [x[0], x.slice(3).trim()])), body: rest.join("---").trim() }];
})));
const shape = (b) => ({ h2: (b.match(/^## /gm) ?? []).length, h3: (b.match(/^### /gm) ?? []).length, rows: (b.match(/^\|/gm) ?? []).length, blocks: (b.match(/^::/gm) ?? []).join(), links: (b.match(/\]\((\/[^)]*|http[^)]*)\)/g) ?? []).sort().join() });
const keys = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
const en = read("en"), errors = [], warnings = [];
const uiKeys = keys(JSON.parse(readFileSync("content/en/ui.json", "utf8")));
for (const l of ["en", "fr", "ar"]) {
  const d = read(l), seenT = new Map(), seenD = new Map();
  const uk = keys(JSON.parse(readFileSync(`content/${l}/ui.json`, "utf8")));
  for (const k of uiKeys) if (!uk.includes(k)) errors.push(`${l} ui.json: missing ${k}`);
  for (const k of Object.keys(d)) if (!en[k]) errors.push(`${l} ${k}: not in English`);
  for (const [k, e] of Object.entries(en)) {
    const x = d[k];
    if (!x) { errors.push(`${l} ${k}: missing`); continue; }
    for (const f of "nthds") if (!x[f]) errors.push(`${l} ${k}: empty ${f}`);
    const a = shape(e.body), b = shape(x.body);
    for (const f of Object.keys(a)) if (a[f] !== b[f]) errors.push(`${l} ${k}: ${f} differs (${a[f]} / ${b[f]})`);
    if (l !== "en" && e.body && x.body === e.body) errors.push(`${l} ${k}: not translated`);
    if (seenT.has(x.t)) errors.push(`${l} ${k}: same title as ${seenT.get(x.t)}`); seenT.set(x.t, k);
    if (seenD.has(x.d)) errors.push(`${l} ${k}: same description as ${seenD.get(x.d)}`); seenD.set(x.d, k);
    if (x.d?.length > 175) warnings.push(`${l} ${k}: description ${x.d.length} characters`);
  }
}
if (warnings.length) console.warn(warnings.join("\n"));
if (errors.length) { console.error(errors.slice(0, 60).join("\n"), `\n${errors.length} content errors`); process.exit(1); }
console.log(`content: ${Object.keys(en).length} entries × 3 languages, structure matches`);
