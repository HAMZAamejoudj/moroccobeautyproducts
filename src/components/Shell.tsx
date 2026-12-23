import type { ReactNode } from "react";
import { benefits, BENEFITS_HUB, CATALOG, categoryOrder, featured, products } from "@/content/registry";
import { site } from "@/content/business";
import { benefit, page, product } from "@/lib/content";
import { href, locales, ui, type Locale } from "@/lib/i18n";
import Header from "./Header";

export function Shell({ l, path, children }: { l: Locale; path: string; children: ReactNode }) {
  const t = ui(l);
  const links = [
    [t.nav.benefits, BENEFITS_HUB], [t.nav.privateLabel, "private-label"], [t.nav.about, "about-organica-group-sarl"], [t.nav.blog, "blog"], [t.nav.contact, "contact"],
  ].map(([label, p]) => ({ label, href: href(l, p), current: path === p || (p === "blog" && path.startsWith("blog")) }));
  const col = (title: string, items: [string, string][]) => (
    <div>
      <p className="font-semibold text-white">{title}</p>
      <ul className="mt-3 space-y-1.5">{items.map(([n, p]) => <li key={p}><a href={href(l, p)} className="no-underline hover:underline">{n}</a></li>)}</ul>
    </div>
  );
  const pg = (s: string): [string, string] => [page(l, s).name, s];
  return (
    <>
      <Header
        home={href(l)} logoAlt={site.name} skip={t.skip} menu={t.menu} close={t.close} langLabel={t.language}
        products={{
          label: t.nav.products, href: href(l, CATALOG), all: t.nav.allProducts, note: t.nav.megaNote,
          groups: categoryOrder.map((c) => ({
            title: t.cats[c][0],
            items: products.filter((p) => p.cat === c && (c !== "essential" || ["essential-oils-wholesale-suppliers", "moroccan-blue-tansy-essential-oil", "rosemary-essential-oil", "armoise-essential-oil"].includes(p.slug)))
              .map((p) => ({ name: product(l, p.slug).name, href: href(l, p.slug), tone: p.tone })),
          })),
        }}
        links={links} quote={{ label: t.nav.quote, href: href(l, "contact") }}
        languages={locales.map((x) => ({ code: x, name: ui(x).langName, href: href(x, path), current: x === l }))}
      />
      <main id="main">{children}</main>
      <footer className="bg-ink py-14 text-[0.98rem] text-white/75">
        <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div>
            <img src="/images/logo-light.webp" alt={site.name} width={646} height={220} loading="lazy" className="h-20 w-auto" />
            <p className="mt-5 max-w-xs">{t.footer.about}</p>
            <address className="mt-5 not-italic">
              <span dir="ltr">{site.address.street}, {site.address.postal} {site.address.city}</span><br />
              <a href={`tel:${site.phone}`} dir="ltr" className="hover:underline">{site.phoneDisplay}</a><br />
              <a href={`mailto:${site.email}`} className="hover:underline">{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</a>
            </address>
          </div>
          {col(t.footer.products, featured.map((s) => [product(l, s).name, s]))}
          {col(t.footer.learn, [[t.nav.blog, "blog"], ...benefits.slice(0, 7).map((x): [string, string] => [benefit(l, x.slug).name, x.slug])])}
          {col(t.footer.company, [pg("about-organica-group-sarl"), pg("private-label"), pg("quality-control"), pg("argan-oil-of-morocco"), [t.nav.contact, "contact"]])}
          {col(t.footer.help, [pg("how-to-order-pay"), pg("free-sample"), pg("delivery-Information"), pg("faq"), pg("privacy-policy"), pg("terms-conditions")])}
        </div>
        <div className="wrap mt-12 flex flex-wrap justify-between gap-4 border-t border-white/20 pt-6 text-sm">
          <p>© 2026 {site.name}. {t.footer.rights}</p>
          <ul className="flex flex-wrap gap-5" aria-label={t.contact.social}>{site.social.map(([n, u]) => <li key={n}><a href={u} rel="noopener" className="hover:underline">{n}</a></li>)}</ul>
        </div>
      </footer>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 bg-[#128C4A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#0E743D]"
      >
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.65-.62-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.82 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
