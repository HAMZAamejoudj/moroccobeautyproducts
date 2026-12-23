import "@fontsource/hedvig-letters-serif/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "@fontsource-variable/markazi-text/wght.css";
import "./globals.css";
import type { Metadata } from "next";
import { CATALOG } from "@/content/registry";
import { href, locales, ui } from "@/lib/i18n";

export const metadata: Metadata = { title: "404 | Morocco Beauty Products", robots: { index: false } };

/** One file serves every unknown address, so it speaks all three languages. */
export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap py-16">
          {/* This file is static HTML served for any address, so a plain link is right here. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/"><img src="/images/logo-dark.webp" alt="Morocco Beauty Products" width={646} height={220} className="h-24 w-auto" /></a>
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {locales.map((l) => {
              const t = ui(l), H = l === "en" ? "h1" : "h2";
              return (
                <section key={l} lang={l} dir={t.dir} className="border-t border-ink pt-6">
                  <H className="h-lg">{t.notFound.h}</H>
                  <p className="mt-4 text-soft">{t.notFound.p}</p>
                  <p className="mt-6 flex flex-wrap gap-5"><a className="link" href={href(l, CATALOG)}>{t.nav.products}</a><a className="link" href={href(l, "contact")}>{t.nav.contact}</a><a className="link" href={href(l)}>{t.homeLabel}</a></p>
                </section>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
