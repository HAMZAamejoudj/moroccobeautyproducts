import { articles, BENEFITS_HUB, benefits, blogCategoryOrder, CATALOG, guideAliases, pages, POSTS_PER_PAGE, products } from "@/content/registry";
import { href, locales, type Locale } from "./i18n";
import { site } from "@/content/business";

export const blogPageCount = Math.ceil(articles.length / POSTS_PER_PAGE);

/** Every path of the site, without language prefix. The same list is generated for each language. */
export const allPaths: string[] = [
  "", CATALOG, ...products.map((p) => p.slug), BENEFITS_HUB, ...benefits.map((b) => b.slug),
  "blog", ...Array.from({ length: blogPageCount - 1 }, (_, i) => `blog/page/${i + 2}`), ...blogCategoryOrder.map((c) => `blog/category/${c}`),
  ...articles.map((a) => `blog-details/${a.slug}`), ...Object.keys(pages), "contact", ...Object.keys(guideAliases),
];
/** Alias guides point to their article, so they stay out of the sitemap. */
export const canonicalPath = (path: string) => (guideAliases[path] ? `blog-details/${guideAliases[path]}` : path);
export const sitemapPaths = allPaths.filter((p) => !guideAliases[p]);
export const absolute = (l: Locale, path: string) => {
  const h = href(l, path);
  return site.url + (h === "/" ? "/" : h);
};
export const staticParams = () => allPaths.map((p) => ({ slug: p ? p.split("/") : [] }));
export const alternates = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, absolute(l, path)])),
  "x-default": absolute("en", path),
});
