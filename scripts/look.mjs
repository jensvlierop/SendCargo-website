/** Pictures of pages, to check a change by eye. Run `npm run build`, then start `npm run preview`.
    If Playwright finds no browser, set CHROME to one that is installed.
    node scripts/look.mjs /ship/ /ar/ --width 390      Pictures go to test-results/look. It also reports pages that are wider than the screen and errors. */
import { mkdirSync, readdirSync } from "node:fs";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";
const { values: o, positionals } = parseArgs({ allowPositionals: true, options: { width: { type: "string", default: "1440" }, height: { type: "string", default: "900" }, base: { type: "string", default: "http://localhost:4321" }, first: { type: "boolean", default: false } } });
/** Every page of the last build, in both languages. */
const names = ["", ...readdirSync("dist", { withFileTypes: true }).filter(d => d.isDirectory() && d.name !== "ar" && !d.name.startsWith("_")).map(d => `${d.name}/`)], pages = positionals.length ? positionals : ["/", "/ar/"].flatMap(l => names.map(n => l + n));
mkdirSync("test-results/look", { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined }), context = await browser.newContext({ viewport: { width: Number(o.width), height: Number(o.height) }, reducedMotion: "reduce" });
const look = async path => {
  const page = await context.newPage(); page.on("pageerror", e => console.log(path, "ERROR", e.message)); page.on("response", r => r.status() >= 400 && console.log(path, r.status(), r.url()));
  await page.goto(o.base + path); await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach(i => { i.loading = "eager"; })); for (const y of Array(30).keys()) await page.evaluate(n => scrollTo(0, n * 700), y); await page.evaluate(() => scrollTo(0, 0)); await page.waitForLoadState("networkidle"); await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), file = `test-results/look/${path.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home"}_${o.width}.png`;
  await page.screenshot({ path: file, fullPage: !o.first }); console.log(file, wide > 0 ? `${wide} px too wide` : ""); await page.close();
};
while (pages.length) await Promise.all(pages.splice(0, 4).map(look));
await browser.close();
