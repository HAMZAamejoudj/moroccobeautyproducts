# Morocco Beauty Products: static website

Next.js (App Router), TypeScript and Tailwind, exported to plain HTML. English at the root, French under `/fr`, Arabic under `/ar` (right to left). No shop, database, PHP or server code.

## Run it on your computer
Needs Node.js 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000, reloads while you edit
npm run build      # checks the content, builds "out", then checks every page
npm run preview    # serves "out" with the redirects, http://localhost:4173
```

Other checks: `npm run typecheck`, `npm run lint`, `npm run test:browser` (needs Chrome; run after a build).

## Change the content
| To change | Edit |
|---|---|
| Product, benefit, article or page text | `content/en`, `content/fr`, `content/ar` (Markdown, one block per page) |
| Menus, buttons, home page, form labels | `content/<language>/ui.json` |
| Which products, articles and photos exist | `src/content/registry.ts` |
| Phone, address, e-mail, social links | `src/content/business.ts` |
| Redirects | `scripts/redirects.data.mjs` (the build rewrites `vercel.json` and `deploy/apache.htaccess`) |

A text block starts with `@@ page-address`, then `n:` short name, `t:` browser title, `h:` heading, `d:` description, `s:` summary, a line `---`, and the text. Keep `## FAQ` in English in all three languages: it is a marker and is not shown. The build stops if a language is missing a page or a section.

To add a photo: put it in `public/images`, add its name and size to `src/content/images.json` and its description to `alt` in the three `ui.json` files.

## Put it online
Nothing has been deployed.

**Vercel.** Import the folder as a project. The settings are read from `vercel.json`. Test the preview address first. Then add `www.moroccobeautyproducts.com` as the main domain and let the version without www redirect to it.

**Apache hosting (cPanel).** Run `npm run build`, upload the content of `out`, and put `deploy/apache.htaccess` next to it as `.htaccess`. Keep a full backup of the old site outside the public folder. These Apache rules were generated but not tried on a live Apache server, so test them on a subdomain first.

**After launch.** Submit `https://www.moroccobeautyproducts.com/sitemap.xml` in Search Console, then watch "Page not found" for a month.

## Documents
`docs/` holds the audit, inventories, SEO comparison, redirect map, open decisions and test reports. Start with `docs/migration-progress.md`.
