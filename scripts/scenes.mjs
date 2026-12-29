/** Draws the still pictures of the 3D stories with the container: src/assets/scenes/<story>-<step>.webp. They show until the 3D runs, and for somebody without 3D or with less motion.
    Start `npm run preview` first. Set CHROME when Playwright finds no browser. After it, build again. */
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import sharp from "sharp";
const base = process.env.BASE ?? "http://localhost:4321", only = process.argv.slice(2), WHERE = { journey: ["/", 7, true], plan: ["/platform/", 1, true], check: ["/customs-clearance/", 5], file: ["/customs-brokers/", 4], lift: ["/agents/", 4], grow: ["/partners/", 4], tank: ["/saudi-exporters/", 6], truck: ["/carriers/", 5], order: ["/importers/", 5], dock: ["/warehouses/", 6], yard: ["/network/", 4], stacks: ["/saudi-arabia/", 1, true] };
mkdirSync("src/assets/scenes", { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
await Promise.all(Object.entries(WHERE).filter(([n]) => !only.length || only.includes(n)).map(async ([name, [path, count, wide]]) => {
  const page = await browser.newPage({ viewport: wide ? { width: 1600, height: 900 } : { width: 1900, height: 1120 } }), root = `[data-story=${name}]`; page.setDefaultTimeout(120_000);
  await page.goto(`${base}${path}#3d`); await page.locator(root).scrollIntoViewIfNeeded(); await page.waitForFunction(s => document.querySelector(s).show, root);
  await page.addStyleTag({ content: ".top,.walk-jump,.walk-text{visibility:hidden!important}.walk-stay canvas,.stacks canvas{opacity:1!important;transition:none!important}" });
  await page.evaluate(s => scrollTo({ top: document.querySelector(s).getBoundingClientRect().top + scrollY + 4, behavior: "instant" }), root); await page.waitForTimeout(1500);
  for (let i = 0; i < count; i++) {
    await page.evaluate(([s, t]) => document.querySelector(s).show.jump(t), [root, name === "plan" ? 0.5 : name === "stacks" ? 1 : i]); await page.waitForTimeout(900);
    await sharp(await page.locator(`${root} :is(.walk-stay, .stacks-view)`).screenshot()).resize(wide ? 1600 : 950).webp({ quality: 86 }).toFile(`src/assets/scenes/${name}-${i}.webp`);
  }
  await page.close();
}));
await browser.close();
