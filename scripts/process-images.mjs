// Converts selected legacy photographs to local WebP files (up to three widths) and writes src/content/images.json.
// Usage: LEGACY_DIR=/path/to/legacy/project node scripts/process-images.mjs
import sharp from "sharp";
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const L = process.env.LEGACY_DIR ?? "..";
const B = "blogs/uploads/";
// name: [source, optional crop as fractions x,y,w,h]
const list = {
  "argan-nuts": ["img/slider/slide_1.jpg"],
  "argan-kernels": ["img/blog/pure-argan-oil-from-morocco.jpg"],
  "argan-fruit": [B + "1744585855_Argan Oil ingredients.jpeg", [0, 0.2, 1, 0.55]],
  "argan-tree": [B + "1742958506_argan fruit tree.jpg"],
  "argan-tree-field": ["img/blog/18_LIFESTYLE.jpg"],
  "argan-oil-tagine": ["img/promo/promo_bottom_bg.jpg"],
  "argan-oil-bulk": [B + "1766579322_bulk argan oil-min.jpeg"],
  "argan-oil-bottle": ["img/blog/argan-oil-pure.jpg"],
  "argan-oil-pump": ["img/img-product/12.jpg", [0.2, 0, 0.6, 1]],
  "argan-cooperative": ["img/product/moroccan-organica-cooperative.webp"],
  // Largest originals. The crops leave out the printed titles and badges.
  "hero-nila": ["img/blog/nila.jpg", [0, 0.247, 1, 0.54]],
  "hero-aker": ["img/blog/aker.jpg", [0, 0.25, 0.97, 0.53]],
  "hero-sidr": ["img/blog/sidr.jpg", [0, 0.25, 1, 0.5]],
  "hair": [B + "1742959726_Argan oil for hair.jpeg"],
  "prickly-pear-fruit": ["img/slider/slide_4.jpg"],
  "prickly-pear-cut": [B + "1744751417_prickly pear fruit.jpeg"],
  "prickly-pear-oil": [B + "1742179170_WhatsApp Image 2025-03-11 at 11.17.21.jpeg"],
  "prickly-pear-oil-light": [B + "1742179005_Prickly pear seed oil.jpeg"],
  // img/slider/slide_5.jpg (ghassoul stones) carries a third-party copyright watermark: do not use it.
  "ghassoul-powder": ["img/blog/Rhassoul-clay-for-hair.jpeg"],
  "black-soap": ["img/slider/slide_6.jpg"],
  "black-soap-bowl": [B + "1744755785_Moroccan black soap beldi (1).jpeg"],
  "black-soap-argan": ["img/img-product/10.jpg"],
  "black-soap-argan-pail": ["uploads/67f53e9a4b6b8.jpeg"],
  "black-soap-eucalyptus-pail": ["uploads/img_67f54299ea4773.38329955.jpeg"],
  "black-soap-aker-pail": ["uploads/img_67f5438193d183.60403970.jpeg"],
  "roses": ["img/slider/rose-damascena.jpg"],
  "rose-water": ["img/img-product/Pure-Moroccan-Natural-rose-water.jpg"],
  "aker-fassi": [B + "1765126631_Aker fassi powder.jpeg"],
  "aker-fassi-jar": ["img/img-product/1.jpg", [0, 0.25, 1, 0.75]],
  "aker-lip-pot": [B + "1742848022_Moroccan Aker Fassi Clay Pot Lipstick.jpeg"],
  "aker-pots": [B + "1742958077_Aker fassi clay pot lipstick.jpeg", [0, 0.25, 1, 0.45]],
  "nila-powder": [B + "1742954656_Moroccan-nila-powder.jpeg"],
  "nila-scoop": [B + "1741802679_moroccan nila powder.jpg"],
  "nila-dish": [B + "1768316743_nila powder.jpeg", [0, 0.05, 1, 0.75]],
  "nila-jar": ["img/img-product/3.jpg", [0, 0.32, 1, 0.68]],
  "nila-parcel": [B + "1762298729_Moroccan-nila-powder.jpg"],
  "nila-mask-pail": ["uploads/img_67fc4ed68a0e41.97974302.jpeg"],
  "sidr-powder": [B + "1765136409_sidr powder-min.jpeg"],
  "tabrima-powder": ["img/blog/tbrima_powder.jpeg"],
  "nigella-can": ["uploads/img_67fc52209a7f07.54333593.jpeg"],
  "jojoba-can": ["uploads/img_67fc56f0f103b1.66344988.jpeg"],
  "kessa": [B + "1742956463_moroccan exfoliating glove.jpeg", [0, 0, 1, 0.56]],
  "kessa-soap": [B + "1742862271_kessa exfoliating glove..jpeg"],
  "pumice": [B + "1742849494_mhekka terracotta clay pumice stonee (1).jpg", [0, 0, 1, 0.9]],
  "pumice-knit": ["img/img-product/4.jpg"],
  "workshop-bottles": ["img/blog/img3.jpeg"],
  "workshop-droppers": ["img/blog/img4.jpeg"],
  "workshop-filled": [B + "1770417631_moroccan organic products.jpeg"],
  "workshop-serum": [B + "1769794020_moroccan cosmetics proucts (5).jpeg"],
  "workshop-pails": [B + "1767808890_moroccan cosmetics products-min.jpeg"],
  "private-label-jars": [B + "1768316361_moroccan private pabel product.jpeg"],
  "private-label-set": ["img/slider/slider.jpeg"],
  "private-label-range": ["img/slider/privet_label.jpg"],
  "label-mockup": ["img/popup_organica.jpg"],
  "colour-samples": [B + "1767269573_Moroccan private label organic products where to buy-min.jpeg"],
  "packed-jars": [B + "1742967791_Moroccan Beauty Products.jpeg"],
  "packed-cartons": ["img/slider/about.jpg"],
  "pallet": [B + "1767449809_200 L Barrel-1.jpeg"],
  "range-terrace": ["img/slider/privet_label12.jpg"],
  "essential-oils": ["img/slider/essential-oils-wholesale-suppliers.png"],
  "eo-blue-tansy": ["img/essentialoil/Moroccan-Blue-Tansy.jpg"],
  "eo-rosemary": ["img/essentialoil/Rosemary-essential-oil.jpg"],
  "eo-anise": ["img/essentialoil/anise-essential-oil.jpg"],
  "eo-armoise": ["img/essentialoil/armoise-essential-oil.jpg"],
  "eo-cajeput": ["img/essentialoil/cajeput-essential-oil.jpg"],
  "eo-cedarwood": ["img/essentialoil/cedarwood-essential-oil.jpg"],
  "eo-celery": ["img/essentialoil/celery-essential-oil.jpg"],
  "eo-citronella": ["img/essentialoil/citronella-essential-oil.jpg"],
  "eo-clementine": ["img/essentialoil/clementine-essential-oil.jpg"],
  "eo-cumin": ["img/essentialoil/cumin-essential-oil.jpg"],
  "eo-cypress": ["img/essentialoil/cypress-essential-oil.jpg"],
  "eo-garlic": ["img/essentialoil/garlic-essential-oil.jpg"],
  "eo-lemon": ["img/essentialoil/italian-lemon -essential -oil.jpg"],
  "eo-pepper": ["img/essentialoil/pepper-essential-oil.jpg"],
  "fc-body-scrub": ["img/img-product/13.jpg", [0.12, 0.12, 0.88, 0.88]],
  "fc-prickly-scrub": ["img/img-product/2.jpg", [0, 0.08, 0.8, 0.92]],
  "fc-prickly-cream": ["img/img-product/22.jpg", [0.1, 0.4, 0.8, 0.6]],
  "fc-ghassoul-paste": ["img/img-product/23.jpg"],
  "fc-red-clay": ["img/img-product/7.jpg", [0, 0, 1, 0.9]],
  "fc-shampoo": ["img/img-product/8.jpg", [0.08, 0.28, 0.72, 0.72]],
  "fc-argan-dropper": ["img/img-product/Argan oil of morocco, liquid Gold for your skin, Hair and Nails.jpeg", [0, 0.15, 1, 0.85]],
  "fc-hair-serum": ["img/img-product/Hair-Growth-Serum-with-Castor-Oil.jpg", [0.2, 0.25, 0.8, 0.75]],
  "fc-conditioner": ["img/img-product/Hair conditioner with Orange Blossom.jpg", [0.15, 0.25, 0.75, 0.75]],
  "fc-hair-mask": ["img/img-product/Hair-mask-with-Shea-butter-and-Honey.jpg", [0.1, 0.25, 0.9, 0.75]],
  "fc-night-cream": ["img/img-product/Regenerating-Night-Cream-with-Verbena-Extract.jpg", [0, 0.27, 1, 0.73]],
  "fc-clay-rose": ["img/img-product/Rhassoul-Clay-and-Rose-Water-Face-mask.jpg", [0, 0, 1, 0.68]],
  "fc-kohl": ["img/img-product/Moroccan-kohl-powder-for-eyes-and-Handmade-Wooden-Applicator.jpg", [0, 0.2, 1, 0.8]],
  "fc-jojoba": ["img/img-product/Moroccan-jojoba-oil-organic-cold-pressed-unrefined.jpg", [0.1, 0.2, 0.9, 0.8]],
};
mkdirSync("public/images", { recursive: true });
const out = {};
for (const [name, [src, crop]] of Object.entries(list)) {
  const p = join(L, src);
  if (!existsSync(p)) { console.error("missing", p); process.exitCode = 1; continue; }
  let img = sharp(p).rotate();
  const m0 = await sharp(await img.toBuffer()).metadata();
  let buf = await img.toBuffer();
  if (crop) {
    const [x, y, w, h] = crop;
    buf = await sharp(buf).extract({ left: Math.round(x * m0.width), top: Math.round(y * m0.height), width: Math.floor(w * m0.width), height: Math.floor(h * m0.height) }).toBuffer();
  }
  const m = await sharp(buf).metadata();
  const w = Math.min(1920, m.width), h = Math.round((m.height * w) / m.width);
  await sharp(buf).resize(w).webp({ quality: 86, smartSubsample: true }).toFile(`public/images/${name}.webp`);
  const sizes = [640, 1080].filter((x) => m.width > x * 1.18);
  for (const x of sizes) await sharp(buf).resize(x).webp({ quality: 84, smartSubsample: true }).toFile(`public/images/${name}-${x}.webp`);
  out[name] = { w, h, sizes };
}
writeFileSync("src/content/images.json", JSON.stringify(out, null, 1) + "\n");
// The logo and the browser icons are supplied by the owner in /public. This script does not touch them.
await sharp(join(L, "img/slider/slide_1.jpg")).resize(1200, 630).jpeg({ quality: 78 }).toFile("public/images/og.jpg");
console.log(Object.keys(out).length, "images");
