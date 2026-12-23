import type { ReactNode } from "react";
import images from "@/content/images.json";
import type { Product } from "@/content/registry";
import { product } from "@/lib/content";
import { href, ui, type Locale } from "@/lib/i18n";
import { absolute } from "@/lib/routes";

type Img = { w: number; h: number; sizes: number[] };
const manifest = images as Record<string, Img>;

export function Photo({ l, id, alt, className, sizes = "(min-width: 64rem) 50vw, 100vw", eager }: { l: Locale; id: string; alt?: string; className?: string; sizes?: string; eager?: boolean }) {
  const m = manifest[id];
  if (!m) throw new Error(`Unknown image ${id}`);
  const label = alt ?? (ui(l).alt as Record<string, string>)[id] ?? "";
  return (
    <img
      src={`/images/${id}.webp`} srcSet={m.sizes.length ? [...m.sizes.map((x) => `/images/${id}-${x}.webp ${x}w`), `/images/${id}.webp ${m.w}w`].join(", ") : undefined} sizes={m.sizes.length ? sizes : undefined}
      width={m.w} height={m.h} alt={label} className={className} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
    />
  );
}

/** A labelled specimen card for the products whose photographs were lost with the old server. */
export function Specimen({ p, l, large }: { p: Product; l: Locale; large?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-between p-5" style={{ background: `color-mix(in srgb, ${p.tone} 22%, white)` }}>
      <span className={`block rounded-full ${large ? "size-28" : "size-14"}`} style={{ background: p.tone }} aria-hidden />
      <span>
        <span className={`block font-display italic leading-tight ${large ? "text-4xl" : "text-xl"}`} dir="ltr">{p.botanical}</span>
        <span className="mt-1 block text-sm text-ink/75">{ui(l).product.noPhoto}</span>
      </span>
    </div>
  );
}

export function ProductCard({ p, l, heading: H = "h3" }: { p: Product; l: Locale; heading?: "h2" | "h3" | "p" }) {
  const e = product(l, p.slug);
  return (
    <a href={href(l, p.slug)} className="card group flex h-full flex-col no-underline">
      <span className="block aspect-[4/5] overflow-hidden bg-stone">
        {/* A portrait crop of a landscape photo needs about twice the width of the card. */}
        {p.img ? <Photo l={l} id={p.img} className="h-full w-full object-cover" sizes="(min-width: 64rem) 40vw, 90vw" /> : <Specimen p={p} l={l} />}
      </span>
      <span className="swatch" style={{ "--tone": p.tone } as React.CSSProperties} aria-hidden />
      <H className={`h-md mt-4 group-hover:underline group-hover:decoration-1 ${H === "p" ? "font-display" : ""}`}>{e.name}</H>
      <span className="mt-1.5 text-[0.98rem] leading-normal text-soft">{e.summary}</span>
    </a>
  );
}

export function Breadcrumbs({ l, path, items }: { l: Locale; path: string; items: { name: string; path?: string }[] }) {
  const all = [{ name: ui(l).homeLabel, path: "" }, ...items];
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: all.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: absolute(l, x.path ?? path) })),
  };
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-6 text-sm text-soft">
        <ol className="flex flex-wrap gap-x-2">
          {all.map((x, i) => (
            <li key={i} className="flex gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i < all.length - 1 ? <a href={href(l, x.path)} className="underline hover:text-ink">{x.name}</a> : <span aria-current="page">{x.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={ld} />
    </>
  );
}

export const JsonLd = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;

export function Faq({ items, title }: { items: { q: string; a: string }[]; title: string }) {
  if (!items.length) return null;
  return (
    <section className="max-w-[42rem]">
      <h2 id="faq" className="h-lg">{title}</h2>
      <div className="mt-5 border-t border-ink">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="prose pb-5" dangerouslySetInnerHTML={{ __html: f.a }} />
          </details>
        ))}
      </div>
    </section>
  );
}

export function Band({ children, tone = "white", className = "" }: { children: ReactNode; tone?: "white" | "stone" | "ink"; className?: string }) {
  const bg = { white: "", stone: "bg-stone", ink: "bg-ink text-white" }[tone];
  return <section className={`${bg} py-16 md:py-24 ${className}`}><div className="wrap">{children}</div></section>;
}
