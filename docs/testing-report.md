# Test report

Run on 22 December 2026 on the finished build, in Chrome. Raw results: `reports/export-check.json`, `reports/browser-test.json`.

| Check | Result |
|---|---|
| TypeScript, ESLint, production build | pass |
| Same structure in three languages (89 text entries) | pass |
| 312 pages: one H1, title, description, canonical, language and direction | pass |
| Titles and descriptions unique among the pages in the sitemap | pass |
| Language links exist and point back | pass |
| Internal links, anchors and image files | pass, 0 broken |
| 169 redirect and 404 checks, each redirect in one step | pass |
| 97 old live addresses lead to a page or a deliberate 404 | pass |
| 303 pages at 360 px and 1440 px, 101 English pages at 768 px: script errors, missing files, sideways scrolling | pass |
| Menu, language switch, filters, search and form in three languages | pass |
| WhatsApp and e-mail text with accents, Arabic, `&` and `+` | pass |
| Articles and catalogue without JavaScript | pass |

**Found by the tests and fixed:** a redirect that could loop on `/delivery-Information`, wide tables and a long e-mail address that pushed phone pages sideways, an untranslated "FAQ" label, and pack sizes shown in the wrong order in Arabic.

**Not tested**
- Safari, Firefox and real phones.
- The redirects on Vercel or Apache themselves. They were run in a local copy of the Vercel rules.
- Sending a real message. The test stops once WhatsApp or the e-mail program is asked to open.
- Loading speed on a real host, and a screen reader.
- French and Arabic by native readers.
