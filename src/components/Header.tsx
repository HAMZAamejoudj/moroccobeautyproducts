"use client";
import { useEffect, useRef, useState } from "react";

export interface HeaderProps {
  home: string; logoAlt: string; skip: string; menu: string; close: string; langLabel: string;
  products: { label: string; href: string; all: string; note: string; groups: { title: string; items: { name: string; href: string; tone: string }[] }[] };
  links: { label: string; href: string; current: boolean }[];
  quote: { label: string; href: string };
  languages: { code: string; name: string; href: string; current: boolean }[];
}

const Groups = ({ p }: { p: HeaderProps }) => (
  <>
    {p.products.groups.map((g) => (
      <div key={g.title} className="mb-6 break-inside-avoid">
        <p className="font-semibold">{g.title}</p>
        <ul className="mt-2">
          {g.items.map((i) => (
            <li key={i.href}>
              <a href={i.href} className="flex items-center gap-2.5 py-1 text-[0.98rem] text-soft no-underline hover:text-ink hover:underline">
                <span aria-hidden className="size-2.5 shrink-0" style={{ background: i.tone }} />{i.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </>
);

const Languages = ({ p, className = "" }: { p: HeaderProps; className?: string }) => (
  <ul dir="ltr" className={`inline-flex w-fit items-center border border-line bg-stone/60 p-0.5 text-xs ${className}`} aria-label={p.langLabel}>
    {p.languages.map((x) => (
      <li key={x.code}>
        <a
          href={x.href}
          hrefLang={x.code}
          lang={x.code}
          aria-current={x.current ? "true" : undefined}
          aria-label={x.name}
          className={`inline-flex h-8 min-w-9 items-center justify-center px-2.5 font-semibold tracking-wider no-underline transition-colors ${x.current ? "bg-ink text-white" : "text-soft hover:text-ink"}`}
        >
          {x.code.toUpperCase()}
        </a>
      </li>
    ))}
  </ul>
);

export default function Header(p: HeaderProps) {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(false); setMobile(false); } };
    const click = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setMega(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("click", click); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);

  return (
    <header ref={root} className="sticky top-0 z-40 border-b border-line bg-white">
      <a href="#main" className="absolute start-4 top-2 z-50 -translate-y-20 bg-nila px-4 py-2 text-white focus:translate-y-0">{p.skip}</a>
      <div className="wrap flex h-20 items-center gap-6">
        <a href={p.home} className="shrink-0"><img src="/images/logo-dark.webp" alt={p.logoAlt} width={646} height={220} className="h-14 w-auto" /></a>
        <nav className="hidden flex-1 items-center justify-center gap-6 xl:gap-8 lg:flex">
          <button type="button" aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-medium hover:text-nila">
            {p.products.label}
            <svg aria-hidden width="10" height="6" viewBox="0 0 10 6" className={mega ? "rotate-180" : ""}><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          {p.links.map((x) => (
            <a key={x.href} href={x.href} aria-current={x.current ? "page" : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap font-medium no-underline hover:text-nila ${x.current ? "text-nila" : ""}`}>{x.label}</a>
          ))}
        </nav>
        <Languages p={p} className="max-lg:hidden" />
        <a href={p.quote.href} className="btn btn-main hidden min-h-11 whitespace-nowrap px-5 py-2 text-[0.98rem] sm:inline-flex max-lg:ms-auto">{p.quote.label}</a>
        <button type="button" aria-expanded={mobile} aria-controls="mobile" onClick={() => setMobile(!mobile)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-ink px-4 font-semibold max-sm:ms-auto lg:hidden">{mobile ? p.close : p.menu}</button>
      </div>
      <div id="mega" hidden={!mega} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-white">
        <div className="wrap grid gap-10 py-9 lg:grid-cols-[1fr_16rem]">
          <div className="columns-3 gap-10 xl:columns-4"><Groups p={p} /></div>
          <div className="border-s border-line ps-8">
            <p className="text-soft">{p.products.note}</p>
            <a href={p.products.href} className="link mt-4 inline-block">{p.products.all}</a>
          </div>
        </div>
      </div>
      <div id="mobile" hidden={!mobile} className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto border-t border-line bg-white lg:hidden">
        <div className="wrap py-6">
          <details className="border-b border-line">
            <summary className="cursor-pointer py-3 text-xl font-medium">{p.products.label}</summary>
            <div className="pb-4 pt-2"><a href={p.products.href} className="link mb-5 inline-block">{p.products.all}</a><Groups p={p} /></div>
          </details>
          {p.links.map((x) => <a key={x.href} href={x.href} className="block border-b border-line py-3 text-xl font-medium no-underline">{x.label}</a>)}
          <a href={p.quote.href} className="btn btn-main mt-6 w-full">{p.quote.label}</a>
          <Languages p={p} className="mt-6 text-base" />
        </div>
      </div>
    </header>
  );
}
