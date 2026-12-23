import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { absolute, alternates, sitemapPaths } from "@/lib/routes";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => sitemapPaths.map((p) => ({ url: absolute(l, p), alternates: { languages: alternates(p) } })));
}
