/** Language-neutral catalogue data. Texts live in /content/<locale>/. */
export type Category = "oils" | "essential" | "powders" | "hammam" | "hydrosols" | "finished" | "culinary";
export type BlogCategory = "argan" | "powders" | "hammam" | "oils" | "business";

export interface Product {
  slug: string;
  cat: Category;
  /** Colour of the material itself, used as the swatch. */
  tone: string;
  img?: string;
  gallery?: string[];
  botanical?: string;
  inci?: string;
  /** Keys of ui.json → values */
  method?: string;
  origin?: string;
  form?: string;
  packs?: string[];
  /** Key of ui.json → storage */
  storage: "oil" | "powder" | "soap" | "water" | "eo" | "object";
  legacyIds?: number[];
  related: string[];
  learn: string[];
}

const ARGAN = "moroccan-wholesale-suppliers-of-argan-oil";
const PPO = "organic-prickly-pear-seed-oil-wholesale";
const GHASSOUL = "moroccan-rhassoul-clay-powder-bulk-wholesale-suppliers";
const SOAP = "moroccan-black-soap-suppliers-wholesale-africa-benefits";
const ROSE = "wholesale-pure-rosewater-from-morocco-organic-natural";
const EO_HUB = "essential-oils-wholesale-suppliers";
const ACC = "moroccan-hammam-accessories";
const b = (s: string) => `blog-details/${s}`;

