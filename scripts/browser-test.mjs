// Browser checks on the static export. Needs Chrome: set CHROME_PATH if it is not found. Usage: npm run build && npm run test:browser
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { start } from "./serve-out.mjs";
const executablePath = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p));
const PORT = 4187, base = `http://localhost:${PORT}`;
const server = await start(PORT);
const browser = await chromium.launch({ executablePath, args: process.platform === "linux" ? ["--no-sandbox"] : [] });
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok: Boolean(ok), detail: String(detail) }); if (!ok) console.error(`FAIL ${name} ${detail}`); };
const paths = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");

// 1. Every page on a phone and on a desktop: script errors, failed files, sideways scrolling
for (const [w, h, set] of [[360, 740, paths], [1440, 900, paths], [768, 1024, paths.filter((p) => !/^\/(fr|ar)/.test(p))]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } }); const page = await ctx.newPage();
  const bad = []; let at = "";
  page.on("console", (m) => m.type() === "error" && bad.push(`${at} console: ${m.text()}`)); page.on("pageerror", (e) => bad.push(`${at} error: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && bad.push(`${at} ${r.status()} ${r.url()}`));
  for (at of set) {
    await page.goto(base + at, { waitUntil: "load" });
    const o = await page.evaluate(() => {
      const W = document.documentElement.clientWidth, over = document.documentElement.scrollWidth - W;
      const small = [...document.querySelectorAll("main p, main li, main td")].find((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 13);
      return { over, small: small?.textContent?.slice(0, 40) };
    });
    if (o.over > 0) bad.push(`${at} scrolls sideways by ${o.over}px`);
    if (o.small) bad.push(`${at} text under 13px: ${o.small}`);
  }
  check(`${set.length} pages at ${w}px: no errors, missing files or sideways scrolling`, !bad.length, bad.slice(0, 8).join(" | ")); await ctx.close();
}
// 2. Behaviour in three languages
for (const l of ["", "/fr", "/ar"]) {
  const L = l || "/en", ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await ctx.route(/wa\.me|whatsapp/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "ok" }));
  await page.goto(`${base}${l}/moroccan-nila-powder`, { waitUntil: "networkidle" });
  await page.click("[aria-controls=mega]"); check(`${L} product menu opens`, await page.isVisible("#mega"));
  const n = await page.locator("#mega a").count(); check(`${L} product menu lists products`, n > 20, n);
  await page.keyboard.press("Escape"); check(`${L} Escape closes the menu`, !(await page.isVisible("#mega")));
  const to = l === "/ar" ? "fr" : "ar"; await page.locator(`header a[hreflang=${to}]`).first().click(); await page.waitForURL(`**/${to}/moroccan-nila-powder`);
  check(`${L} language switch stays on the same page`, true);
  await page.goto(`${base}${l}/wholesale-of-moroccan-skincare`, { waitUntil: "networkidle" });
  const vis = () => page.evaluate(() => [...document.querySelectorAll("main [data-id]")].filter((e) => e.offsetParent).length);
  const all = await vis(); await page.locator("main [role=group] button").nth(2).click(); const some = await vis();
  check(`${L} catalogue family filter`, some > 0 && some < all, `${all} → ${some}`);
  await page.locator("main [role=group] button").first().click(); await page.fill("main input[type=search]", "zzzz"); check(`${L} catalogue search without a match says so`, (await vis()) === 0);
  await page.goto(`${base}${l}/blog`, { waitUntil: "networkidle" }); await page.fill("main input[type=search]", l === "/ar" ? "السدر" : l ? "sidr" : "sidr"); const hits = await vis(); check(`${L} blog search`, hits > 0 && hits < 9, hits);
  await page.goto(`${base}${l}/contact?product=moroccan-nila-powder&topic=sample`, { waitUntil: "networkidle" });
  check(`${L} form is prefilled from the product page`, (await page.inputValue("[name=product]")) && (await page.inputValue("[name=topic]")) === "sample");
  await page.click("form button[type=submit]"); check(`${L} empty form shows errors and opens nothing`, (await page.locator("form [aria-invalid=true]").count()) === 4 && ctx.pages().length === 1 && !(await page.locator("form [role=status]").count()));
  check(`${L} focus moves to the first error`, (await page.evaluate(() => document.activeElement.getAttribute("name"))) === "name");
  await page.fill("[name=name]", "Test & Co é ع"); await page.fill("[name=country]", "France"); await page.fill("[name=email]", "wrong"); await page.fill("[name=qty]", "25 kg + 5 L");
  await page.click("form button[type=submit]"); check(`${L} wrong e-mail is refused`, (await page.locator("form [aria-invalid=true]").count()) === 1);
  await page.fill("[name=email]", "test@example.com");
  const [pop] = await Promise.all([ctx.waitForEvent("page"), page.click("form button[type=submit]")]); await pop.waitForURL(/wa\.me/); const u = new URL(pop.url());
  check(`${L} WhatsApp opens with the right number and text`, u.pathname === "/212641517831" && ["Test & Co é ع", "25 kg + 5 L", "test@example.com"].every((x) => u.searchParams.get("text").includes(x)), u.pathname); await pop.close();
  const cdp = await ctx.newCDPSession(page); await cdp.send("Network.enable"); await cdp.send("Page.enable"); let mail = ""; cdp.on("Page.frameRequestedNavigation", (e) => { mail = e.url; }); cdp.on("Page.frameScheduledNavigation", (e) => { mail ||= e.url; });
  await page.locator("form button.btn-line").first().click(); await page.waitForTimeout(400);
  check(`${L} e-mail link is complete`, mail.startsWith("mailto:order@moroccobeautyproducts.com?subject=") && decodeURIComponent(mail).includes("25 kg + 5 L"), mail.slice(0, 70));
  check(`${L} form does not claim that the message was sent`, await page.isVisible("form [role=status] pre")); await ctx.close();
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } }); await m.goto(`${base}${l || "/"}`, { waitUntil: "networkidle" });
  await m.click("[aria-controls=mobile]"); await m.click("#mobile summary"); check(`${L} phone menu opens with products`, (await m.locator("#mobile details a:visible").count()) > 20); await m.close();
}
// 3. Without JavaScript the content is still there
{ const ctx = await browser.newContext({ javaScriptEnabled: false }); const p = await ctx.newPage(); await p.goto(`${base}/blog-details/moroccan-kessa-glove`); check("article readable without JavaScript", (await p.innerText("main")).length > 1500); await p.goto(`${base}/wholesale-of-moroccan-skincare`); check("catalogue readable without JavaScript", (await p.locator("main [data-id]").count()) > 30); await ctx.close(); }
// 4. HTTP: redirects in one step and real 404s
for (const [from, to] of [["/product_details?id=42", 301], ["/ar/product_details.php?id=23", 301], ["/shop", 301], ["/index.php", 301], ["/blog?page=2", 301], ["/cart", 404], ["/checkout", 404], ["/nothing-here", 404]]) {
  const r = await fetch(base + from, { redirect: "manual" }); let ok = r.status === to; if (to === 301) ok &&= (await fetch(new URL(r.headers.get("location"), base), { redirect: "manual" })).status === 200;
  check(`${from} answers ${to}`, ok, r.headers.get("location") ?? r.status);
}
await browser.close(); server.close();
const failed = results.filter((r) => !r.ok).length;
writeFileSync("docs/reports/browser-test.json", JSON.stringify({ date: new Date().toISOString().slice(0, 10), passed: results.length - failed, failed, results }, null, 1) + "\n");
console.log(`browser: ${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
