import en from "../../content/en/ui.json";
import fr from "../../content/fr/ui.json";
import ar from "../../content/ar/ui.json";

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export type UI = typeof en;
const dict: Record<Locale, UI> = { en, fr: fr as unknown as UI, ar: ar as unknown as UI };
export const ui = (l: Locale) => dict[l];
/** English lives at the root, other languages under a prefix. */
export const href = (l: Locale, path = "") => {
  const p = path.replace(/^\//, "");
  if (l === "en") return p ? `/${p}` : "/";
  return p ? `/${l}/${p}` : `/${l}`;
};