export const products: Product[] = [
  { slug: ARGAN, cat: "oils", tone: "#C98A2B", img: "argan-oil-bottles", gallery: ["argan-nuts", "argan-oil-bulk", "argan-kernels", "argan-oil-pump"], botanical: "Argania spinosa", inci: "Argania Spinosa Kernel Oil", method: "cold", origin: "moroccoSW", form: "liquid", packs: ["5 L", "10 L", "25 L"], storage: "oil", legacyIds: [23, 25, 26, 1, 3, 19, 41], related: [PPO, "culinary-argan-oil-of-morocco", "jojoba-oil", SOAP], learn: ["argan-oil-benefits", "argan-oil-of-morocco", b("argan-oil-ingredient-name"), b("argan-oil-for-hair")] },
  { slug: PPO, cat: "oils", tone: "#A9A23A", img: "prickly-pear-bottles", gallery: ["prickly-pear-fruit", "prickly-pear-oil", "prickly-pear-oil-light", "prickly-pear-cut"], botanical: "Opuntia ficus-indica", inci: "Opuntia Ficus-Indica Seed Oil", method: "cold", origin: "morocco", form: "liquid", packs: ["250 ml", "1 L", "5 L"], storage: "oil", legacyIds: [24, 27, 32], related: [ARGAN, "rosehip-oil", "jojoba-oil", ROSE], learn: ["prickly-pear-seed-oil-benefits", b("the-intricate-process-of-pressing-prickly-pear-cactus-oil-from-farm-to-beauty"), b("prickly-pear-seed-oil-benefits")] },
  { slug: SOAP, cat: "hammam", tone: "#33271C", img: "black-soap", gallery: ["black-soap-bowl", "kessa-soap"], method: "saponified", origin: "moroccoMade", form: "paste", packs: ["10 kg", "25 kg"], storage: "soap", legacyIds: [29], related: ["moroccan-black-soap-with-argan-oil", "moroccan-black-soap-with-eucalyptus", ACC, GHASSOUL], learn: ["moroccan-black-soap-benefits", b("moroccan-black-soap-beldi-a-natural-beauty-essential"), b("moroccan-kessa-glove")] },
  { slug: "moroccan-black-soap-with-argan-oil", cat: "hammam", tone: "#4A3220", img: "black-soap-argan", gallery: ["black-soap-argan-pail"], method: "saponified", origin: "moroccoMade", form: "paste", packs: ["25 kg"], storage: "soap", legacyIds: [28], related: [SOAP, ARGAN, ACC, "moroccan-black-soap-with-aker-fassi"], learn: ["moroccan-black-soap-benefits", b("moroccan-black-soap-beldi-a-natural-beauty-essential")] },
  { slug: "moroccan-black-soap-with-eucalyptus", cat: "hammam", tone: "#4F6B50", img: "black-soap-eucalyptus-pail", method: "saponified", origin: "moroccoMade", form: "paste", packs: ["25 kg"], storage: "soap", legacyIds: [30], related: [SOAP, "cajeput-essential-oil", ACC, GHASSOUL], learn: ["moroccan-black-soap-benefits", b("moroccan-kessa-glove")] },
  { slug: "moroccan-black-soap-with-aker-fassi", cat: "hammam", tone: "#8E2A20", img: "black-soap-aker-pail", method: "saponified", origin: "moroccoMade", form: "paste", packs: ["25 kg"], storage: "soap", legacyIds: [31], related: [SOAP, "fassi-powder", ACC, "moroccan-blue-nila-face-mask"], learn: ["aker-fassi-powder-benefits", "moroccan-black-soap-benefits"] },
  { slug: GHASSOUL, cat: "powders", tone: "#8B6E58", img: "ghassoul-powder", gallery: ["private-label-set"], inci: "Moroccan Lava Clay", method: "washed", origin: "moulouya", form: "powderStone", packs: ["bulkAsk"], storage: "powder", related: ["sidr-powder", ROSE, "fassi-powder", SOAP], learn: ["rhassoul-clay-benefits", b("rhassoul-clay-for-hair")] },
  { slug: "moroccan-nila-powder", cat: "powders", tone: "#1B3BD1", img: "hero-nila", gallery: ["nila-powder", "nila-dish", "nila-jar", "nila-parcel"], method: "milled", origin: "ask", form: "powder", packs: ["kg5"], storage: "powder", related: ["moroccan-blue-nila-face-mask", GHASSOUL, "fassi-powder", ROSE], learn: ["moroccan-indigo-powder-benefits", b("moroccan-nila-powder-made-of-ingredients-guide"), b("where-to-source-moroccan-nila-powder-a-trusted-guide-for-beauty-brands-2026"), b("moroccan-nila-powder")] },
  { slug: "fassi-powder", cat: "powders", tone: "#B3161B", img: "hero-aker", gallery: ["aker-fassi", "aker-fassi-jar", "aker-lip-pot"], method: "milled", origin: "morocco", form: "powder", packs: ["bulkAsk"], storage: "powder", related: ["moroccan-black-soap-with-aker-fassi", GHASSOUL, "moroccan-nila-powder", ROSE], learn: ["aker-fassi-powder-benefits", b("moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair"), b("aker-fassi-clay-pot-lipstick")] },
  { slug: "sidr-powder", cat: "powders", tone: "#8C8F4C", img: "hero-sidr", botanical: "Ziziphus spp.", method: "milled", origin: "morocco", form: "powder", packs: ["bulkAsk"], storage: "powder", related: [GHASSOUL, ARGAN, ROSE, "nigella-sativa-black-seed-oil"], learn: ["sidr-powder-benefits", b("moroccan-sidr-powder")] },
  { slug: ROSE, cat: "hydrosols", tone: "#D9669A", img: "rose-water", gallery: ["roses"], botanical: "Rosa damascena", inci: "Rosa Damascena Flower Water", method: "distWater", origin: "morocco", form: "water", packs: ["bulkAsk"], storage: "water", related: [GHASSOUL, "fassi-powder", PPO, SOAP], learn: ["rose-water-benefits", b("moroccan-cosmetics-products")] },
  { slug: "culinary-argan-oil-of-morocco", cat: "culinary", tone: "#9A5B1E", img: "argan-oil-tagine", gallery: ["argan-fruit"], botanical: "Argania spinosa", method: "roastCold", origin: "moroccoSW", form: "liquid", packs: ["bulkAsk"], storage: "oil", related: [ARGAN, PPO], learn: ["culinary-argan-oil-benefits", "argan-oil-of-morocco", b("argan-oil-and-the-importance-of-the-argan-tree-in-morocco")] },
  { slug: "nigella-sativa-black-seed-oil", cat: "oils", tone: "#3B2A17", img: "nigella-can", botanical: "Nigella sativa", inci: "Nigella Sativa Seed Oil", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [34], related: ["jojoba-oil", ARGAN, "sidr-powder", "sweet-almond-oil"], learn: [b("moroccan-beauty-products-wholesale")] },
  { slug: "jojoba-oil", cat: "oils", tone: "#DDB13C", img: "jojoba-can", gallery: ["fc-jojoba"], botanical: "Simmondsia chinensis", inci: "Simmondsia Chinensis Seed Oil", method: "cold", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [36], related: [PPO, "rosehip-oil", ARGAN, "sweet-almond-oil"], learn: [b("how-to-start-a-private-label-moroccan-skincare-brand-in-the-usa-2026-guide")] },
  { slug: "sweet-almond-oil", cat: "oils", tone: "#E3C98B", img: "sweet-almond-oil", botanical: "Prunus amygdalus var. dulcis", inci: "Prunus Amygdalus Dulcis (Sweet Almond) Oil", method: "cold", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [42], related: ["bitter-almond-oil", "avocado-oil", ARGAN, EO_HUB], learn: [b("moroccan-beauty-products-wholesale")] },
  { slug: "bitter-almond-oil", cat: "oils", tone: "#B58A5A", img: "bitter-almond-oil", botanical: "Prunus amygdalus var. amara", inci: "Prunus Amygdalus Amara (Bitter Almond) Oil", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [44], related: ["sweet-almond-oil", SOAP, "avocado-oil", EO_HUB], learn: ["quality-control"] },
  { slug: "rosehip-oil", cat: "oils", tone: "#D8622B", img: "rosehip-oil", gallery: ["rosehip-oil-alt"], botanical: "Rosa canina", inci: "Rosa Canina Seed Oil", method: "cold", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [45], related: [PPO, "jojoba-oil", ARGAN, ROSE], learn: ["quality-control"] },
  { slug: "avocado-oil", cat: "oils", tone: "#6F8F3A", img: "avocado-oil", botanical: "Persea gratissima", inci: "Persea Gratissima (Avocado) Oil", method: "cold", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [46, 4], related: [ARGAN, "sweet-almond-oil", "rosehip-oil", "aloe-vera-oil"], learn: ["quality-control"] },
  { slug: "aloe-vera-oil", cat: "oils", tone: "#A8C686", img: "aloe-vera-oil", botanical: "Aloe barbadensis", method: "macerate", origin: "ask", form: "liquid", packs: ["5 L"], storage: "oil", legacyIds: [47], related: ["sweet-almond-oil", "avocado-oil", "jojoba-oil", ARGAN], learn: ["quality-control"] },
  { slug: "moroccan-blue-nila-face-mask", cat: "finished", tone: "#23408F", img: "nila-mask-pail", gallery: ["private-label-set"], method: "ready", origin: "moroccoMade", form: "paste", packs: ["10 kg"], storage: "soap", legacyIds: [33], related: ["moroccan-nila-powder", GHASSOUL, SOAP, "moroccan-finished-cosmetics"], learn: ["moroccan-indigo-powder-benefits", b("moroccan-nila-powder-benefits")] },
  { slug: "moroccan-finished-cosmetics", cat: "finished", tone: "#6B4A3A", img: "private-label-range", gallery: ["workshop-filled"], method: "ready", origin: "moroccoMade", form: "various", packs: ["onRequest"], storage: "soap", related: ["moroccan-blue-nila-face-mask", SOAP, ARGAN, ACC], learn: ["private-label", b("how-to-start-a-private-label-moroccan-skincare-brand-in-the-usa-2026-guide")] },
  { slug: ACC, cat: "hammam", tone: "#C0603A", img: "kessa", gallery: ["pumice", "pumice-knit", "kessa-soap"], method: "handmade", origin: "moroccoMade", form: "object", packs: ["onRequest"], storage: "object", related: [SOAP, GHASSOUL, "moroccan-black-soap-with-eucalyptus", ARGAN], learn: [b("moroccan-kessa-glove"), b("m-hekka-terracotta-clay-pumice-stone")] },
  { slug: EO_HUB, cat: "essential", tone: "#5E7F63", img: "essential-oils", method: undefined, origin: "various", form: "liquid", packs: ["onRequest"], storage: "eo", related: ["moroccan-blue-tansy-essential-oil", "rosemary-essential-oil", "sweet-almond-oil", "jojoba-oil"], learn: ["quality-control"] },
  ...(
    [
      ["moroccan-blue-tansy-essential-oil", "eo-blue-tansy", "#1F4E8C", "Tanacetum annuum", "Tanacetum Annuum Flower Oil", "steam", "morocco"],
      ["rosemary-essential-oil", "eo-rosemary", "#7C93B8", "Salvia rosmarinus", "Rosmarinus Officinalis (Rosemary) Leaf Oil", "steam", "ask"],
      ["armoise-essential-oil", "eo-armoise", "#8B9A6B", "Artemisia herba-alba", "", "steam", "morocco"],
      ["cedarwood-essential-oil", "eo-cedarwood", "#8A4B2A", "", "", "steam", "ask"],
      ["citronella-essential-oil", "eo-citronella", "#A6B84A", "Cymbopogon winterianus / C. nardus", "", "steam", "ask"],
      ["clementine-essential-oil", "eo-clementine", "#E5791F", "Citrus × clementina", "", "expressed", "ask"],
      ["italian-lemon-essential-oil", "eo-lemon", "#E8C81E", "Citrus limon", "Citrus Limon (Lemon) Peel Oil", "expressed", "italy"],
      ["anise-essential-oil", "eo-anise", "#7A4A34", "Pimpinella anisum / Illicium verum", "", "steam", "ask"],
      ["black-pepper-essential-oil", "eo-pepper", "#4B4036", "Piper nigrum", "Piper Nigrum (Black Pepper) Fruit Oil", "steam", "ask"],
      ["cajeput-essential-oil", "eo-cajeput", "#5C8A6A", "Melaleuca leucadendron", "Melaleuca Leucadendron Cajaput Oil", "steam", "ask"],
      ["celery-essential-oil", "eo-celery", "#6FA046", "Apium graveolens", "Apium Graveolens (Celery) Seed Oil", "steam", "ask"],
      ["cumin-essential-oil", "eo-cumin", "#B07B33", "Cuminum cyminum", "Cuminum Cyminum (Cumin) Seed Oil", "steam", "ask"],
      ["cypress-essential-oil", "eo-cypress", "#3F6A4B", "Cupressus sempervirens", "Cupressus Sempervirens Oil", "steam", "ask"],
      ["garlic-essential-oil", "eo-garlic", "#CDBF9B", "Allium sativum", "Allium Sativum (Garlic) Bulb Oil", "steam", "ask"],
    ] as const
  ).map(
    ([slug, img, tone, botanical, inci, method, origin], i, all): Product => ({
      slug, img, tone, botanical: botanical || undefined, inci: inci || undefined, method, origin, form: "liquid", cat: "essential",
      packs: slug === "moroccan-blue-tansy-essential-oil" ? ["5 L"] : ["onRequest"], storage: "eo",
      legacyIds: slug === "moroccan-blue-tansy-essential-oil" ? [35] : undefined,
      related: [all[(i + 1) % all.length][0], all[(i + 2) % all.length][0], "jojoba-oil", "sweet-almond-oil"], learn: ["quality-control", EO_HUB],
    }),
  ),
];

