# Audit of the old website

Sources: the project folder (1,524 files, 762 of them PHP, including an older copy in `oldsite`) and the live site, read in December 2026. The database was never contacted. No password or key is copied into this project.

## What the old site was
A custom PHP site with an `.htaccess` router. `index.php` included files from `inc/`. The blog, shop and essential-oil texts came from a MySQL database, and there is **no database export in the folder**. Those texts were therefore read from the live pages.

| Item | Found | Result |
|---|---|---|
| Addresses checked (English) | 72 | 50 kept, 15 redirected, 7 end in a deliberate 404 |
| Blog articles | 33 links, 31 with content | 31 kept, 2 dead links redirected |
| Shop records | 29 | 24 lead to a product page, 5 test records lead to the catalogue |
| Benefit pages | 10 + overview | all kept |
| Arabic version | live, machine-like in places | rewritten |
| French version | none | new |

The exact decision for every address is in `page-inventory.csv`.

## Problems found
**Content**
- Eight addresses returned 404, although some of their files are still in the folder. `argan-oil-benefits`, `argan-oil-of-morocco` and `armoise-essential-oil` are restored. The others are redirected.
- Essential-oil pages were live but empty, because their database text is lost. Only title, description and photo survive. The new short texts are based on the identity of each plant.
- `customertestimo` held placeholder Latin; `history` and `reviews` were empty.
- Five shop records named "Organic Hemp Seed Oil" carried text about avocado: test data.
- Photos of sweet almond, bitter almond, rosehip, avocado and aloe vera oil are missing from both the server and the folder. The site shows a coloured card with "Photograph to come".

**SEO**
- Several pages repeated the homepage title or the title "What do you looking for?".
- Most articles had the description "Default meta description for the blog." and the category "Entertainment".
- The blog canonical pointed to `/Authentic-Moroccan-beauty-products`, a copy of the homepage.
- No language links (hreflang) and no structured data.
- Article dates were not available, so none are shown.

**Contradictions between old pages**
| Subject | Versions found | Now |
|---|---|---|
| Private-label minimum | 50 and 100 pieces | "stated in the quotation" |
| Preparation time | 3, 5, 5–10 and 15 days | "stated in the quotation" |
| Nila | a plant and a mineral | described as unsettled; buyers are told to ask for identity papers |
| Production | Agadir, while the address is Marrakech | both, attributed to the group |
| Certificates | ECOCERT, USDA, CCPB, FDA, IMC and others | no logos: no certificate is in the folder |
| Reach | "104 countries" | removed until documented |

Medical statements (healing, acne, eczema, whitening, hair growth, UV protection) were removed or corrected.

## Security: act on this now
These concern the live server, not the new site.
1. A database login is written directly in 39 PHP files (in `admin`, `inc`, `oldsite` and `sync_cart.php`), and `config.php` holds keys. **Change them all**, and check payment and mail services for unknown use.
2. `quotes_log.txt` holds customers' personal details and sits in the web folder. The `.htaccess` has no rule that blocks text files, so it may be readable by anyone who knows the name. This was not tried. Move it, then ask your host for the access log of that file. If strangers opened it, a data-protection notice may be required.
3. Remove the debug and test files (`debug_*.txt`, `direct_debug*.txt`, `getquote_debug.txt`, `product_debug.txt`, `curl_out*.txt`, `test*.php`, `error_log`) and the `oldsite` folder.

## Images
88 images were selected from the old folder, taken from the largest original and converted to WebP. One slider photo (`slide_5.jpg`, clay stones) carries another photographer's copyright mark and is not used. Several other photos look like stock pictures: argan nuts, essential oils, flowers. Find their licences before launch.
