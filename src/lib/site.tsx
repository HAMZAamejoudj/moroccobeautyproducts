import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, BENEFITS_HUB, benefits, CATALOG, guideAliases, pages, products, type BlogCategory } from "@/content/registry";
import { site } from "@/content/business";
import { article, benefit, page, product } from "./content";
import { ui, type Locale } from "./i18n";
import { absolute, alternates, canonicalPath } from "./routes";
import { Shell } from "@/components/Shell";
import { AliasView, ArticleView, BenefitsHub, BenefitView, BlogIndex, Catalog, Contact, Home, PageView, ProductView } from "@/components/views";
import { JsonLd } from "@/components/ui";

type Params = { params: Promise<{ slug?: string[] }> };
const pathOf = async (p: Params["params"]) => ((await p).slug ?? []).map(decodeURIComponent).join("/");

function describe(l: Locale, path: string): { title: string; desc: string; img: string } | null {
  const t = ui(l), og = "og";
  if (path === "") return { title: t.home.t, desc: t.home.d, img: og };
  if (path === CATALOG) return { title: t.catalog.t, desc: t.catalog.d, img: og };
  if (path === "contact") return { title: t.contact.t, desc: t.contact.d, img: og };
  if (path === "blog") return { title: t.blog.t, desc: t.blog.d, img: og };
  const m = path.match(/^blog\/page\/(\d+)$/);
  if (m) return { title: `${t.blog.t} – ${t.blog.page} ${m[1]}`, desc: `${t.blog.page} ${m[1]}. ${t.blog.d}`, img: og };
  const c = path.match(/^blog\/category\/(\w+)$/)?.[1] as BlogCategory | undefined;
  if (c) return { title: `${t.blogCats[c][0]} | ${t.blog.h}`, desc: t.blogCats[c][1], img: og };
  const aSlug = path.startsWith("blog-details/") ? path.slice(13) : guideAliases[path];
  const a = articles.find((x) => x.slug === aSlug);
  if (a) { const e = article(l, a.slug); return { title: e.title, desc: e.desc, img: a.img }; }
  const p = products.find((x) => x.slug === path);
  if (p) { const e = product(l, path); return { title: e.title, desc: e.desc, img: p.img ?? og }; }
  if (path === BENEFITS_HUB || benefits.some((b) => b.slug === path)) { const e = benefit(l, path); return { title: e.title, desc: e.desc, img: benefits.find((b) => b.slug === path)?.img ?? og }; }
  if (pages[path]) { const e = page(l, path); return { title: e.title, desc: e.desc, img: pages[path].img ?? og }; }
  return null;
}

export const makeMetadata = (l: Locale) => async ({ params }: Params): Promise<Metadata> => {
  const path = await pathOf(params);
  const d = describe(l, path);
  if (!d) return {};
  const canon = canonicalPath(path);
  const image = d.img === "og" ? "/images/og.jpg" : `/images/${d.img}.webp`;
  return {
    metadataBase: new URL(site.url), title: d.title, description: d.desc, verification: { google: site.googleVerification },
    alternates: { canonical: absolute(l, canon), languages: alternates(canon) },
    openGraph: { type: path.startsWith("blog-details/") ? "article" : "website", siteName: site.name, title: d.title, description: d.desc, url: absolute(l, canon), locale: { en: "en_US", fr: "fr_FR", ar: "ar_MA" }[l], images: [image] },
    twitter: { card: "summary_large_image", title: d.title, description: d.desc, images: [image] },
  };
};

function View({ l, path }: { l: Locale; path: string }) {
  if (path === "") return <Home l={l} />;
  if (path === CATALOG) return <Catalog l={l} />;
  if (path === "contact") return <Contact l={l} />;
  if (path === "blog") return <BlogIndex l={l} pageNo={1} />;
  const m = path.match(/^blog\/(page|category)\/(\w+)$/);
  if (m) return m[1] === "page" ? <BlogIndex l={l} pageNo={Number(m[2])} /> : <BlogIndex l={l} pageNo={1} cat={m[2] as BlogCategory} />;
  if (path.startsWith("blog-details/")) return <ArticleView l={l} slug={path.slice(13)} />;
  if (guideAliases[path]) return <AliasView l={l} slug={path} />;
  const p = products.find((x) => x.slug === path);
  if (p) return <ProductView l={l} p={p} />;
  if (path === BENEFITS_HUB) return <BenefitsHub l={l} />;
  if (benefits.some((b) => b.slug === path)) return <BenefitView l={l} slug={path} />;
  if (pages[path]) return <PageView l={l} slug={path} />;
  notFound();
}

const organization = {
  "@context": "https://schema.org", "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url, logo: `${site.url}/images/logo-dark.webp`, email: site.email, telephone: site.phone,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postal, addressLocality: site.address.city, addressCountry: site.address.country },
  sameAs: site.social.map((s) => s[1]),
};

export const makePage = (l: Locale) => async function Page({ params }: Params) {
  const path = await pathOf(params);
  return (
    <Shell l={l} path={path}>
      {path === "" && <><JsonLd data={organization} /><JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, alternateName: ["moroccobeautyproducts.com"], url: `${site.url}/`, inLanguage: l, publisher: { "@id": organization["@id"] } }} /></>}
      <View l={l} path={path} />
    </Shell>
  );
};
