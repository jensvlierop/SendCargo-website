/** Takes the picture of the open container (src/assets/box.webp) from the 3D model on the home page. It shows when a browser has no 3D or somebody asked for less motion.
    Build and start `npm run preview` first. Set CHROME when Playwright finds no browser, and BASE when the preview is at another address. */
import { chromium } from "@playwright/test"; import sharp from "sharp";
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined }), page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
await page.goto((process.env.BASE ?? "http://localhost:4321") + "/#box"); await page.locator("[data-inside]").scrollIntoViewIfNeeded(); await page.waitForSelector(".inside.live");
await page.evaluate(() => { const e = document.querySelector("[data-inside]"); scrollTo({ top: e.offsetTop + (e.offsetHeight - innerHeight) * 0.7, behavior: "instant" }); });
await page.addStyleTag({ content: "html,body,.inside-stage{background:none!important}.top,.inside h2,.inside ol,.inside ol *{visibility:hidden!important}" }); await page.waitForTimeout(4000);
const picture = await page.locator(".inside canvas").screenshot({ omitBackground: true }); await browser.close();
await sharp(picture).trim().resize({ width: 1500 }).webp({ quality: 88 }).toFile("src/assets/box.webp");