export const essentialOils = products.filter((p) => p.cat === "essential" && p.slug !== EO_HUB).map((p) => p.slug);
export const featured = [ARGAN, PPO, SOAP, GHASSOUL, "moroccan-nila-powder", "fassi-powder", ROSE, "sidr-powder"];
export const categoryOrder: Category[] = ["oils", "powders", "hammam", "hydrosols", "essential", "finished", "culinary"];

export interface Benefit { slug: string; product?: string; img: string; more: string[] }
export const BENEFITS_HUB = "Benefits-Using-Natural-Beauty-Products";
export const benefits: Benefit[] = [
  { slug: "argan-oil-benefits", product: ARGAN, img: "argan-oil-bottle", more: ["argan-oil-for-hair", "argan-oil-ingredients"] },
  { slug: "prickly-pear-seed-oil-benefits", product: PPO, img: "prickly-pear-cut", more: ["prickly-pear-seed-oil-benefits", "the-intricate-process-of-pressing-prickly-pear-cactus-oil-from-farm-to-beauty"] },
  { slug: "moroccan-black-soap-benefits", product: SOAP, img: "black-soap-bowl", more: ["moroccan-black-soap-beldi-a-natural-beauty-essential", "moroccan-kessa-glove"] },
  { slug: "rhassoul-clay-benefits", product: GHASSOUL, img: "ghassoul-powder", more: ["rhassoul-clay-for-hair", "moroccan-tbrima-powder"] },
  { slug: "rose-water-benefits", product: ROSE, img: "roses", more: ["moroccan-cosmetics-products", "moroccan-beauty-products-wholesale"] },
  { slug: "moroccan-indigo-powder-benefits", product: "moroccan-nila-powder", img: "hero-nila", more: ["moroccan-nila-powder-made-of-ingredients-guide", "moroccan-nila-powder-benefits"] },
  { slug: "aker-fassi-powder-benefits", product: "fassi-powder", img: "aker-fassi-jar", more: ["moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair", "aker-fassi-clay-pot-lipstick"] },
  { slug: "sidr-powder-benefits", product: "sidr-powder", img: "hero-sidr", more: ["moroccan-sidr-powder", "rhassoul-clay-for-hair"] },
  { slug: "tabrima-powder-benefits", img: "tabrima-powder", more: ["moroccan-tbrima-powder", "moroccan-kessa-glove"] },
  { slug: "culinary-argan-oil-benefits", product: "culinary-argan-oil-of-morocco", img: "argan-oil-tagine", more: ["what-is-argan-oil-of-morocco", "argan-oil-and-the-importance-of-the-argan-tree-in-morocco"] },
];

