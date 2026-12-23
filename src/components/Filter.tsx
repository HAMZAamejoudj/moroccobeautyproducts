"use client";
import { useMemo, useState } from "react";

export interface FilterItem { id: string; cat: string; text: string }
/** Filters server-rendered cards in place, so every item stays in the static HTML. */
export default function Filter({ items, cats, labels, targetId, hideWhenActive }: { items: FilterItem[]; cats: { id: string; name: string }[]; labels: { search: string; all: string; none: string; count: string; filter: string }; targetId: string; hideWhenActive?: string }) {
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").replace(/[أإآ]/g, "ا");
  const visible = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    return new Set(items.filter((i) => (!cat || i.cat === cat) && words.every((w) => norm(i.text).includes(w))).map((i) => i.id));
  }, [items, cat, q]);
  const active = Boolean(cat || q.trim());
  const css = active
    ? items.filter((i) => !visible.has(i.id)).map((i) => `#${targetId}>[data-id="${i.id}"]`).join(",") + `{display:none}#${targetId}>[data-extra]{display:${"block"}}` + items.filter((i) => visible.has(i.id)).map((i) => `#${targetId}>[data-id="${i.id}"]`).join(",") + "{display:block}" + (hideWhenActive ? `${hideWhenActive}{display:none}` : "")
    : "";
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
      {active && <style>{css}</style>}
      <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2">
        {[{ id: "", name: labels.all }, ...cats].map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={`min-h-11 cursor-pointer border px-4 text-[0.98rem] font-medium transition-colors ${cat === c.id ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>{c.name}</button>
        ))}
      </div>
      <div className="relative shrink-0 lg:w-72">
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-soft">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.search} aria-label={labels.search} className="field h-11 border-line ps-10 pe-3 py-0 text-[0.98rem] transition-colors focus:border-ink focus:outline-none" />
      </div>
      <p role="status" className={active ? "text-soft lg:hidden" : "sr-only"}>{active ? (visible.size ? `${visible.size} ${labels.count}` : labels.none) : ""}</p>
      {active && !visible.size && <p className="hidden text-soft lg:block">{labels.none}</p>}
    </div>
  );
}
