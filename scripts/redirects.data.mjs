/** Single source for legacy redirects. `npm run build` writes vercel.json and deploy/apache.htaccess from it. */
const ARGAN = "/moroccan-wholesale-suppliers-of-argan-oil", PPO = "/organic-prickly-pear-seed-oil-wholesale", CATALOG = "/wholesale-of-moroccan-skincare";
/** Old shop IDs → product page. */
export const productIds = {
  1: ARGAN, 3: ARGAN, 19: ARGAN, 23: ARGAN, 25: ARGAN, 26: ARGAN, 41: ARGAN,
  4: "/avocado-oil", 46: "/avocado-oil",
  24: PPO, 27: PPO, 32: PPO,
  28: "/moroccan-black-soap-with-argan-oil", 29: "/moroccan-black-soap-suppliers-wholesale-africa-benefits", 30: "/moroccan-black-soap-with-eucalyptus", 31: "/moroccan-black-soap-with-aker-fassi",
  33: "/moroccan-blue-nila-face-mask", 34: "/nigella-sativa-black-seed-oil", 35: "/moroccan-blue-tansy-essential-oil", 36: "/jojoba-oil",
  42: "/sweet-almond-oil", 44: "/bitter-almond-oil", 45: "/rosehip-oil", 47: "/aloe-vera-oil",
};
/** [old path without leading slash, new path, reason] */
export const simple = [
  ["shop", CATALOG, "Shop replaced by the B2B catalogue"],
  ["products", CATALOG, "Orphan product listing"],
  ["index", "/", "Duplicate of the homepage"],
  ["en", "/", "Old language switch; English lives at the root"],
  ["moroccan-beauty-products-wholesale", "/", "Same content as the homepage in the old .htaccess"],
  ["Authentic-Moroccan-beauty-products", "/blog", "Old canonical of the blog, served the homepage"],
  ["argan-oil", ARGAN, "Listed in the old sitemap, returned 404"],
  ["argan-in-bulk", "/argan-oil-of-morocco", "Empty legacy page"],
  ["wholesale-certified-partner-for-professional-and-small-business", "/argan-oil-of-morocco", "Orphan page with near-identical text"],
  ["argan-oil-private-label-manufacturer", "/private-label", "Same template as /private-label"],
  ["privatelabeling", "/private-label", "Orphan include"],
  ["about-support", "/about-organica-group-sarl", "Orphan company page"],
  ["arganbenefit", "/argan-oil-benefits", "Orphan include, text merged"],
  ["prickly-pear-oil-morocco", PPO, "Orphan page, specifications merged"],
  ["argan-oil-inci-name", "/blog-details/argan-oil-ingredient-name", "Specification table merged; returned 404"],
  ["argan-oil-for-face", "/blog-details/argan-oil-ingredients", "Identical text; returned 404"],
  ["essential-oil", "/essential-oils-wholesale-suppliers", "Old entry point"],
  ["organica/blog", "/blog", "Older blog address"],
  ["blog-details/moroccan-blue-nila-powder", "/blog-details/moroccan-nila-powder", "Dead footer link"],
  ["blog-details/the-magic-of-moroccan-beauty-products", "/blog-details/moroccan-cosmetics-products", "Dead footer link"],
  // No rule for /delivery-information: hosts may match without regard to letter case, which would loop.
  ["shipping", "/delivery-Information", "Empty include"],
  ["payment", "/how-to-order-pay", "Empty include"],
  ["leading-of-the-argan-oil-producer-in-morocco", "/argan-oil-of-morocco", "Page of the older site"],
  ["benefits", "/Benefits-Using-Natural-Beauty-Products", "Convenience"],
];
/** Old functions with no equivalent. They must return 404. */
export const gone = ["cart", "checkout", "process-payment", "order-success", "login", "dashboard", "customertestimo", "history", "reviews", "successful", "error404"];
