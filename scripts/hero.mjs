/** Takes the pictures of the opening of the home page (src/assets/hero) from the 3D scene itself. They show until the 3D runs, and stay without it.
    Build and start `npm run preview` first. Set CHROME when Playwright finds no browser, and BASE when the preview is at another address. */
import { chromium } from "@playwright/test"; import sharp from "sharp";
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined });
for (const [lang, path] of [["en", "/"], ["ar", "/ar/"]]) for (const [name, width, height, scale] of [["wide", 1440, 900, 1.67], ["tall", 390, 1000, 2.2]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale }); await page.goto(`${process.env.BASE ?? "http://localhost:4321"}${path}#3d`); await page.waitForSelector(".hero.live"); await page.evaluate(() => window.net.still(0.5));
  await page.addStyleTag({ content: ".top,.hero-in{visibility:hidden!important}.hero-net::after{display:none}.hero.live canvas{animation:none!important}" }); await page.waitForTimeout(600);
  await sharp(await page.locator(".hero").screenshot()).webp({ quality: 84 }).toFile(`src/assets/hero/${name}-${lang}.webp`); await page.close();
}
await browser.close();
