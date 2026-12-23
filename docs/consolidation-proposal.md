# Articles that compete with each other: your approval needed

Nothing below has been carried out. All 31 articles are online. Check clicks and links in Search Console before you decide.

## A. Three duplicate guide addresses
Online now, each with a canonical tag that names the article as the original.

| Guide | Proposed redirect to |
|---|---|
| `/hair-moroccan-oil` | `/blog-details/argan-oil-for-hair` |
| `/what-is-argan-oil-of-morocco` | `/blog-details/what-is-argan-oil-of-morocco` |
| `/where-to-buy-argan-oil-in-morocco` | `/blog-details/where-to-buy-argan-oil-in-morocco-the-complete-guide-2026` |

## B. Groups to watch
| Group | Articles | Proposal |
|---|---|---|
| Nila, buying | `where-to-source-…-2026`, `buy-moroccan-nila-powder-wholesaler-and-suppliers` | Merge into the first |
| Nila, use and content | `moroccan-nila-powder`, `…-benefits`, `…-made-of-ingredients-guide` | Keep: recipe, evidence and composition now differ |
| Choosing a supplier | `trusted-moroccan-beauty-ingredient-supplier…`, `how-to-confidently-choose…`, `why-can-you-trust-us` | Merge the last into the second if it gets few visits |
| Company overview | `the-premier-source…`, `ultimate-guide…`, `moroccan-cosmetics-products`, `moroccan-beauty-products-wholesale` | Merge the two weakest after three months of data |
| Argan composition | `argan-oil-ingredients`, `argan-oil-ingredient-name` | Keep: one explains compounds, the other the label name |

To approve one, add the pair to `simple` in `scripts/redirects.data.mjs` and remove the article from `src/content/registry.ts` and the three language files.