export interface Article { slug: string; cat: BlogCategory; img: string; featured?: boolean; products: string[] }
/** Order follows the legacy blog listing (newest first). Original dates were not available. */
export const articles: Article[] = (
  [
    ["ultimate-guide-to-moroccan-organic-beauty-products-wholesale-private-label-and-benefits-2026", "business", "workshop-filled", [ARGAN, GHASSOUL, SOAP], true],
    ["how-to-start-a-private-label-moroccan-skincare-brand-in-the-usa-2026-guide", "business", "workshop-serum", ["moroccan-finished-cosmetics", ARGAN, PPO], true],
    ["where-to-source-moroccan-nila-powder-a-trusted-guide-for-beauty-brands-2026", "powders", "nila-dish", ["moroccan-nila-powder", "moroccan-blue-nila-face-mask", GHASSOUL], true],
    ["trusted-moroccan-beauty-ingredient-supplier-for-global-brands-2026-guide", "business", "private-label-jars", [ARGAN, PPO, "fassi-powder"]],
    ["trusted-beauty-and-wellness-companies-that-partner-with-moroccan-organica", "business", "workshop-pails", [ARGAN, "moroccan-finished-cosmetics", ROSE]],
    ["frequently-asked-questions-moroccan-organica-faq", "business", "pallet", [ARGAN, SOAP, "moroccan-finished-cosmetics"]],
    ["why-can-you-trust-us", "business", "packed-cartons", [ARGAN, SOAP, GHASSOUL]],
    ["how-to-confidently-choose-a-supplier-of-organic-moroccan-beauty-products", "business", "workshop-bottles", [ARGAN, PPO, "moroccan-nila-powder"]],
    ["the-premier-source-for-authentic-moroccan-organic-beauty-products", "business", "colour-samples", [ARGAN, "culinary-argan-oil-of-morocco", SOAP]],
    ["argan-oil-and-the-importance-of-the-argan-tree-in-morocco", "argan", "argan-tree", [ARGAN, "culinary-argan-oil-of-morocco"]],
    ["moroccan-sidr-powder", "powders", "hero-sidr", ["sidr-powder", GHASSOUL, ARGAN]],
    ["moroccan-aker-fassi-powder-natural-beauty-for-skin-and-hair", "powders", "aker-fassi", ["fassi-powder", ROSE, ARGAN]],
    ["buy-moroccan-nila-powder-wholesaler-and-suppliers", "powders", "nila-parcel", ["moroccan-nila-powder", "moroccan-blue-nila-face-mask", GHASSOUL]],
    ["moroccan-nila-powder-benefits", "powders", "nila-jar", ["moroccan-nila-powder", GHASSOUL, "moroccan-blue-nila-face-mask"]],
    ["moroccan-nila-powder-made-of-ingredients-guide", "powders", "hero-nila", ["moroccan-nila-powder", "moroccan-blue-nila-face-mask", ROSE]],
    ["moroccan-black-soap-beldi-a-natural-beauty-essential", "hammam", "black-soap-bowl", [SOAP, "moroccan-black-soap-with-argan-oil", ACC]],
    ["the-intricate-process-of-pressing-prickly-pear-cactus-oil-from-farm-to-beauty", "oils", "prickly-pear-fruit", [PPO, ARGAN]],
    ["what-is-argan-oil-of-morocco", "argan", "argan-kernels", [ARGAN, "culinary-argan-oil-of-morocco"]],
    ["rhassoul-clay-for-hair", "powders", "ghassoul-powder", [GHASSOUL, "sidr-powder", ROSE]],
    ["moroccan-tbrima-powder", "powders", "tabrima-powder", [GHASSOUL, ROSE, ACC]],
    ["moroccan-beauty-products-wholesale", "business", "packed-jars", [ARGAN, SOAP, ROSE]],
    ["moroccan-nila-powder", "powders", "nila-powder", ["moroccan-nila-powder", GHASSOUL, ROSE]],
    ["argan-oil-for-hair", "argan", "hair", [ARGAN, "jojoba-oil", "moroccan-finished-cosmetics"]],
    ["aker-fassi-clay-pot-lipstick", "powders", "aker-lip-pot", ["fassi-powder", ARGAN]],
    ["m-hekka-terracotta-clay-pumice-stone", "hammam", "pumice", [ACC, SOAP, ARGAN]],
    ["moroccan-kessa-glove", "hammam", "kessa", [ACC, SOAP, ARGAN]],
    ["moroccan-cosmetics-products", "business", "range-terrace", [ARGAN, ROSE, "fassi-powder"]],
    ["prickly-pear-seed-oil-benefits", "oils", "prickly-pear-oil", [PPO, ROSE]],
    ["where-to-buy-argan-oil-in-morocco-the-complete-guide-2026", "argan", "argan-oil-tagine", [ARGAN, "culinary-argan-oil-of-morocco"]],
    ["argan-oil-ingredients", "argan", "argan-oil-bottle", [ARGAN, PPO]],
    ["argan-oil-ingredient-name", "argan", "argan-tree-field", [ARGAN, "culinary-argan-oil-of-morocco"]],
  ] as [string, BlogCategory, string, string[], boolean?][]
).map(([slug, cat, img, prods, feat]) => ({ slug, cat, img, products: prods, featured: feat }));
export const blogCategoryOrder: BlogCategory[] = ["business", "argan", "powders", "hammam", "oils"];
export const POSTS_PER_PAGE = 9;

/** Legacy guide URLs whose text duplicated a blog article. Kept online, canonical to the article, pending owner approval. */
export const guideAliases: Record<string, string> = {
  "hair-moroccan-oil": "argan-oil-for-hair",
  "what-is-argan-oil-of-morocco": "what-is-argan-oil-of-morocco",
  "where-to-buy-argan-oil-in-morocco": "where-to-buy-argan-oil-in-morocco-the-complete-guide-2026",
};

export const pages: Record<string, { img?: string }> = {
  "about-organica-group-sarl": { img: "workshop-bottles" },
  "private-label": { img: "label-mockup" },
  faq: {},
  "how-to-order-pay": {},
  "delivery-Information": {},
  "quality-control": {},
  "free-sample": { img: "colour-samples" },
  "argan-oil-of-morocco": {},
  "privacy-policy": {},
  "terms-conditions": {},
};
export const CATALOG = "wholesale-of-moroccan-skincare";
